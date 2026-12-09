"""Match the deployed static files to this checkout, respecting asset exclusions."""
import os
import re
import hashlib
import json
from concurrent.futures import ThreadPoolExecutor
from subprocess import check_output
from time import sleep
from urllib.error import HTTPError, URLError
from urllib.parse import quote, unquote, urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen

from audit_site import ROOT, asset_excluded

BASE = os.environ.get('BAMBU_TEST_URL', 'https://bambuinteriors.co.uk/').rstrip('/') + '/'
PUBLIC_EXTENSIONS = ('.css', '.html', '.jpg', '.jpeg', '.js', '.png', '.pdf', '.svg', '.txt', '.webp', '.xml', '.json')


class NoPreflightRedirect(HTTPRedirectHandler):
    """Inspect one HEAD response without visiting its authentication target."""

    def redirect_request(self, request, fp, code, message, headers, new_url):
        return None


def check_public_access(base):
    request = Request(base, headers={'User-Agent': 'BAMBU deployment check'}, method='HEAD')
    try:
        with build_opener(NoPreflightRedirect()).open(request, timeout=30) as response:
            status, location = response.status, response.headers.get('Location', '')
    except HTTPError as error:
        # urllib represents a deliberately unfollowed redirect as HTTPError.
        status, location = error.code, error.headers.get('Location', '')
        error.close()
    except (OSError, URLError):
        # Do not print exception URLs: an upstream redirect could carry tokens.
        raise SystemExit('BLOCKED: deployment preflight could not reach the configured site. '
                         'No file bodies were requested; byte comparison was not run.') from None

    reason = None
    if 300 <= status < 400 and location:
        target = urlsplit(urljoin(base, location))
        host = (target.hostname or '').lower()
        path = unquote(target.path).lower()
        if host == 'cloudflareaccess.com' or host.endswith('.cloudflareaccess.com') or '/cdn-cgi/access/' in path:
            reason = 'Cloudflare Access requires authentication'
        elif re.search(r'/(?:login|signin|sign-in)(?:/|$)', path) or host.startswith(('login.', 'signin.')):
            reason = 'the site redirects to a sign-in service'
    elif status == 401:
        reason = 'HTTP 401 requires authentication'
    elif status == 403:
        reason = 'HTTP 403 denies unauthenticated access'
    if reason:
        # Never include Location or its query/fragment, which may contain an
        # Access token. A blocked check is not successful deployment evidence.
        raise SystemExit('BLOCKED: deployment verification cannot run anonymously: ' + reason + '. '
                         'Authentication or an authorised access-policy decision is required. '
                         'No file bodies were requested; byte comparison was not run.')


def public_paths():
    paths = check_output(['git', 'ls-files'], cwd=ROOT, text=True).splitlines()
    return [p for p in paths if p.endswith(PUBLIC_EXTENSIONS) and not asset_excluded(ROOT / p)]


def response_markers(body, response_url='', headers=None):
    """Classify known delivery responses without exposing their contents."""
    content = body.lower()
    target = urlsplit(response_url)
    host = (target.hostname or '').lower()
    headers = headers or {}
    markers = []
    if host == 'cloudflareaccess.com' or host.endswith('.cloudflareaccess.com') or '/cdn-cgi/access/' in target.path:
        markers.append('cloudflare_access')
    if str(headers.get('cf-mitigated', '')).lower() == 'challenge' or any(value in content for value in (
        b'/cdn-cgi/challenge-platform/', b'cf-chl-', b'cf_chl_', b'<title>just a moment',
    )):
        markers.append('cloudflare_challenge')
    if re.search(rb'error\s*(?:code\s*:?)?\s*1010\b', content):
        markers.append('error_code_1010')
    if b'static.cloudflareinsights.com/beacon.min.js' in content:
        markers.append('cloudflare_analytics_script')
    if b'data-cfemail=' in content or b'/cdn-cgi/l/email-protection' in content:
        markers.append('cloudflare_email_obfuscation')
    if b'rocket-loader.min.js' in content:
        markers.append('cloudflare_rocket_loader')
    if body.startswith(b'\x1f\x8b'):
        markers.append('gzip_bytes')
    return markers


def _comparison(path, revision):
    """Keep exact-byte acceptance, with safe metadata for failed responses."""
    url = BASE + quote(path, safe='/') + '?release=' + revision[:12]
    expected = (ROOT / path).read_bytes()
    actual, status, headers, response_url = None, None, {}, url
    reason = 'content_mismatch'
    try:
        with urlopen(Request(url, headers={'User-Agent': 'BAMBU deployment check'}), timeout=30) as response:
            actual = response.read()
            status, headers, response_url = response.status, response.headers, response.geturl()
        if actual == expected:
            return True, None
    except HTTPError as error:
        # The custom 404 document may legitimately be served with status 404.
        try:
            actual = error.read()
            status, headers, response_url = error.code, error.headers, error.geturl()
        finally:
            error.close()
        if path == '404.html' and status == 404 and actual == expected:
            return True, None
        reason = 'http_error'
    except (OSError, URLError):
        reason = 'network_error'
    target = urlsplit(response_url)
    diagnostic = {
        'file': path,
        'reason': reason,
        'http_status': status,
        'response_host': target.hostname,
        'response_path': target.path,
        'content_type': headers.get('Content-Type'),
        'content_encoding': headers.get('Content-Encoding'),
        'expected_bytes': len(expected),
        'actual_bytes': len(actual) if actual is not None else None,
        'expected_sha256': hashlib.sha256(expected).hexdigest(),
        'actual_sha256': hashlib.sha256(actual).hexdigest() if actual is not None else None,
        'expected_markers': response_markers(expected),
        'response_markers': response_markers(actual or b'', response_url, headers),
    }
    if actual is not None and actual != expected:
        diagnostic['first_difference_byte'] = next(
            (index for index, (left, right) in enumerate(zip(expected, actual)) if left != right),
            min(len(expected), len(actual)),
        )
    return False, diagnostic


def matches(path, revision):
    # Existing focused callers retain the original boolean interface.
    return _comparison(path, revision)[0]


def main():
    check_public_access(BASE)
    revision = os.environ.get('GITHUB_SHA') or check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
    public = public_paths()
    pending = public.copy()
    for attempt in range(15):
        with ThreadPoolExecutor(max_workers=8) as workers:
            outcomes = list(workers.map(lambda path: _comparison(path, revision), pending))
        pending = [path for path, (ok, _) in zip(pending, outcomes) if not ok]
        if not pending:
            break
        print('Awaiting deployment:', ', '.join(pending), flush=True)
        if attempt < 14:
            sleep(10)
    if pending:
        # Reuse the final responses; do not make diagnostic requests or print
        # bodies, headers such as Location/Set-Cookie, or token-bearing URLs.
        diagnostics = [details for ok, details in outcomes if not ok][:3]
        for details in diagnostics:
            print('Deployment diagnostic: ' + json.dumps(details, sort_keys=True), flush=True)
        raise SystemExit('Deployment differs: ' + ', '.join(pending))
    print(f'{len(public)} public files match the checkout.')


if __name__ == '__main__':
    main()
