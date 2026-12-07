"""Focused regression test, independent of legacy suite's first failure."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from test_cross_engine import Handler, ROOT

def main():
    output = Path('/tmp/bambu-docked-menu')
    output.mkdir(parents=True, exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=ROOT)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        base=f'http://127.0.0.1:{server.server_port}/'
        with sync_playwright() as pw:
            for engine in (pw.webkit,pw.chromium):
                browser=engine.launch()
                for width,height in [(320,640),(390,844),(430,932),(768,1024),(844,390)]:
                    ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=True,has_touch=True,reduced_motion='reduce')
                    page=ctx.new_page()
                    for route in ('index.html','about.html','services.html','contact.html'):
                        print(f'Checking {engine.name} {width}x{height}: {route}',flush=True)
                        page.goto(base+route,wait_until='load')
                        page.wait_for_function("document.documentElement.classList.contains('bambu-navigation-ready')")
                        # Wait for the actual homepage reveal and fonts before taking a scroll sample.
                        if route=='index.html':
                            expect(page.locator('.bambu-opening')).to_be_hidden()
                            page.wait_for_function("document.querySelector('[data-bambu-hero-interactive]').dataset.revealSettled === 'true'",timeout=15000)
                        page.evaluate("document.fonts.ready")
                        # Let the approved initial load/pageshow reset finish before sampling a programmatic scroll. User input cancels that reset immediately.
                        if route=="index.html": page.wait_for_timeout(500)
                        page.evaluate("scrollTo({top:Math.max(300,(document.documentElement.scrollHeight-innerHeight)/2),behavior:'instant'})")
                        try:
                            page.wait_for_function("document.documentElement.classList.contains('bambu-menu-docked')",timeout=8000)
                        except Exception:
                            print(page.evaluate("""() => ({y:scrollY, height:innerHeight, scrollHeight:document.documentElement.scrollHeight, headerBottom:document.querySelector('body>header').getBoundingClientRect().bottom, rootClass:document.documentElement.className})"""),flush=True)
                            page.screenshot(path=output/f'{engine.name}-{width}-{route}-not-docked.png')
                            raise
                        saved=page.evaluate("scrollY")
                        button=page.locator('header .mobile-nav > summary')
                        try:
                            button.click(timeout=8000)
                        except Exception:
                            page.screenshot(path=output/f'{engine.name}-{width}-{route}-blocked.png')
                            raise
                        menu=page.locator('header .mobile-nav > nav')
                        expect(menu).to_be_visible()
                        metrics=menu.evaluate("""el => {
                          const b=el.getBoundingClientRect(), p=getComputedStyle(el,'::before'),
                            first=el.querySelector('[data-cross-row]').getBoundingClientRect(),
                            close=el.parentElement.querySelector(':scope > summary').getBoundingClientRect();
                          return {brand:p.backgroundImage,display:p.display,visibility:p.visibility,band:parseFloat(p.height),
                                  first: first.top,closeBottom:close.bottom,closeWidth:close.width,menuTop:b.top,
                                  overflow:document.documentElement.scrollWidth-innerWidth};
                        }""")
                        assert 'bambu-a1-primary.svg' in metrics['brand'] and metrics['display']!='none' and metrics['visibility']=='visible', (route,width,metrics)
                        assert metrics['first']>=metrics['band'] and metrics['first']>=metrics['closeBottom'], (route,width,metrics)
                        assert metrics['closeWidth']>=44 and metrics['overflow']<=2,(route,width,metrics)
                        if route=='index.html' and width==390:
                            page.screenshot(path=output/f'{engine.name}-{width}-open.png')
                        page.keyboard.press('Escape')
                        expect(menu).to_be_hidden()
                        page.wait_for_function('(y)=>Math.abs(scrollY-y)<=3',arg=saved)
                        if route=='index.html':
                            expect(page.locator('.bambu-review-sticky-contact')).to_have_count(0)
                            # A refresh from mid-page must reopen the hero, not the audience rail.
                            page.reload(wait_until='load')
                            page.wait_for_function("document.querySelector('[data-bambu-hero-interactive]').dataset.revealSettled === 'true'",timeout=15000)
                            page.wait_for_timeout(500)  # beyond the reset script's 360ms settling window
                            assert page.evaluate('scrollY') <= 3, (engine.name,width,'mid-page refresh',page.evaluate('scrollY'))
                            assert not page.evaluate('location.hash'), (engine.name,width,'unexpected hash after refresh')
                            expect(page.locator('header .mobile-nav > nav')).to_be_hidden()
                            # Following the home scroll cue must not create a persistent anchor.
                            cue=page.locator('.bambu-home .bambu-wayfinding__link')
                            cue.click()
                            page.wait_for_function('scrollY > 100')
                            assert not page.evaluate('location.hash'), (engine.name,width,'scroll cue set a persistent hash')
                            page.reload(wait_until='load')
                            page.wait_for_function("document.querySelector('[data-bambu-hero-interactive]').dataset.revealSettled === 'true'",timeout=15000)
                            page.wait_for_timeout(500)
                            assert page.evaluate('scrollY') <= 3, (engine.name,width,'audience refresh',page.evaluate('scrollY'))
                            # Incoming section links should still work; only a subsequent reload clears them.
                            target=cue.get_attribute('href')
                            assert target and target.startswith('#'), target
                            page.goto(base+'index.html'+target,wait_until='load')
                            page.wait_for_function('scrollY > 100')
                            assert page.evaluate('location.hash')==target
                            page.reload(wait_until='load')
                            page.wait_for_function("document.querySelector('[data-bambu-hero-interactive]').dataset.revealSettled === 'true'",timeout=15000)
                            page.wait_for_timeout(500)
                            assert page.evaluate('scrollY') <= 3 and not page.evaluate('location.hash'), (engine.name,width,'anchored refresh',page.url,page.evaluate('scrollY'))
                            print(f'PASS: homepage reload {engine.name} {width}x{height}',flush=True)
                    ctx.close()
                browser.close()
    print('PASS: docked menu regression checks')
if __name__=='__main__': main()
