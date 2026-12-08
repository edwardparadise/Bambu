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
allowed={"index.html","site.js","bambu-card-actions-20261208.css","bambu-card-home-20261208.css","bambu-card-home-20261208.js","tools/test_blue_editorial_cards.py","tools/curved-homepage-recipient.pem",".github/workflows/blue-editorial-cards.yml","docs/BLUE-EDITORIAL-CARDS.md","docs/development-register.md"}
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
    p.wait_for_function("document.documentElement.classList.contains('bambu-architectural-review')",timeout=5000)
def swipe(cdp,p,x1,y1,x2,y2):
    cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x1,"y":y1}]})
    for n in range(1,15):
        t=n/14
        cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x1+(x2-x1)*t,"y":y1+(y2-y1)*t}]})
        p.wait_for_timeout(22)
    cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]});p.wait_for_timeout(600)
def check_actions(locator, label):
    # Do not overlook pseudo-element scroll overflow, clipped labels or arrows.
    bad=locator.evaluate_all("""a=>a.flatMap(e=>{
      const r=e.getBoundingClientRect();if(!r.width||!r.height)return [];
      const t=e.querySelector('.arch-label'),arrow=e.querySelector('.arch-end');
      const b=t?.getBoundingClientRect(),s=arrow?.getBoundingClientRect();
      const inside=x=>x&&x.left>=r.left-2&&x.right<=r.right+2&&x.top>=r.top-2&&x.bottom<=r.bottom+2;
      return r.height>=43&&e.scrollWidth<=e.clientWidth+2&&inside(b)&&inside(s)&&t.scrollWidth<=t.clientWidth+2&&!!e.getAttribute('href')&&!!t.textContent.trim()?[]:[{label:t?.textContent,kind:e.dataset.archKind,href:e.getAttribute('href'),width:r.width,height:r.height,scroll:e.scrollWidth,client:e.clientWidth,labelWidth:t?.clientWidth,labelScroll:t?.scrollWidth,arrowInside:inside(s),labelInside:inside(b)}]
    })""")
    assert not bad, f"{label}: {bad}"
def verify(p,c,origin,w,h):
    assert p.locator(".editorial-card").count()==5
    assert "cradle-to-grave" not in p.locator("body").inner_text().lower()
    assert p.locator("#home-process-heading").inner_text().replace("\n"," ")=="From first ideas to lasting support."
    assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='none'")
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),"Page overflow"
    assert p.locator(".card-why-art img").evaluate("i=>i.complete&&i.naturalWidth>0")
    assert p.locator(".card-story").count()==7 and p.locator(".card-stage").count()==5
    assert p.locator(".card-project .credit").text_content()=="Building reference photograph"
    assert set(p.locator("main a.bambu-arch-action").evaluate_all("a=>a.map(x=>x.dataset.archKind)"))=={"curve","material","marker","open","dimension","grid","junction","continuous"}
    check_actions(p.locator("main a.bambu-arch-action"),"Home CTA geometry")
    assert p.locator("footer .card-workbook").count()==1
    assert p.locator("footer.card-footer").evaluate("f=>f.getBoundingClientRect().bottom-f.querySelector('.footer-bottom').getBoundingClientRect().bottom<=35"),"Excess footer space"
    for ident,n in [("card-audience-rail",4),("card-project-rail",3),("card-process-rail",5)]:
        r=p.locator("#"+ident);assert r.locator(":scope>[data-card-item]").count()==n
        assert r.evaluate("e=>e.scrollWidth>e.clientWidth+20"),"Horizontal rail missing"
        assert r.evaluate("""e=>{const r=e.getBoundingClientRect(),a=e.children[0].getBoundingClientRect(),b=e.children[1].getBoundingClientRect();return Math.abs(a.width-r.width)<=3&&b.left>=r.right-2}"""),"Adjacent card must not peek"
        nav=r.locator("..").locator(".card-selectors a");nav.last.click();p.wait_for_timeout(250)
        assert r.evaluate("e=>e.scrollLeft>30")
        nav.first.click();p.wait_for_timeout(250);assert r.evaluate("e=>e.scrollLeft<=3")
    if A.engine=="chromium" and w==390:
        r=p.locator("#card-audience-rail");r.scroll_into_view_if_needed();p.wait_for_timeout(200);b=r.bounding_box()
        y=max(135,min(h-100,b["y"]+110));x1=b["x"]+b["width"]*.78;x2=b["x"]+b["width"]*.18
        cdp=c.new_cdp_session(p);swipe(cdp,p,x1,y,x2,y);forward=r.evaluate("e=>e.scrollLeft")
        assert forward>25,forward
        swipe(cdp,p,x2,y,x1,y);assert r.evaluate("e=>e.scrollLeft")<forward-20
        assert urlsplit(p.url).path=="/"
        b=r.bounding_box();y=max(220,min(h-120,b["y"]+180));x=b["x"]+b["width"]*.48
        top=p.evaluate("scrollY");swipe(cdp,p,x,y,x,y-120);down=p.evaluate("scrollY");assert down>top+20,(top,down)
        swipe(cdp,p,x,y-120,x,y);assert p.evaluate("scrollY")<down-15
        cdp.detach()
    # Native comparison and existing study modal.
    slider=p.locator("[data-bambu-hero-range]");slider.focus();slider.press("Home")
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="sketch"
    slider.evaluate("e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}))}")
    p.locator("[data-study-open]").click();assert p.locator("#design-study-modal[open]").count()==1
    assert p.locator("#design-study-modal").get_attribute("data-stage")=="cad"
    p.locator("[data-study-close]").click();slider.press("End");assert slider.input_value()=="100"
    p.locator(".card-project").first.locator("a.card-action").click();p.wait_for_url("**/case-studies#case-havas")
    assert p.locator("#case-havas").count()==1;p.go_back();ready(p,origin)
    p.evaluate("scrollTo(0,0)");p.wait_for_timeout(180)
    if w<=700:
        m=p.locator("header details.mobile-nav");m.locator(":scope>summary").click();assert m.evaluate("e=>e.open");m.locator(":scope>summary").click()
    if A.engine=="chromium":
        p.mouse.move(w//2,h//2);p.mouse.wheel(0,110);p.wait_for_timeout(350);assert 20<p.evaluate("scrollY")<280
        p.mouse.wheel(0,-110);p.wait_for_timeout(350);assert p.evaluate("scrollY")<45
    return {"width":w,"status":"PASS","scroll_height":p.evaluate("document.documentElement.scrollHeight")}
results=[];failures=[]
with serve() as origin,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h in [(1440,900),(390,844),(320,568)]:
        c=context(browser,origin,w,h);p=c.new_page();err=[];p.on("pageerror",lambda e:err.append(str(e)))
        try:
            ready(p,origin);p.evaluate("""async()=>{await Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading='eager';return i.decode()}))}""")
            if A.engine=="chromium":
                p.screenshot(path=str(OUT/f"homepage-{w}.png"),animations="disabled")
                p.screenshot(path=str(OUT/f"homepage-{w}-full.png"),full_page=True,animations="disabled")
            results.append(verify(p,c,origin,w,h));assert not err,err
        except Exception as e:failures.append({"viewport":w,"error":str(e),"trace":traceback.format_exc()})
        finally:c.close()
    # Normal-motion acceptance: rest at the opening, then inspect the real
    # sticky layer order and reverse navigation during native scrolling.
    for w,h in [(1440,900),(390,844),(320,568)]:
        c=context(browser,origin,w,h,"no-preference");p=c.new_page()
        try:
            ready(p,origin);p.wait_for_function("document.documentElement.classList.contains('stack-ready')")
            p.evaluate("""async()=>{await Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading='eager';return i.decode()}))}""")
            p.wait_for_timeout(200)
            assert p.locator(".stack-chapter").count()==5
            assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='y mandatory'")
            p.evaluate("scrollTo(0,0)");p.wait_for_timeout(300)
            assert p.evaluate("""()=>{const h=document.querySelector('body>header').getBoundingClientRect().height,a=document.querySelector('.card-hero').getBoundingClientRect(),b=document.querySelectorAll('.stack-chapter')[1].getBoundingClientRect();return a.height>=innerHeight-h-4&&b.top>=innerHeight-4}"""),"Opening must occupy the full available viewport"
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"stack-opening-{w}.png"),animations="disabled")
            # Temporarily suspend native snap to inspect a genuine intermediate
            # scroll position; restore it before the real gesture checks.
            p.evaluate("""()=>{const r=document.documentElement,c=document.querySelectorAll('.stack-chapter')[1],h=document.querySelector('body>header').getBoundingClientRect().height;r.style.setProperty('scroll-snap-type','none','important');scrollTo({top:c.getBoundingClientRect().top+scrollY-h-(innerHeight-h)*.48,behavior:'instant'})}""")
            p.wait_for_timeout(150)
            overlap=p.evaluate("""()=>{const cs=[...document.querySelectorAll('.stack-chapter')],h=document.querySelector('body>header').getBoundingClientRect().height,a=cs[0].firstElementChild.getBoundingClientRect(),b=cs[1].firstElementChild.getBoundingClientRect();const top=document.elementFromPoint(innerWidth*.65,Math.min(innerHeight-10,b.top+20));return {priorTop:a.top,nextTop:b.top,priorBottom:a.bottom,header:h,covered:cs[1].contains(top),tall:cs[0].hasAttribute('data-tall')}}""")
            if w>=390:
                assert not overlap["tall"],overlap
            if not overlap["tall"]:
                assert abs(overlap["priorTop"]-overlap["header"])<=4 and overlap["nextTop"]<overlap["priorBottom"]-10 and overlap["covered"],overlap
                if A.engine=="chromium":p.screenshot(path=str(OUT/f"stack-transition-{w}.png"),animations="disabled")
            p.evaluate("""()=>{document.documentElement.style.removeProperty('scroll-snap-type');scrollTo({top:0,behavior:'instant'})}""");p.wait_for_timeout(400)
            if A.engine=="chromium" and w==390:
                cdp=c.new_cdp_session(p);swipe(cdp,p,w*.85,h*.76,w*.85,h*.24)
                p.wait_for_timeout(450)
                forward=p.evaluate("scrollY");assert forward>100,forward
                swipe(cdp,p,w*.85,h*.24,w*.85,h*.76);p.wait_for_timeout(450)
                assert p.evaluate("scrollY")<forward-50
                cdp.detach()
            results.append({"stack_viewport":w,"status":"PASS","overlap":overlap})
        except Exception as e:failures.append({"stack_viewport":w,"error":str(e),"trace":traceback.format_exc()})
        finally:c.close()
    # Preserve original page structure. Validate all active sitemap routes at
    # narrow and desktop widths; record every action's geometry and semantics.
    routes=[urlsplit(el.text).path for el in ET.parse(ROOT/"sitemap.xml").iter() if el.tag.endswith("}loc") and el.text]
    for w,h in [(320,568),(1440,900)]:
        c=context(browser,origin,w,h)
        for route in routes:
            if route in ("/",""):continue
            p=c.new_page();err=[];p.on("pageerror",lambda e:err.append(str(e)))
            try:
                if route=="/privacy":
                    p.goto(origin+route,wait_until="load");continue
                ready(p,origin,route)
                actions=p.locator("a.bambu-arch-action")
                check_actions(actions,"Contextual CTA geometry")
                assert not err,err
                results.append({"route":route,"width":w,"contextual_actions":actions.count(),"status":"PASS"})
            except Exception as e:failures.append({"route":route,"width":w,"error":str(e)})
            finally:p.close()
        c.close()
    browser.close()
report={"engine":A.engine,"head":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"changed":changed,"results":results,"failures":failures,"physical_iphone":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2));print(json.dumps(report),flush=True)
assert not failures,failures
