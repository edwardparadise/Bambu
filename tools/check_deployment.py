"""Match the deployed static files to this checkout, respecting asset exclusions."""
import os
import re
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


def matches(path, revision):
    url = BASE + quote(path, safe='/') + '?release=' + revision[:12]
    try:
        with urlopen(Request(url, headers={'User-Agent': 'BAMBU deployment check'}), timeout=30) as response:
            return response.read() == (ROOT / path).read_bytes()
    except HTTPError as error:
        # The custom 404 document may legitimately be served with status 404.
        return path == '404.html' and error.code == 404 and error.read() == (ROOT / path).read_bytes()
    except (OSError, URLError):
        return False


def main():
    check_public_access(BASE)
    revision = os.environ.get('GITHUB_SHA') or check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
    public = public_paths()
    pending = public.copy()
    for attempt in range(15):
        with ThreadPoolExecutor(max_workers=8) as workers:
            outcomes = list(workers.map(lambda path: matches(path, revision), pending))
        pending = [path for path, ok in zip(pending, outcomes) if not ok]
        if not pending:
            break
        print('Awaiting deployment:', ', '.join(pending), flush=True)
        if attempt < 14:
            sleep(10)
    if pending:
        raise SystemExit('Deployment differs: ' + ', '.join(pending))
    print(f'{len(public)} public files match the checkout.')


if __name__ == '__main__':
    main()
