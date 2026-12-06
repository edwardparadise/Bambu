"""Private review renders: no production site edits."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright, expect
ROOT = Path(__file__).resolve().parents[1]
out = ROOT / "why-further-captures"
out.mkdir(exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width, height in [(390,844),(1440,900),(320,640)]:
            page = browser.new_page(viewport={"width":width,"height":height},device_scale_factor=2 if width==390 else 1,reduced_motion="reduce")
            for number in range(6,11):
                opt=f"{number:02d}"
                page.goto(base+"/docs/reviews/why-bambu-further.html?option="+opt)
                page.evaluate("document.fonts.ready")
                section = page.locator("main:not([hidden]) .scene")
                expect(section).to_be_visible()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (width,opt)
                assert section.evaluate("el => [...el.querySelectorAll('img')].every(i => i.complete && i.naturalWidth > 0)")
                assert section.evaluate("el => [...el.querySelectorAll('h2,h3,p')].filter(x=>x.getBoundingClientRect().width>0).every(x=>x.getBoundingClientRect().right <= innerWidth+1)")
                if number==10 and width>=701:
                    geometry = section.evaluate("""el => {
                      const s=el.getBoundingClientRect(), f=el.querySelector('.drawing').getBoundingClientRect(), img=el.querySelector('.drawing img').getBoundingClientRect();
                      return {width:f.width/s.width,height:f.height/s.height,right:Math.abs(f.right-s.right),imageHeight:img.height};
                    }""")
                    assert geometry["width"] >= .64 and geometry["height"] >= .98 and geometry["right"] < 2, geometry
                    assert geometry["imageHeight"] >= 650, geometry
                if number==8:
                    for i in range(3):
                        section.get_by_role("tab").nth(i).click()
                        expect(section.get_by_role("tabpanel")).to_be_visible()
                    section.get_by_role("tab").first.click()
                if width!=320:
                    section.screenshot(path=str(out/f"why-{opt}-{'mobile' if width==390 else 'desktop'}.png"),animations="disabled")
                print(f"PASS {width} option {opt}",flush=True)
            page.close()
        browser.close()
finally:
    server.shutdown()
