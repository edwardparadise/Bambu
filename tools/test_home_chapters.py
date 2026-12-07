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
                page.wait_for_timeout(300)
                for i,sel in enumerate(selectors):
                    if i==1:
                        page.locator(".bambu-hero-scroll").click()
                    elif i>1:
                        page.locator(selectors[i-1]+" [data-chapter-target='"+str(i)+"']:visible").first.click()
                    page.wait_for_timeout(450)
                    metrics=page.locator(sel).evaluate("""(el)=>({top:el.getBoundingClientRect().top,height:el.getBoundingClientRect().height,viewport:window.visualViewport.height,remaining:document.documentElement.scrollHeight-scrollY})""")
                    if width in (390,1440):
                        page.screenshot(path=str(OUT/f"rev07-{engine}-{width}-{i+1:02}.png"),animations="disabled")
                    print(engine,width,height,i,metrics,flush=True)
                    if i>0 and abs(metrics["top"])>2:failures.append((engine,width,height,i,"landing",metrics))
                    if width in (390,430) and i in (1,2,3,4) and abs(metrics["height"]-metrics["viewport"])>3:failures.append((engine,width,height,i,"height",metrics))
                    if width in (390,430) and i==5 and abs(metrics["remaining"]-metrics["viewport"])>3:failures.append((engine,width,height,i,"footer fit",metrics))
                for i in (4,3,2,1):
                    page.locator(selectors[i]+" [data-chapter-target='"+str(i-1)+"']:visible").first.scroll_into_view_if_needed()
                    page.locator(selectors[i]+" [data-chapter-target='"+str(i-1)+"']:visible").first.click()
                    page.wait_for_timeout(450)
                    top=page.locator(selectors[i-1]).evaluate("el=>el.getBoundingClientRect().top")
                    if abs(top)>2:failures.append((engine,width,height,i,"reverse",top))
                page.close()
            browser.close()
finally:server.shutdown()
assert not failures, failures
