"""Render isolated design-review options at actual responsive viewport sizes."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"homepage-review-captures"
OUT.mkdir(exist_ok=True)
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
ids=["01","02A","02B","02C","03A","03B","03C","03D","03E","04A","04B","04C","04D","04E","05A","05B","05C","05D","05E"]
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        for w,h in [(390,844),(1440,900),(320,640)]:
            page=browser.new_page(viewport={"width":w,"height":h},device_scale_factor=2 if w==390 else 1,reduced_motion="reduce")
            page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
            for opt in ids:
                page.goto(base+"/docs/reviews/homepage-five-sections.html?option="+opt)
                page.evaluate("document.fonts.ready")
                active=page.locator("main:not([hidden])")
                expect(active).to_have_count(1)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), (opt,w,"overflow")
                assert active.evaluate("el => [...el.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0)"),(opt,w,"image load")
                tabs=active.get_by_role("tab")
                if tabs.count():
                    for i in range(tabs.count()):
                        tabs.nth(i).click()
                        expect(tabs.nth(i)).to_have_attribute("aria-selected","true")
                        expect(active.get_by_role("tabpanel")).to_have_count(1)
                    tabs.first.click()
                if opt=="01":
                    assert active.locator(".compact-actions").evaluate("el=>el.getBoundingClientRect().height<=54")
                    assert active.locator(".slim-rail").evaluate("el=>el.getBoundingClientRect().width>=150")
                    assert active.locator(".slider-visual img").evaluate("el=>{const b=el.getBoundingClientRect(),d=document.querySelector('main:not([hidden]) .down').getBoundingClientRect();return b.right<=d.left||b.bottom<=d.top||b.top>=d.bottom}")
                    r=active.locator("input[type=range]")
                    r.evaluate("el=>{el.value=50;el.dispatchEvent(new Event('input'))}")
                    assert active.locator(".cad").evaluate("el=>getComputedStyle(el).opacity==='1'")
                    r.evaluate("el=>{el.value=100;el.dispatchEvent(new Event('input'))}")
                if opt=="04C":
                    active.locator("summary").nth(1).click()
                    expect(active.locator("details").nth(1)).to_have_attribute("open","")
                    active.locator("summary").nth(1).click()
                if w!=320:
                    active.screenshot(path=str(OUT/f"{opt}-{'mobile' if w==390 else 'desktop'}.png"),animations="disabled")
                print(f"PASS {w} {opt}",flush=True)
            page.close()
        browser.close()
finally:
    server.shutdown()
