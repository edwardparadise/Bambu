#!/usr/bin/env python3
"""Curved BAMBU homepage private design review, actual source, no production requests."""
import argparse,contextlib,json,subprocess,threading,traceback
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
P=argparse.ArgumentParser()
P.add_argument("--output",type=Path,required=True)
P.add_argument("--engine",choices=["chromium","webkit"],required=True)
A=P.parse_args();ROOT=Path(__file__).resolve().parents[1];OUT=A.output.resolve();OUT.mkdir(parents=True,exist_ok=True)
BASE="df3857fd9eaeb9ae8508c0f8fbf39d021f352582"
allowed={"index.html","curved-homepage-20261208.css","curved-homepage-20261208.js","docs/CURVED-HOMEPAGE.md","docs/development-register.md","tools/test_curved_homepage.py","tools/curved-homepage-recipient.pem",".github/workflows/curved-homepage-review.yml"}
changed=subprocess.check_output(["git","diff","--name-only",BASE,"HEAD"],cwd=ROOT,text=True).splitlines()
assert set(changed)<=allowed,changed
class Clean(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_GET(self):
        p=urlsplit(self.path);path=Path(self.directory)/unquote(p.path).lstrip("/")
        if not path.exists() and not path.suffix and path.with_suffix(".html").is_file():self.path=p.path+".html"
        return super().do_GET()
@contextlib.contextmanager
def serve():
    s=ThreadingHTTPServer(("127.0.0.1",0),partial(Clean,directory=str(ROOT)))
    threading.Thread(target=s.serve_forever,daemon=True).start()
    try:yield "http://127.0.0.1:"+str(s.server_port)
    finally:s.shutdown();s.server_close()
def context(browser,origin,w,h):
    c=browser.new_context(viewport={"width":w,"height":h},is_mobile=w<=700,has_touch=w<=700,device_scale_factor=1,reduced_motion="reduce")
    c.route("**/*",lambda r:r.continue_() if r.request.method in ("GET","HEAD") and r.request.url.startswith((origin+"/","data:","blob:")) else r.abort())
    return c
def ready(p,origin,path="/"):
    res=p.goto(origin+path,wait_until="load",timeout=25000);assert res and res.ok
    p.evaluate("document.fonts.ready");p.wait_for_timeout(250)
    reject=p.get_by_role("button",name="Reject optional",exact=True)
    if reject.count() and reject.first.is_visible():reject.first.click(timeout=4000)
    p.evaluate("""async()=>{await Promise.all([...document.querySelectorAll('main img')].filter(i=>i.getBoundingClientRect().height>0).map(i=>{i.loading='eager';return i.decode()}))}""")
    p.evaluate("window.scrollTo(0,0)");p.wait_for_timeout(250)
def verify(p,origin,w,h):
    assert p.locator("main.flow-home").count()==1
    assert p.locator("#home-title").inner_text().strip().endswith("purposeful.")
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),"page overflow"
    assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='none'"),"page snapping"
    assert p.locator(".flow-hero-art").evaluate("e=>getComputedStyle(e).borderTopLeftRadius") not in ("0px","0%"),"curve missing"
    assert p.locator(".flow-aud-tabs a").all_inner_texts()==["Occupiers","Landlords","Operators","Agents"]
    assert p.locator(".flow-aud-tabs a").evaluate_all("a=>a.every(e=>e.getBoundingClientRect().height>=44&&e.scrollWidth<=e.clientWidth+2)")
    assert p.locator(".flow-project").count()==3
    assert p.locator(".flow-project .credit").inner_text()=="Building reference photograph"
    assert p.locator(".flow-stage-tabs a").count()==5
    assert p.locator(".flow-hero-art img").evaluate_all("a=>a.every(e=>e.complete&&e.naturalWidth>0)")
    assert p.locator("footer .flow-workbook").count()==1
    assert p.locator(".flow-action:visible").evaluate_all("a=>a.every(e=>e.scrollWidth<=e.clientWidth+3&&e.getBoundingClientRect().height>=43)"),"action overflow/height"
    # Original comparison remains fully selectable and study launcher uses same stage.
    slider=p.locator("[data-bambu-hero-range]");slider.focus();p.keyboard.press("Home")
    assert slider.input_value()=="0"
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="sketch"
    slider.evaluate("e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="cad"
    p.locator("[data-study-open]").click();assert p.locator("#design-study-modal[open]").count()==1
    assert p.locator("#design-study-modal").get_attribute("data-stage")=="cad"
    p.locator("[data-study-close]").click();assert p.locator("#design-study-modal[open]").count()==0
    slider.focus();p.keyboard.press("End");assert slider.input_value()=="100"
    for i,dest in enumerate(["/tenants","/landlords","/operators","/agents"]):
        tab=p.locator(".flow-aud-tabs a").nth(i);tab.click()
        assert tab.get_attribute("aria-selected")=="true"
        panel=p.locator(".flow-aud-panel:visible");assert panel.count()==1
        assert panel.locator("a.flow-action").get_attribute("href")==dest
    p.locator(".flow-aud-tabs a").first.click();p.keyboard.press("ArrowRight")
    assert p.locator(".flow-aud-tabs a").nth(1).get_attribute("aria-selected")=="true"
    p.locator(".flow-stage-tabs a").last.click();assert p.locator(".flow-stage-panel:visible h3").inner_text()=="Have someone to call after move-in."
    # Contact destination, menu availability, no actual message.
    assert p.locator(".flow-hero-copy a.flow-action").get_attribute("href")=="/contact"
    if w<=700:
        p.evaluate("window.scrollTo(0,0)");p.wait_for_timeout(180)
        p.locator("header details.mobile-nav>summary").click()
        assert p.locator("header details.mobile-nav").evaluate("e=>e.open")
        p.locator("header details.mobile-nav>summary").click()
    else:
        assert p.locator("header .desktop-nav").is_visible()
    p.evaluate("window.scrollTo(0,0)");p.wait_for_timeout(200)
    if A.engine=="chromium":
        p.mouse.move(w//2,h//2);p.mouse.wheel(0,120);p.wait_for_timeout(450)
        assert 20<p.evaluate("scrollY")<300,"unexpected forced chapter movement"
        p.mouse.wheel(0,-120);p.wait_for_timeout(450)
        assert p.evaluate("scrollY")<45,"reverse scroll"
    return {"width":w,"height":h,"scrollHeight":p.evaluate("document.documentElement.scrollHeight"),"status":"PASS"}
results=[];fails=[]
with serve() as origin,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h in [(1440,900),(390,844),(320,568)]:
        c=context(browser,origin,w,h);p=c.new_page();err=[];p.on("pageerror",lambda e:err.append(str(e)))
        try:
            ready(p,origin)
            if A.engine=="chromium":
                p.screenshot(path=str(OUT/f"homepage-{w}.png"),animations="disabled")
                p.screenshot(path=str(OUT/f"homepage-{w}-full.png"),full_page=True,animations="disabled")
            result=verify(p,origin,w,h)
            assert not err,err
            results.append(result)
        except Exception as e:fails.append({"viewport":w,"error":str(e),"trace":traceback.format_exc()})
        finally:c.close()
    if A.engine=="chromium":
        c=context(browser,origin,390,844);p=c.new_page()
        for variant in ("line","block","split","frame"):
            try:
                ready(p,origin,"/?buttons="+variant)
                assert p.locator("html").get_attribute("data-flow-buttons")==variant
                assert p.locator(".flow-hero-copy .flow-action").evaluate("e=>e.getBoundingClientRect().height>=44&&e.scrollWidth<=e.clientWidth+2")
                # Genuine homepage viewport, with the button variant applied.
                p.screenshot(path=str(OUT/f"button-{variant}.png"),animations="disabled")
                p.locator(".flow-hero-copy .flow-action").screenshot(path=str(OUT/f"button-detail-{variant}.png"),animations="disabled")
            except Exception as e:fails.append({"button":variant,"error":str(e)})
        c.close()
        paths=[OUT/f"button-{v}.png" for v in ("line","block","split","frame")]
        if all(x.is_file() for x in paths):
            pics=[Image.open(x).convert("RGB") for x in paths]
            gap=15;top=42;canvas=Image.new("RGB",(sum(i.width for i in pics)+gap*5,max(i.height for i in pics)+top+gap),"#E6E3DC")
            draw=ImageDraw.Draw(canvas);font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",16);x=gap
            for label,img in zip(("A / Line","B / Solid","C / Split","D / Frame"),pics):
                draw.text((x,13),label,fill="#202123",font=font);canvas.paste(img,(x,top));x+=img.width+gap
            canvas.save(OUT/"button-options.png")
    browser.close()
report={"engine":A.engine,"head":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"changed":changed,"results":results,"failures":fails,"physical_iphone":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2))
print(json.dumps(report),flush=True)
assert not fails,fails
