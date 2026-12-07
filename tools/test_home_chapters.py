"""Rev07: actual browser viewport captures, not generated mockups."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"audience-captures"
OUT.mkdir(exist_ok=True)
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
selectors=[".relaunch-hero","#bambu-approach",".why-drawing","[aria-labelledby=home-experience-title]","#home-process-entry","footer.cinematic-home-footer"]
failures=[]
try:
    with sync_playwright() as pw:
        for engine in ("chromium","webkit"):
            browser=getattr(pw,engine).launch()
            for width,height in ((390,744),(430,800),(320,568),(1440,900)):
                page=browser.new_page(viewport={"width":width,"height":height},device_scale_factor=3 if width<700 else 1,reduced_motion="reduce",is_mobile=width<700,has_touch=width<700)
                page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
                page.goto(base+"/index.html",wait_until="load")
                page.evaluate("document.fonts.ready")
                page.wait_for_timeout(650)
                assert page.locator(".bambu-hero-range-wrap").evaluate("el=>getComputedStyle(el).getPropertyValue('--bambu-rail').trim().toLowerCase()")=="#a1b1c2"
                assert page.locator(".chapter-nav-button[data-chapter-direction=up]:visible").count()==(0 if width<=950 else 4)
                assert page.locator(".chapter-nav-button[data-chapter-direction=down]:visible").count()==(0 if width<=950 else 4)
                assert page.locator(".aud-actions .chapter-nav-button").count()==0
                assert page.locator(".chapter-nav-button svg path").first.evaluate("el=>getComputedStyle(el).stroke")=="rgb(244, 245, 243)"
                # Simulate expanded/collapsed browser chrome by changing viewport height,
                # including a return from a lower chapter. This is not physical Safari chrome testing.
                if width in (390,430):
                    def check_opening(label):
                        metrics=page.evaluate("""()=>({next:document.querySelector('#bambu-approach').getBoundingClientRect().top,viewport:window.visualViewport.height,scroll:scrollY,hero:document.querySelector('.relaunch-hero').getBoundingClientRect().height})""")
                        if abs(metrics["scroll"])>2 or abs(metrics["next"]-metrics["viewport"])>3:
                            failures.append((engine,width,height,label,metrics))
                    page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
                    page.wait_for_timeout(300)
                    check_opening("initial opening")
                    page.locator(".bambu-hero-scroll").click()
                    page.wait_for_timeout(650)
                    page.set_viewport_size({"width":width,"height":height+100})
                    page.wait_for_timeout(400)
                    page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
                    page.wait_for_timeout(400)
                    check_opening("returned with collapsed chrome")
                    if width==390:
                        page.screenshot(path=str(OUT/f"rev09-{engine}-{width}-opening-tall.png"),animations="disabled")
                    page.set_viewport_size({"width":width,"height":height})
                    page.wait_for_timeout(400)
                    page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
                    page.wait_for_timeout(400)
                    check_opening("returned with expanded chrome")
                for i,sel in enumerate(selectors):
                    if i==1:
                        page.locator(".bambu-hero-scroll").click()
                    elif i>1:
                        if width<=950:
                            page.locator(sel).evaluate("el=>window.scrollTo({top:Math.round(el.getBoundingClientRect().top+scrollY),behavior:'instant'})")
                        else:
                            page.locator(selectors[i-1]+" [data-chapter-target='"+str(i)+"']:visible").first.click()
                    page.wait_for_timeout(650)
                    metrics=page.locator(sel).evaluate("""(el)=>({top:el.getBoundingClientRect().top,height:el.getBoundingClientRect().height,viewport:window.visualViewport.height,remaining:document.documentElement.scrollHeight-scrollY})""")
                    if width in (390,1440):
                        page.screenshot(path=str(OUT/f"rev09-{engine}-{width}-{i+1:02}.png"),animations="disabled")
                    print(engine,width,height,i,metrics,flush=True)
                    if i>0 and abs(metrics["top"])>2:failures.append((engine,width,height,i,"landing",metrics))
                    if width in (390,430) and i in (1,2,3,4) and metrics["height"]<metrics["viewport"]-3:failures.append((engine,width,height,i,"height",metrics))
                    if width in (390,430) and i==5 and metrics['remaining']<metrics['viewport']-3:failures.append((engine,width,height,i,'footer reachability',metrics))
                # Desktop mouse wheel; mobile Chromium wheel and WebKit touch-controller simulation (not a physical iPhone test).
                if width>950:
                    for i in (4,3,2,1):
                        page.locator(selectors[i]+" [data-chapter-target='"+str(i-1)+"']:visible").first.click()
                        page.wait_for_timeout(650)
                        top=page.evaluate("scrollY") if i==1 else page.locator(selectors[i-1]).evaluate("el=>el.getBoundingClientRect().top")
                        if abs(top)>2:failures.append((engine,width,height,i,"reverse",top))
                if width in (390,1440):
                    snap=page.evaluate("""()=>({type:getComputedStyle(document.documentElement).scrollSnapType,root:document.documentElement.className,dialogs:[...document.querySelectorAll('dialog[open]')].map(x=>x.id||x.className),menu:!!document.querySelector('details.mobile-nav[open]')})""")
                    assert snap["type"]=="none",snap
                    # Native scroll destination samples in both directions. WebKit mobile does not expose a real swipe API.
                    for idx in (2,3,2):
                        page.locator(selectors[idx]).evaluate("el=>window.scrollTo({top:Math.round(el.getBoundingClientRect().top+scrollY),behavior:'instant'})")
                        page.wait_for_timeout(650)
                        position=page.locator(selectors[idx]).evaluate("el=>el.getBoundingClientRect().top")
                        if abs(position)>2:failures.append((engine,width,height,"native destination",idx,position))
                    if width>950:
                        page.mouse.move(width//2,height//2)
                        step=150 if width>950 else height*.94
                        for idx,delta in ((3,step),(2,-step)):
                            page.mouse.wheel(0,delta)
                            page.wait_for_timeout(1100)
                            position=page.locator(selectors[idx]).evaluate("el=>el.getBoundingClientRect().top")
                            if abs(position)>3:failures.append((engine,width,height,"native wheel",idx,position))
                    if width<700 and engine=="chromium":
                        start=page.evaluate("scrollY")
                        page.mouse.move(width//2,height//2)
                        page.mouse.wheel(0,100)
                        page.wait_for_timeout(650)
                        assert 50<=page.evaluate("scrollY")-start<=150, "Mobile must scroll freely, not snap by chapter"
                    # Footer styling should match approved Rev06, not Rev08 compression.
                    if width<700:
                        assert page.locator(".bambu-footer-invite__inner").evaluate("el=>parseFloat(getComputedStyle(el).minHeight)")>=280
                    # All footer content must be reachable, including return to top.
                    page.evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
                    page.wait_for_timeout(450)
                    assert page.locator(".bambu-cookie-settings").is_visible()
                    assert page.locator("footer .footer-workbook").is_visible()
                    assert page.locator("main .relaunch-utility").count()==0
                page.close()
            browser.close()
finally:server.shutdown()
assert not failures, failures
