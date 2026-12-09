"""Match the deployed static files to this checkout, respecting asset exclusions."""
import os
from concurrent.futures import ThreadPoolExecutor
from subprocess import check_output
from time import sleep
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from audit_site import ROOT, asset_excluded

BASE = os.environ.get('BAMBU_TEST_URL', 'https://bambuinteriors.co.uk/').rstrip('/') + '/'
PUBLIC_EXTENSIONS = ('.css', '.html', '.jpg', '.jpeg', '.js', '.png', '.pdf', '.svg', '.txt', '.webp', '.xml', '.json')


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
