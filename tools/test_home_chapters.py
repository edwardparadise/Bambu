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
selectors=[".relaunch-hero","#bambu-approach",".why-drawing","[aria-labelledby=home-experience-title]","#home-process-entry",".relaunch-utility"]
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
                assert page.locator(".bambu-hero-range-wrap").evaluate("el=>getComputedStyle(el).getPropertyValue('--bambu-rail').trim().toLowerCase()")=="#b89b68"
                assert page.locator(".chapter-nav-button[data-chapter-direction=up]:visible").count()==(0 if width<=950 else 4)
                assert page.locator(".chapter-nav-button[data-chapter-direction=down]:visible").count()==4
                assert page.locator(".aud-actions .chapter-nav-button").count()==0
                assert page.locator(".chapter-nav-button svg path").first.evaluate("el=>getComputedStyle(el).stroke")=="rgb(244, 243, 238)"
                for i,sel in enumerate(selectors):
                    if i==1:
                        page.locator(".bambu-hero-scroll").click()
                    elif i>1:
                        page.locator(selectors[i-1]+" [data-chapter-target='"+str(i)+"']:visible").first.click()
                    page.wait_for_timeout(650)
                    metrics=page.locator(sel).evaluate("""(el)=>({top:el.getBoundingClientRect().top,height:el.getBoundingClientRect().height,viewport:window.visualViewport.height,remaining:document.documentElement.scrollHeight-scrollY})""")
                    if width in (390,1440):
                        page.screenshot(path=str(OUT/f"rev08-{engine}-{width}-{i+1:02}.png"),animations="disabled")
                    print(engine,width,height,i,metrics,flush=True)
                    if i>0 and abs(metrics["top"])>2:failures.append((engine,width,height,i,"landing",metrics))
                    if width in (390,430) and i in (1,2,3,4) and abs(metrics["height"]-metrics["viewport"])>3:failures.append((engine,width,height,i,"height",metrics))
                    if width in (390,430) and i==5 and abs(metrics["remaining"]-metrics["viewport"])>3:failures.append((engine,width,height,i,"footer fit",metrics))
                # Desktop mouse wheel; mobile Chromium wheel and WebKit touch-controller simulation (not a physical iPhone test).
                if width>950:
                    for i in (4,3,2,1):
                        page.locator(selectors[i]+" [data-chapter-target='"+str(i-1)+"']:visible").first.click()
                        page.wait_for_timeout(650)
                        top=page.evaluate("scrollY") if i==1 else page.locator(selectors[i-1]).evaluate("el=>el.getBoundingClientRect().top")
                        if abs(top)>2:failures.append((engine,width,height,i,"reverse",top))
                if width in (390,1440):
                    page.locator(selectors[2]).evaluate("el=>window.scrollTo({top:Math.round(el.getBoundingClientRect().top+scrollY),behavior:'instant'})")
                    page.wait_for_timeout(300)
                    def gesture(direction):
                        if engine=="webkit" and width<700:
                            # WebKit mobile does not expose Playwright mouse.wheel.
                            # Model the native scroll between touchstart and touchend; test the real settling controller.
                            page.evaluate("""d=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);const start={clientX:innerWidth/2,clientY:innerHeight/2};const finish={clientX:start.clientX,clientY:start.clientY-d*150};for(const [type,props] of [['touchstart',{touches:[start]}],['touchend',{changedTouches:[finish]}]]){if(type==='touchend')window.scrollBy({top:d*150,behavior:'instant'});const ev=new Event(type,{bubbles:true});for(const [k,v] of Object.entries(props))Object.defineProperty(ev,k,{value:v});e.dispatchEvent(ev)}}""",direction)
                        else:
                            page.mouse.move(width//2,height//2)
                            page.mouse.wheel(0,150*direction)
                    gesture(1)
                    page.wait_for_timeout(1100)
                    position=page.locator(selectors[3]).evaluate("el=>el.getBoundingClientRect().top")
                    if abs(position)>2:failures.append((engine,width,height,"wheel down",position))
                    gesture(-1)
                    page.wait_for_timeout(1100)
                    position=page.locator(selectors[2]).evaluate("el=>el.getBoundingClientRect().top")
                    if abs(position)>2:failures.append((engine,width,height,"wheel up",position))
                page.close()
            browser.close()
finally:server.shutdown()
assert not failures, failures
