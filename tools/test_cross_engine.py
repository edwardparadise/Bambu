"""Cross-engine responsive smoke checks for all public HTML pages."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
from audit_site import asset_excluded
import os

ROOT = Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split('?', 1)[0]
        if path != '/' and not Path(path).suffix and (ROOT / (path.lstrip('/') + '.html')).is_file():
            self.path = path + '.html'
        return super().do_GET()
    def log_message(self, *args): pass

def main():
    redirects = {'experience.html':'case-studies','our-work.html':'case-studies','concept.html':'workplace-design','materials-lab.html':'material-innovation','delivery-network.html':'approach'}
    routes = sorted(p.name for p in ROOT.glob('*.html') if p.name != '404.html' and not asset_excluded(p))
    failures = []
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        base = (os.getenv('BAMBU_TEST_URL') or f'http://127.0.0.1:{server.server_port}').rstrip('/')+'/'
        with sync_playwright() as pw:
            profiles = [(pw.webkit,375,667,True),(pw.webkit,390,844,True),(pw.chromium,360,800,True),(pw.chromium,412,915,True),(pw.webkit,768,1024,True),(pw.webkit,1440,900,False),(pw.chromium,1366,768,False),(pw.chromium,1920,1080,False),(pw.firefox,1440,900,False)]
            for engine,w,h,mobile in profiles:
                browser = engine.launch()
                context = browser.new_context(viewport={'width':w,'height':h},has_touch=mobile,is_mobile=mobile,reduced_motion='reduce')
                for route in routes:
                    page = context.new_page()
                    errors=[]
                    page.on('pageerror',lambda error:errors.append(str(error)))
                    try:
                        response=page.goto(base+route,wait_until='domcontentloaded',timeout=15000)
                        if not response or response.status>=400: raise AssertionError('HTTP failure')
                        if route in redirects:
                            target=redirects[route]
                            page.wait_for_url(lambda url:urlsplit(url).path.rstrip('/').removesuffix('.html')=='/'+target, wait_until='load', timeout=15000)
                        else:page.wait_for_load_state('load')
                        if page.locator('script[src*="site.js"]').count():
                            page.wait_for_function("document.documentElement.dataset.editorialMounted==='true'",timeout=5000)
                        page.evaluate("document.fonts.ready")
                        metrics=page.evaluate("() => ({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})")
                        if metrics['scroll']>metrics['width']+2: raise AssertionError(f'horizontal overflow {metrics}')
                        if route=='contact.html':
                            # The approved sketch opening stacks copy after the
                            # artwork on phones. The enquiry cue must remain
                            # reachable, and lead to its visible local form.
                            cue=page.locator('a[href="#project-enquiry"]').first
                            cue.scroll_into_view_if_needed()
                            box=cue.bounding_box()
                            if not box or box['x']< -2 or box['x']+box['width']>w+2:raise AssertionError(f'enquiry CTA clipped: {box}')
                            cue.click()
                            if not page.locator('#project-enquiry').is_visible():raise AssertionError('Enquiry form unavailable')
                        if errors:raise AssertionError(errors)
                    except Exception as exc:
                        failures.append(f'{engine.name} {w}x{h} {route}: {exc}')
                    finally:
                        page.close()
                context.close()
                browser.close()
                print(f'Checked {len(routes)} routes: {engine.name} {w}x{h}',flush=True)
    if failures: raise SystemExit('\n'.join(failures))
    print('PASS: cross-engine responsive checks')
if __name__=='__main__': main()
