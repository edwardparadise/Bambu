#!/usr/bin/env python3
"""Blue editorial cards, private preview actual source acceptance."""
import argparse,contextlib,json,subprocess,threading,traceback
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit,unquote
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
P=argparse.ArgumentParser()
P.add_argument("--output",type=Path,required=True)
P.add_argument("--engine",choices=["chromium","webkit"],required=True)
A=P.parse_args();ROOT=Path(__file__).resolve().parents[1];OUT=A.output.resolve();OUT.mkdir(parents=True,exist_ok=True)
BASE="df3857fd9eaeb9ae8508c0f8fbf39d021f352582"
allowed={"index.html","original-blue-stack-20261208.css","original-blue-stack-20261208.js","docs/ORIGINAL-BLUE-STACK.md","docs/development-register.md","tools/test_original_blue_stack.py","tools/curved-homepage-recipient.pem",".github/workflows/original-blue-stack.yml"}
changed=subprocess.check_output(["git","diff","--name-only",BASE,"HEAD"],cwd=ROOT,text=True).splitlines()
assert set(changed)<=allowed,changed
assert (ROOT/"site.js").read_bytes()==subprocess.check_output(["git","show",BASE+":site.js"],cwd=ROOT)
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
def context(browser,origin,w,h,motion="reduce"):
    c=browser.new_context(viewport={"width":w,"height":h},is_mobile=w<=700,has_touch=w<=700,device_scale_factor=1,reduced_motion=motion)
    c.route("**/*",lambda r:r.continue_() if r.request.method in ("GET","HEAD") and r.request.url.startswith((origin+"/","data:","blob:")) else r.abort())
    return c
def ready(p,origin,path="/"):
    res=p.goto(origin+path,wait_until="load",timeout=25000);assert res and res.ok
    p.evaluate("document.fonts.ready");p.wait_for_timeout(180)
    reject=p.get_by_role("button",name="Reject optional",exact=True)
    if reject.count() and reject.first.is_visible():reject.first.click(timeout=4000)
    p.wait_for_function("document.documentElement.classList.contains('original-stack-ready')",timeout=5000)
def swipe(cdp,p,x1,y1,x2,y2):
    cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x1,"y":y1}]})
    for n in range(1,15):
        t=n/14
        cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x1+(x2-x1)*t,"y":y1+(y2-y1)*t}]})
        p.wait_for_timeout(22)
    cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]});p.wait_for_timeout(600)

def verify(p,c,origin,w,h,motion):
    chapters=p.locator("main.bambu-home>section[data-original-stack]")
    assert chapters.count()==5
    assert p.locator(".chapter-nav-pair").count()==0
    assert p.locator("main.bambu-home>section.relaunch-hero").count()==1
    assert p.locator(".why-drawing-art img").count()==1
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),"Page overflow"
    p.evaluate("scrollTo({top:0,behavior:'instant'})");p.wait_for_timeout(500)
    assert p.evaluate("""()=>{const a=document.querySelector('.relaunch-hero').getBoundingClientRect(),b=document.querySelector('#bambu-approach').getBoundingClientRect();return a.bottom>=innerHeight-4&&b.top>=innerHeight-4}"""),"Opening must fill screen; next card must not peek"
    if motion=="no-preference":
        assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='y mandatory'")
        p.evaluate("""()=>{document.documentElement.style.setProperty('scroll-snap-type','none','important');const a=document.querySelector('#bambu-approach');scrollTo({top:Math.max(0,a.getBoundingClientRect().top+scrollY-innerHeight*.48),behavior:'instant'})}""")
        p.wait_for_timeout(180)
        overlap=p.evaluate("""()=>{const a=document.querySelector('.relaunch-hero'),b=document.querySelector('#bambu-approach'),r=a.getBoundingClientRect(),s=b.getBoundingClientRect(),top=document.elementFromPoint(innerWidth*.65,Math.min(innerHeight-8,s.top+15));return {priorTop:r.top,nextTop:s.top,priorBottom:r.bottom,covered:b.contains(top),tall:a.hasAttribute('data-stack-tall'),position:getComputedStyle(a).position,mainOverflow:getComputedStyle(a.parentElement).overflowY,bodyOverflow:getComputedStyle(document.body).overflowY}}""")
        if w>=390:assert not overlap["tall"],overlap
        if not overlap["tall"]:
            assert abs(overlap["priorTop"])<=4 and overlap["nextTop"]<overlap["priorBottom"]-10 and overlap["covered"],overlap
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"overlap-{w}.png"),animations="disabled")
        p.evaluate("""()=>{document.documentElement.style.removeProperty('scroll-snap-type');scrollTo({top:0,behavior:'instant'})}""");p.wait_for_timeout(350)
        if A.engine=="chromium" and w==390:
            cdp=c.new_cdp_session(p);swipe(cdp,p,w*.86,h*.78,w*.86,h*.22);p.wait_for_timeout(450)
            forward=p.evaluate("scrollY");assert forward>100,forward
            swipe(cdp,p,w*.86,h*.22,w*.86,h*.78);p.wait_for_timeout(450)
            assert p.evaluate("scrollY")<forward-50;cdp.detach()
    else:
        assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='none'")
        overlap={"reduced_motion":True}
    # Disable snap while checking direct control access, so automated
    # element scrolling does not change the chapter under the click.
    p.evaluate("document.documentElement.style.setProperty('scroll-snap-type','none','important')")
    for selector,count in [('[data-home-scene="02B"]',4),('[data-home-scene="03C"]',3),('[data-home-scene="04B"]',5)]:
        scene=p.locator(selector);tabs=scene.locator('[role=tab]')
        assert tabs.count()==count
        scene.evaluate("e=>e.closest('section').scrollIntoView({block:'start',behavior:'instant'})")
        p.wait_for_timeout(180)
        for i in [count-1,0]:
            tabs.nth(i).click()
            assert tabs.nth(i).get_attribute("aria-selected")=="true"
            assert scene.locator('[role=tabpanel]:visible').count()==1
    # Original slider, study, and project route.
    p.evaluate("scrollTo({top:0,behavior:'instant'})");p.wait_for_timeout(250)
    slider=p.locator("[data-bambu-hero-range]");slider.focus();slider.press("Home")
    assert slider.input_value()=="0"
    slider.evaluate("e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}))}")
    p.locator("[data-study-open]").click();assert p.locator("#design-study-modal[open]").count()==1
    p.locator("[data-study-close]").click();slider.press("End");assert slider.input_value()=="100"
    p.locator('[data-home-scene="03C"]').evaluate("e=>e.closest('section').scrollIntoView({block:'start',behavior:'instant'})")
    p.locator("#w-p-0 a.underlink").click();p.wait_for_url("**/case-studies#case-havas")
    assert p.locator("#case-havas").count()==1
    return {"width":w,"motion":motion,"status":"PASS","overlap":overlap}
results=[];failures=[]
with serve() as origin,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h,motion in [(1440,900,"no-preference"),(390,844,"no-preference"),(320,568,"no-preference"),(390,844,"reduce")]:
        c=context(browser,origin,w,h,motion);p=c.new_page();err=[];p.on("pageerror",lambda e:err.append(str(e)))
        try:
            ready(p,origin)
            p.wait_for_timeout(500)
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"opening-{w}-{motion}.png"),animations="disabled")
            results.append(verify(p,c,origin,w,h,motion));assert not err,err
        except Exception as e:failures.append({"viewport":w,"motion":motion,"error":str(e),"trace":traceback.format_exc()})
        finally:c.close()
    browser.close()
report={"engine":A.engine,"head":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"results":results,"failures":failures,"physical_iphone":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2));print(json.dumps(report),flush=True)
assert not failures,failures
