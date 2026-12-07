#!/usr/bin/env python3
"""Actual-source Services-only reset review. No production calls or real enquiry."""
import argparse, contextlib, json, subprocess, threading, traceback
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont

P=argparse.ArgumentParser()
P.add_argument("--original",type=Path,required=True)
P.add_argument("--output",type=Path,required=True)
P.add_argument("--engine",choices=["chromium","webkit"],required=True)
A=P.parse_args();ROOT=Path(__file__).resolve().parents[1];OUT=A.output.resolve();OUT.mkdir(parents=True,exist_ok=True)
BASE="01a1bd62b5bca54cf66d1319de37920475f78fd2"
ORIGINAL="c3da6abf3dbef642cdfa9553bc38f51589ff85b6"
ROUTES=["workplace-design","commercial-fit-out","landlord-refurbishment","furniture-ff-e"]
SUPPORT=["construction-management","office-refurbishment","av-technology","maintenance-aftercare"]
failures=[];results=[]
class Clean(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_GET(self):
        p=urlsplit(self.path);file=Path(self.directory)/unquote(p.path).lstrip("/")
        if not file.exists() and not file.suffix and file.with_suffix(".html").is_file():
            self.path=p.path+".html"+(("?"+p.query) if p.query else "")
        return super().do_GET()
@contextlib.contextmanager
def serve(path):
    srv=ThreadingHTTPServer(("127.0.0.1",0),partial(Clean,directory=str(path)))
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    try:yield "http://127.0.0.1:"+str(srv.server_port)
    finally:srv.shutdown();srv.server_close()
def source_guard():
    assert subprocess.check_output(["git","rev-parse","HEAD"],cwd=A.original,text=True).strip()==ORIGINAL
    changed=subprocess.check_output(["git","diff","--name-only",BASE,"HEAD"],cwd=ROOT,text=True).splitlines()
    allowed={"services.html","services-reset-20261207.css","tools/audit_site.py","tools/test_services_reset.py","tools/services-review-recipient.pem",".github/workflows/services-reset-review.yml","docs/SERVICES-RESET.md","docs/development-register.md","docs/HANDOVER.md"}
    assert set(changed)<=allowed,changed
    raw=(ROOT/"services.html").read_text()
    assert "service-showcase-12c" not in raw and "service-showcase-rail" not in raw
    assert raw.count('class="sr-route"')==4
    assert "From the first brief" in raw and "pencil-heroes/services.webp" in raw
    assert "https://bambuinteriors.co.uk/services" in raw
    print("Source scope verified:",changed,flush=True)
def context(browser,origin,w,h,record=False):
    opts=dict(viewport={"width":w,"height":h},is_mobile=w<701,has_touch=w<701,device_scale_factor=1,reduced_motion="reduce" if not record else "no-preference")
    if record:opts.update(record_video_dir=str(OUT/"video"),record_video_size={"width":w,"height":h})
    c=browser.new_context(**opts)
    c.route("**/*",lambda r:r.continue_() if r.request.method in ("GET","HEAD") and r.request.url.startswith((origin+"/","data:","blob:")) else r.abort())
    return c
def ready(p,origin,path="/services"):
    p.goto(origin+path,wait_until="load",timeout=25000);p.evaluate("document.fonts.ready")
    p.wait_for_timeout(350)
    reject=p.get_by_role("button",name="Reject optional",exact=True)
    if reject.count() and reject.first.is_visible():reject.first.click(timeout=4000)
    p.wait_for_timeout(220)
    p.evaluate("""async()=>{await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().height>0).map(i=>i.decode().catch(()=>{}))) }""")
    p.evaluate("window.scrollTo(0,0)");p.wait_for_timeout(250)
def capture(p,name):
    p.screenshot(path=str(OUT/(name+".png")),animations="disabled")
    p.screenshot(path=str(OUT/(name+"-full.png")),full_page=True,animations="disabled")
def check(p,w,stack=False):
    assert p.locator(".sr-route").count()==4
    assert p.locator(".sr-route").evaluate_all("a=>a.map(x=>x.getAttribute('href'))")==["/"+s for s in ROUTES]
    assert p.locator(".sr-support nav a").evaluate_all("a=>a.map(x=>x.getAttribute('href').replace(/^\\//,''))")==SUPPORT
    assert p.locator(".sr-sketch img").evaluate("i=>i.complete&&i.naturalWidth>0"),"Sketch missing"
    assert p.evaluate("document.fonts.check('16px \"BAMBU Manrope\"')"),"Manrope unavailable"
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),"Document overflow"
    assert "brief to handover." in p.locator("#services-title").text_content(), "Headline words joined"
    assert p.locator(".sr-view-all").is_visible()==(w<=700 and not stack), "Incorrect View all visibility"
    assert p.locator(".sr-view-swipe").is_visible()==(w<=700 and stack), "Incorrect return-link visibility"
    rail=p.locator(".sr-routes")
    data=rail.evaluate("""r=>{const b=r.getBoundingClientRect(),c=[...r.children].map(a=>{const t=a.getBoundingClientRect();return{left:t.left,right:t.right,top:t.top,bottom:t.bottom,width:t.width}});return {width:r.clientWidth,scrollWidth:r.scrollWidth,box:{left:b.left,right:b.right},cards:c,overflow:getComputedStyle(r).overflowX}}""")
    if w>1020 or stack:
        assert data["scrollWidth"]<=data["width"]+2,"Unexpected sideways scrolling"
        assert all(c["left"]>=data["box"]["left"]-2 and c["right"]<=data["box"]["right"]+2 for c in data["cards"]),data
        if w>1020:assert max(c["top"] for c in data["cards"])-min(c["top"] for c in data["cards"])<2
        if stack:assert all(data["cards"][i]["top"]>data["cards"][i-1]["top"] for i in range(1,4))
    elif w<=700:
        assert data["scrollWidth"]>data["width"]+100,"No native horizontal overflow"
        assert data["cards"][1]["left"]<data["box"]["right"]<data["cards"][1]["right"],"Missing next-card peek"
        assert p.locator(".sr-view-all").is_visible()
        assert p.locator(".sr-view-all").evaluate("a=>a.getBoundingClientRect().height>=44")
    assert p.locator(".sr-route").evaluate_all("a=>a.every(x=>x.scrollWidth<=x.clientWidth+2)"),"Card text overflow"
    return data
def swipe(cdp,p,x1,y1,x2,y2):
    cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x1,"y":y1}]})
    for n in range(1,17):
        t=n/16
        cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x1+(x2-x1)*t,"y":y1+(y2-y1)*t}]})
        p.wait_for_timeout(28)
    cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
    p.wait_for_timeout(850)
def verify_swipe(p,c,origin):
    rail=p.locator(".sr-routes")
    rail.scroll_into_view_if_needed();p.wait_for_timeout(300)
    cdp=c.new_cdp_session(p);b=rail.bounding_box();x1=b["x"]+b["width"]*.78;x2=b["x"]+b["width"]*.12
    y=max(125,min(730,b["y"]+b["height"]*.45))
    before=rail.evaluate("r=>r.scrollLeft")
    swipe(cdp,p,x1,y,x2,y);forward=rail.evaluate("r=>r.scrollLeft")
    assert forward>before+35,{"swipe_forward":forward,"before":before}
    assert urlsplit(p.url).path=="/services","Swipe opened a service"
    swipe(cdp,p,x2,y,x1,y);back=rail.evaluate("r=>r.scrollLeft")
    assert back<forward-30,{"swipe_back":back,"forward":forward}
    assert urlsplit(p.url).path=="/services"
    p.wait_for_timeout(450);rail.scroll_into_view_if_needed();b=rail.bounding_box()
    x=b["x"]+b["width"]*.45;y=max(210,min(700,b["y"]+b["height"]*.5))
    initial=p.evaluate("scrollY");swipe(cdp,p,x,y,x,y-145);down=p.evaluate("scrollY")
    assert down>initial+25,{"vertical_down":down,"before":initial}
    swipe(cdp,p,x,y-145,x,y);up=p.evaluate("scrollY")
    assert up<down-20,{"vertical_up":up,"down":down}
    cdp.detach()
    rail.evaluate("r=>r.scrollLeft=0");p.wait_for_timeout(450)
    p.locator(".sr-route").first.tap();p.wait_for_url("**/workplace-design",timeout=10000)
    p.wait_for_timeout(650);p.go_back();p.wait_for_load_state("load");p.wait_for_timeout(350)
    assert p.locator(".sr-route").count()==4
    return {"left_to_right":forward,"return":back,"vertical_down":down,"vertical_up":up,"open_and_back":True}
def pair(names,labels,out):
    images=[Image.open(OUT/(n+".png")).convert("RGB") for n in names]
    gap=18;heading=48;w=sum(x.width for x in images)+gap*(len(images)+1);h=max(x.height for x in images)+heading+gap*2
    canvas=Image.new("RGB",(w,h),"#E7E9E9");draw=ImageDraw.Draw(canvas)
    font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",16)
    x=gap
    for im,label in zip(images,labels):
        draw.text((x,16),label,fill="#191B1F",font=font)
        canvas.paste(im,(x,heading));x+=im.width+gap
    canvas.save(OUT/out)
source_guard()
with serve(A.original) as old,serve(ROOT) as new,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h in [(1440,900),(390,844),(320,568)]:
        try:
            co=context(browser,old,w,h);po=co.new_page();ready(po,old)
            if A.engine=="chromium" and w!=320:capture(po,f"original-{w}")
            co.close()
            c=context(browser,new,w,h);p=c.new_page();err=[];p.on("pageerror",lambda e:err.append(str(e)));ready(p,new)
            data=check(p,w)
            if A.engine=="chromium" and w!=320:capture(p,f"candidate-{w}")
            if w<701:
                p.locator(".sr-view-all").click();p.wait_for_load_state("load");check(p,w,True)
                ready(p,new,"/services?view=all")
                if A.engine=="chromium" and w==390:capture(p,"stack-390")
            assert not err,err
            c.close();results.append({"engine":A.engine,"width":w,"status":"PASS","rail":data})
        except Exception as e:failures.append({"width":w,"error":str(e),"trace":traceback.format_exc()})
    if A.engine=="chromium":
        c=context(browser,new,390,844,True);p=c.new_page();video=p.video;ready(p,new)
        try:results.append({"recorded_interaction":verify_swipe(p,c,new),"status":"PASS"})
        except Exception as e:failures.append({"interaction":str(e),"trace":traceback.format_exc()})
        c.close()
        if video:video.save_as(str(OUT/"services-mobile-demo.webm"))
        for names,labels,out in [
            (["original-1440","candidate-1440"],["Original / 1440 × 900","Services reset / 1440 × 900"],"desktop-comparison.png"),
            (["original-390","candidate-390"],["Original / 390 × 844","Services reset / 390 × 844"],"mobile-comparison.png"),
            (["candidate-390","stack-390"],["Native swipe / 390 × 844","View all / 390 × 844"],"mobile-swipe-vs-stack.png")]:
            if all((OUT/(n+".png")).is_file() for n in names):pair(names,labels,out)
    browser.close()
report={"engine":A.engine,"candidate":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"original":ORIGINAL,"rollback":BASE,"results":results,"failures":failures,"physical_iphone":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2))
print(json.dumps(report),flush=True)
assert not failures,failures
