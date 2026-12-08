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
allowed={"index.html","original-blue-stack-20261208.css","original-blue-stack-20261208.js","docs/ORIGINAL-BLUE-STACK.md","docs/development-register.md","tools/test_original_blue_stack.py","tools/curved-homepage-recipient.pem",".github/workflows/original-blue-stack.yml","original-blue-hero-20261208.js","original-blue-buttons-20261208.css","site.js"}
changed=subprocess.check_output(["git","diff","--name-only",BASE,"HEAD"],cwd=ROOT,text=True).splitlines()
assert set(changed)<=allowed,changed
assert (ROOT/"site.js").read_bytes().startswith(subprocess.check_output(["git","show",BASE+":site.js"],cwd=ROOT))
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
    p.wait_for_function("document.documentElement.classList.contains('deck-ready')||document.documentElement.classList.contains('desktop-original-ready')",timeout=5000)
def swipe(cdp,p,x1,y1,x2,y2):
    cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x1,"y":y1}]})
    for n in range(1,15):
        t=n/14
        cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x1+(x2-x1)*t,"y":y1+(y2-y1)*t}]})
        p.wait_for_timeout(22)
    cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]});p.wait_for_timeout(600)



def jump(p,i):
    p.evaluate("""i=>{const a=document.querySelectorAll('.deck-anchor')[i],h=document.querySelector('body>header');document.documentElement.style.setProperty('scroll-snap-type','none','important');scrollTo({top:Math.max(0,a.getBoundingClientRect().top+scrollY-h.getBoundingClientRect().height),behavior:'instant'})}""",i)
    p.wait_for_timeout(260)
    a=p.evaluate("""i=>{const a=document.querySelectorAll('.deck-anchor')[i],h=document.querySelector('body>header');return {anchor:a.getBoundingClientRect().top,header:h.getBoundingClientRect().bottom}}""",i)
    assert abs(a["anchor"]-a["header"])<=6,a

def verify(p,c,origin,w,h,motion):
    assert p.locator(".bambu-opening").count()==0,"No delayed intro overlay"
    assert p.locator(".deck-navigation").count()==0,"No numbered extra masthead"
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),"Page overflow"
    if w>700:
        assert p.locator("main.bambu-home>section[data-original-stack]").count()==0
        assert p.locator("body>footer.cinematic-home-footer").count()==1 and p.locator(".relaunch-utility").count()==1
        assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='none'")
        assert p.locator(".bambu-arch-action").count()==0
        p.mouse.move(w*.65,h*.55);p.mouse.wheel(0,150)
        p.wait_for_function("scrollY>20",timeout=4000)
        assert p.evaluate("scrollY")<400,"Desktop wheel must not jump a full card"
        p.mouse.wheel(0,-150);p.wait_for_timeout(350)
        if A.engine=="chromium":p.screenshot(path=str(OUT/"desktop-original.png"),animations="disabled")
        return {"width":w,"status":"PASS","desktop_original":True}
    assert p.locator("main.bambu-home>section[data-original-stack]").count()==6
    assert p.locator(".deck-menu-sections a").count()==6
    assert p.locator(".deck-contact-details .deck-workbook").get_attribute("href").endswith("office-move-and-refurbishment-workbook.pdf")
    assert p.locator(".deck-contact-details .bambu-company-registration").count()==1
    assert p.locator("header .bambu-header-geometry").is_hidden()
    assert p.evaluate("getComputedStyle(document.body).backgroundColor==='rgb(32, 33, 35)'")
    jump(p,0)
    initial=p.evaluate("""()=>{const a=document.querySelector('.relaunch-hero').getBoundingClientRect(),b=document.querySelector('#bambu-approach').getBoundingClientRect(),h=document.querySelector('header').getBoundingClientRect();return {top:a.top,bottom:a.bottom,next:b.top,header:h.bottom,vh:innerHeight}}""")
    assert abs(initial["top"]-initial["header"])<=6 and initial["bottom"]>=initial["vh"]-4 and initial["next"]>=initial["vh"]-4,initial
    if A.engine=="chromium":p.screenshot(path=str(OUT/f"mobile-opening-{w}-{motion}.png"),animations="disabled")
    overlap={"reduced_motion":True}
    if motion=="no-preference":
        p.evaluate("""()=>{const a=document.querySelectorAll('.deck-anchor')[1],h=document.querySelector('header').getBoundingClientRect().height;scrollTo({top:Math.max(0,a.getBoundingClientRect().top+scrollY-h-(innerHeight-h)*.45),behavior:'instant'})}""");p.wait_for_timeout(300)
        overlap=p.evaluate("""()=>{const a=document.querySelector('.relaunch-hero'),b=document.querySelector('#bambu-approach'),r=a.getBoundingClientRect(),s=b.getBoundingClientRect(),h=document.querySelector('header').getBoundingClientRect().bottom,t=document.elementFromPoint(innerWidth*.7,Math.min(innerHeight-8,s.top+15));return {priorTop:r.top,priorBottom:r.bottom,nextTop:s.top,header:h,position:getComputedStyle(a).position,covered:b.contains(t),height:r.height,available:innerHeight-h}}""")
        assert overlap["position"]=="sticky" and overlap["nextTop"]<overlap["priorBottom"]-10 and overlap["covered"],overlap
        if overlap["height"]<=overlap["available"]+4:assert abs(overlap["priorTop"]-overlap["header"])<=6,overlap
        opacity=p.locator("#bambu-approach").evaluate("e=>Number(getComputedStyle(e).opacity)")
        assert 0.89<=opacity<=1,opacity
        if A.engine=="chromium":p.screenshot(path=str(OUT/f"mobile-overlap-{w}.png"),animations="disabled")
    for card,selector,count in [(1,'[data-home-scene="02B"]',4),(3,'[data-home-scene="03C"]',3),(4,'[data-home-scene="04B"]',5)]:
        jump(p,card);scene=p.locator(selector);tabs=scene.locator('[role=tab]')
        assert tabs.count()==count
        for i in [count-1,0]:
            tabs.nth(i).click(timeout=7000)
            assert tabs.nth(i).get_attribute("aria-selected")=="true"
            assert scene.locator('[role=tabpanel]:visible').count()==1
            if card==1:assert scene.evaluate("""e=>{const a=e.querySelector('.aud-tabs').getBoundingClientRect(),b=e.querySelector('.aud-panel:not([hidden]) .aud-actions').getBoundingClientRect();return b.top>=a.bottom-1}"""),"Audience overlap"
        if A.engine=="chromium":p.screenshot(path=str(OUT/f"card-{card}-{w}-{motion}.png"),animations="disabled")
    jump(p,5)
    assert p.locator(".deck-contact-email").get_attribute("href")=="mailto:hello@bambuinteriors.co.uk"
    p.locator(".deck-contact-details>summary").click(timeout=7000)
    assert p.locator(".deck-contact-details .deck-workbook").is_visible()
    p.locator(".deck-contact-details>summary").click(timeout=7000)
    if A.engine=="chromium":p.screenshot(path=str(OUT/f"contact-{w}-{motion}.png"),animations="disabled")
    jump(p,0)
    assert p.locator(".bambu-hero-destinations a[data-arch-kind='curve']").count()==1
    assert p.locator(".bambu-hero-destinations a[data-arch-kind='material']").count()==1
    assert p.locator(".bambu-hero-destinations a.bambu-arch-action").evaluate_all("a=>a.every(e=>e.getBoundingClientRect().height>=43&&e.scrollWidth<=e.clientWidth+2)")
    slider=p.locator("[data-bambu-hero-range]");slider.focus();slider.press("Home");assert slider.input_value()=="0"
    slider.evaluate("e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}))}")
    p.locator("[data-study-open]").click(timeout=7000);assert p.locator("#design-study-modal[open]").count()==1
    p.locator("[data-study-close]").click();slider.press("End");assert slider.input_value()=="100"
    if A.engine=="chromium" and w==390 and motion=="no-preference":
        jump(p,0);p.evaluate("document.documentElement.style.removeProperty('scroll-snap-type')")
        cdp=c.new_cdp_session(p);swipe(cdp,p,w*.81,h*.76,w*.81,h*.25);p.wait_for_timeout(450)
        forward=p.evaluate("scrollY");assert forward>100,forward
        swipe(cdp,p,w*.81,h*.25,w*.81,h*.76);p.wait_for_timeout(450);assert p.evaluate("scrollY")<forward-40
        cdp.detach()
    jump(p,3)
    menu=p.locator("header details.mobile-nav");menu.locator(":scope>summary").click(timeout=7000);assert menu.evaluate("e=>e.open")
    services=menu.locator(".mobile-expertise[data-nav-group='services']")
    services.locator(":scope>summary").click(timeout=7000)
    assert services.get_by_role("link",name="Explore all services").is_visible()
    assert urlsplit(services.get_by_role("link",name="Explore all services").evaluate("e=>e.href")).path=="/services"
    services.locator(":scope>summary").click(timeout=7000)
    assert menu.locator("[data-bambu-view-toggle='classic']").is_visible()
    menu.locator(".deck-menu-sections>summary").click(timeout=7000)
    menu.locator(".deck-menu-sections a[href='#home-welcome']").click(timeout=7000)
    p.wait_for_timeout(900);assert not menu.evaluate("e=>e.open")
    assert abs(p.evaluate("scrollY"))<=12
    jump(p,3);p.locator("#w-p-0 a.underlink").click(timeout=7000);p.wait_for_url("**/case-studies#case-havas")
    assert p.locator("#case-havas").count()==1
    p.wait_for_function("!!document.querySelector('[data-bambu-return]')",timeout=7000)
    destmenu=p.locator("header details.mobile-nav");destmenu.locator(":scope>summary").click(timeout=7000)
    destmenu.locator("[data-bambu-return]").click(timeout=7000)
    p.wait_for_url(origin+"/**");p.wait_for_function("document.documentElement.classList.contains('deck-ready')",timeout=7000)
    p.wait_for_timeout(700)
    assert p.evaluate("""()=>{const a=document.querySelectorAll('.deck-anchor')[3],h=document.querySelector('body>header').getBoundingClientRect().bottom;return Math.abs(a.getBoundingClientRect().top-h)<45}"""),"Return must restore the experience card"
    return {"width":w,"motion":motion,"status":"PASS","opening":initial,"overlap":overlap}
results=[];failures=[]
with serve() as origin,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h,motion in [(1440,900,"no-preference"),(390,844,"no-preference"),(320,568,"no-preference"),(390,844,"reduce")]:
        c=context(browser,origin,w,h,motion);p=c.new_page();err=[];p.on("pageerror",lambda e:err.append(str(e)))
        try:
            ready(p,origin);p.wait_for_timeout(450)
            results.append(verify(p,c,origin,w,h,motion));assert not err,err
        except Exception as e:failures.append({"viewport":w,"motion":motion,"error":str(e),"trace":traceback.format_exc()})
        finally:c.close()
    # Explicit mobile classic preference, persisted across a normal route,
    # with a clear way back to the card experience.
    c=context(browser,origin,390,844,"reduce");p=c.new_page()
    try:
        ready(p,origin,"/?view=classic")
        assert p.locator(".deck-anchor").count()==0
        assert p.locator("body>footer").count()==1
        p.goto(origin+"/about",wait_until="load");p.wait_for_timeout(300)
        assert p.locator("[data-bambu-view-toggle='cards']").count()==1
        ready(p,origin)
        assert p.locator(".deck-anchor").count()==0
        ready(p,origin,"/?view=cards");assert p.locator(".deck-anchor").count()==6
        results.append({"view_preference":"classic and cards","status":"PASS"})
    except Exception as e:failures.append({"view_preference":"classic and cards","error":str(e),"trace":traceback.format_exc()})
    finally:c.close()
    # Actual first-card show-and-tell variants, with original href preserved.
    c=context(browser,origin,390,844,"reduce");p=c.new_page()
    try:
        for kind in ["curve","material","open"]:
            ready(p,origin,"/?card=welcome&button="+kind)
            a=p.locator(".bambu-hero-destination--contact")
            assert a.get_attribute("data-arch-kind")==kind and a.get_attribute("href")=="contact"
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"welcome-button-{kind}.png"),animations="disabled")
        results.append({"button_variants":"welcome","status":"PASS"})
    except Exception as e:failures.append({"button_variants":"welcome","error":str(e),"trace":traceback.format_exc()})
    finally:c.close()
    browser.close()
report={"engine":A.engine,"head":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"results":results,"failures":failures,"physical_iphone":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2));print(json.dumps(report),flush=True)
assert not failures,failures
