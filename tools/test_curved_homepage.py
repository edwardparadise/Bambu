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
allowed={"homepage-reference-match-20261208.css","index.html","curved-homepage-20261208.css","curved-homepage-20261208.js","docs/CURVED-HOMEPAGE.md","docs/development-register.md","tools/test_curved_homepage.py","tools/curved-homepage-recipient.pem",".github/workflows/curved-homepage-review.yml"}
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
    assert p.locator("#bambu-hero-swish").count()==1,"Bespoke curve definition missing"
    assert p.locator(".flow-hero-art").evaluate("e=>getComputedStyle(e).clipPath.includes('bambu-hero-swish')"),"Bespoke image mask missing"
    assert p.locator(".flow-swish-edge").count()==1
    hero_metrics=p.locator(".flow-hero-layout").evaluate("""e=>{const a=e.querySelector('.flow-hero-art').getBoundingClientRect(),b=e.getBoundingClientRect(),t=e.querySelector('#home-title');return {image_ratio:a.width/b.width,height:b.height,title_overflow:t.scrollWidth-t.clientWidth}}""")
    assert .54<=hero_metrics["image_ratio"]<=.58,hero_metrics
    assert hero_metrics["title_overflow"]<=2,hero_metrics
    assert p.locator("#home-title .flow-title-line").count()==3
    if w<=700:
        assert hero_metrics["height"]<=365,f"Mobile opening unnecessarily tall: {hero_metrics}"
        assert p.locator("#home-title .flow-title-line").evaluate_all("a=>a.every(e=>{const r=document.createRange();r.selectNodeContents(e);const lines=[...r.getClientRects()].filter(b=>b.width>1&&b.height>1);return new Set(lines.map(b=>Math.round(b.top))).size<=1})"),"Intended three-line headline wrapped"
    assert [x.strip().title() for x in p.locator(".reference-audience-links a").all_inner_texts()]==["Occupiers","Landlords","Operators","Agents"]
    assert p.locator(".reference-audience-links a").evaluate_all("a=>a.map(e=>e.getAttribute('href'))")==["/tenants","/landlords","/operators","/agents"]
    assert p.locator(".reference-extra").count()==0,"Duplicated site content in footer"
    assert p.locator(".flow-aud-tabs a").evaluate_all("a=>a.every(e=>e.getBoundingClientRect().height>=44&&e.scrollWidth<=e.clientWidth+2)")
    assert p.locator(".premium-featured-work").count()==1
    assert p.locator(".premium-featured-work").get_attribute("href")=="/case-studies#case-havas"
    assert p.locator(".premium-featured-photo img").evaluate("i=>i.complete&&i.naturalWidth>0")
    assert p.locator(".premium-featured-caption").is_visible()
    assert p.locator(".flow-hero-lead").inner_text()=="We’re workplace designers and creative builders."
    assert p.locator("footer .bambu-footer-curated a[href='services']").count()==1
    for url in ("/services","/workplace-design","/commercial-fit-out","/landlord-refurbishment","/furniture-ff-e","/case-studies"):
        assert p.request.get(origin+url).ok, f"Existing destination unavailable: {url}"
    assert p.locator("#audiences-heading").text_content()=="Design and build expertise for ambitious spaces."
    assert p.locator("#home-process-heading").inner_text()=="A cradle-to-grave journey."
    assert p.locator(".flow-stage-tabs a").count()==5
    assert p.locator(".reference-stage-icon").count()==5
    assert p.locator(".reference-stage-reading").is_hidden()
    assert p.locator(".flow-stage-symbol").count()==5
    assert p.locator(".flow-stage-tabs a").evaluate_all("a=>a.every(e=>e.getBoundingClientRect().height>=44&&e.scrollWidth<=e.clientWidth+2)"),"Stage labels overflow"
    assert p.locator(".flow-hero-art img").evaluate_all("a=>a.every(e=>e.complete&&e.naturalWidth>0)")
    assert p.locator("footer .flow-workbook").count()==1
    footer_gap=p.locator("footer.flow-footer").evaluate("""f=>{const b=f.querySelector('.footer-bottom');return Math.round(f.getBoundingClientRect().bottom-b.getBoundingClientRect().bottom)}""")
    assert 0<=footer_gap<=35,f"Footer extends beyond legal row: {footer_gap}px"
    assert p.locator(".flow-action:visible").evaluate_all("a=>a.every(e=>e.scrollWidth<=e.clientWidth+3&&e.getBoundingClientRect().height>=43)"),"action overflow/height"
    # No separate reveal/study strip. Both controls must be inside the photo's
    # layout rectangle, accessible at narrow widths and clear of the CTA.
    assert p.locator(".flow-hero-layout > #design-reveal").count()==1
    assert p.locator(".flow-hero-layout > [data-study-open]").count()==1
    geometry=p.locator(".flow-hero").evaluate("""e=>{
      const a=e.querySelector('.flow-hero-art').getBoundingClientRect(),
      b=e.querySelector('#design-reveal').getBoundingClientRect(),
      s=e.querySelector('[data-study-open]').getBoundingClientRect(),
      l=e.querySelector('.flow-hero-layout').getBoundingClientRect(),
      c=e.querySelector('.flow-primary').getBoundingClientRect(),
      h=e.querySelector('[data-bambu-hero-hit]').getBoundingClientRect();
      const inside=(r,p)=>r.left>=p.left-1&&r.right<=p.right+1&&r.top>=p.top-1&&r.bottom<=p.bottom+1;
      const overlap=(x,y)=>x.left<y.right&&x.right>y.left&&x.top<y.bottom&&x.bottom>y.top;
      return {overlay:inside(b,a)&&inside(s,a),heroGap:e.getBoundingClientRect().bottom-l.bottom,
        sliderWidth:h.width,sliderHeight:h.height,overlap:overlap(c,b)||overlap(c,s)||overlap(s,b),
        position:getComputedStyle(e.querySelector('#design-reveal')).position};
    }""")
    assert geometry["overlay"] and geometry["position"]=="absolute" and not geometry["overlap"],geometry
    assert geometry["heroGap"]<=2,geometry
    assert geometry["sliderWidth"]>=48 and geometry["sliderHeight"]>=43,geometry
    assert p.locator(".flow-why-layout > .flow-experience-link").is_visible()
    assert p.locator(".flow-why-layout").evaluate("""e=>{const s=e.querySelector('.flow-why-credential').getBoundingClientRect(),a=e.querySelector('.flow-experience-link').getBoundingClientRect();return Math.abs((s.top+s.bottom)/2-(a.top+a.bottom)/2)<=6&&a.left>=s.right-1&&a.right<=e.getBoundingClientRect().right+1}"""),"Experience must align beside credential"
    assert p.locator(".reference-process .flow-section-lead").is_visible()
    assert p.locator("footer .bambu-footer-invite__description").is_visible()
    assert p.locator("footer .bambu-footer-invite__description").inner_text()=="Start a conversation about your next project."
    assert p.locator("footer .bambu-footer-invite__cta .flow-detail-marker:visible").count()==0
    assert p.locator("html").get_attribute("data-flow-buttons")=="selected"
    assert p.locator(".flow-why-layout > .flow-experience-link").evaluate("""e=>{const a=getComputedStyle(e),b=getComputedStyle(e.querySelector('.flow-arrow'));return a.backgroundColor==='rgb(52, 70, 74)'&&parseFloat(a.borderTopRightRadius)>0&&b.backgroundColor==='rgba(0, 0, 0, 0)'&&parseFloat(b.borderLeftWidth)>0}"""),"Selected integrated material button missing"
    # Real touch taps or mouse clicks at the overlay ends, followed by
    # keyboard and study-modal interaction. No synthetic style-only pass.
    hit=p.locator("[data-bambu-hero-hit]")
    hit.scroll_into_view_if_needed()
    size=hit.bounding_box()
    if w<=700:
        hit.tap(position={"x":3,"y":size["height"]/2})
    else:
        hit.click(position={"x":3,"y":size["height"]/2})
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="sketch"
    if w<=700:
        hit.tap(position={"x":size["width"]-3,"y":size["height"]/2})
    else:
        hit.click(position={"x":size["width"]-3,"y":size["height"]/2})
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="cgi"
    # Original comparison remains fully selectable and study launcher uses same stage.
    slider=p.locator("[data-bambu-hero-range]");slider.focus();p.keyboard.press("Home")
    assert slider.input_value()=="0"
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="sketch"
    slider.evaluate("e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="cad"
    p.locator("[data-study-open]").click();assert p.locator("#design-study-modal[open]").count()==1
    assert p.locator("#design-study-modal").get_attribute("data-stage")=="cad"
    p.locator("[data-study-close]").click();assert p.locator("#design-study-modal[open]").count()==0
    p.wait_for_function("document.activeElement===document.querySelector(\"[data-study-open]\")")
    slider.press("End");assert slider.input_value()=="100"
    # Direct audience route, then return. All five stage descriptions remain.
    p.locator(".reference-audience-links a").nth(1).click()
    p.wait_for_url("**/landlords");p.go_back();ready(p,origin)
    descriptions=["Discovery · Understanding · Strategy","Measurement · Planning · Commercial clarity","Creativity · Materials · Visualisation","Construction · Coordination · Delivery","Support · Maintenance · Evolution"]
    for i,description in enumerate(descriptions):
        link=p.locator(".reference-stage-links a").nth(i)
        link.click()
        assert link.get_attribute("aria-expanded")=="true"
        assert description in p.locator(".flow-stage-panel:visible .kicker").text_content()
        assert p.locator(".flow-stage-panel:visible .flow-stage-symbol").count()==1
    assert p.locator(".flow-stage-panel:visible h3").inner_text()=="Have someone to call after move-in."
    p.locator(".reference-stage-links a").last.click()
    assert p.locator(".reference-stage-reading").is_hidden()
    # A single visible real project is reachable directly, with the other
    # original project stories remaining at their dedicated case-study route.
    p.locator(".premium-featured-work").click()
    p.wait_for_url("**/case-studies#case-havas")
    assert p.locator("#case-havas").count()==1
    assert p.locator("#case-saga").count()==1 and p.locator("#case-msci").count()==1
    p.go_back();ready(p,origin)
    sizes=p.evaluate("""()=>{const out={};for(const [key,selector] of Object.entries({header:'body>header',hero:'.flow-hero',why:'.flow-why',audience:'.reference-audience',process:'.reference-process',contact:'footer>.bambu-footer-invite'})){const r=document.querySelector(selector).getBoundingClientRect();out[key]=Math.round(r.height)}const order=[...document.querySelectorAll('main.flow-home>section')].map(e=>e.className);return {...out,primaryHeight:Math.round(document.querySelector('footer>.bambu-footer-invite').getBoundingClientRect().bottom+scrollY),order}}""")
    assert sizes["order"][:4]==["flow-hero flow-dark","flow-why flow-light","flow-audience flow-dark reference-audience","flow-process flow-light reference-process"],sizes
    if w<=700:
        # Comfortable reading and a single project photograph take priority
        # over fitting the entire homepage into one screenshot.
        assert sizes["hero"]<=340 and sizes["why"]<=235 and sizes["audience"]<=200 and sizes["process"]<=205,sizes
        assert sizes["primaryHeight"]<=1150,sizes
    # Contact destination, menu availability, no actual message.
    assert p.locator(".flow-hero-copy a.flow-primary").get_attribute("href")=="/contact"
    assert p.locator(".flow-hero-copy a[href=\"/services\"]").count()==0,"Duplicate hero Services button remains"
    assert p.locator(".flow-why-layout > .flow-experience-link").get_attribute("href")=="/case-studies"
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
    return {"width":w,"height":h,"scrollHeight":p.evaluate("document.documentElement.scrollHeight"),"footer_gap":footer_gap,"hero_height":hero_metrics["height"],"slider_width":geometry["sliderWidth"],"hero_gap":geometry["heroGap"],"reference_sections":sizes,"status":"PASS"}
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
        for variant in ("selected","curve","dimension","junction","grid","material","marker"):
            try:
                ready(p,origin,"/?buttons="+variant)
                assert p.locator("html").get_attribute("data-flow-buttons")==variant
                assert p.locator(".flow-hero-copy .flow-primary").evaluate("e=>e.getBoundingClientRect().height>=44&&e.scrollWidth<=e.clientWidth+2"),"Hero button overflow or height"
                assert p.locator(".flow-why-layout > .flow-experience-link").evaluate("e=>e.getBoundingClientRect().height>=44&&e.scrollWidth<=e.clientWidth+3"),"Experience button overflow in "+variant
                # Genuine homepage viewport, with the button variant applied.
                p.screenshot(path=str(OUT/f"button-{variant}.png"),animations="disabled")
                p.locator(".flow-hero-copy .flow-primary").screenshot(path=str(OUT/f"button-detail-{variant}.png"),animations="disabled")
            except Exception as e:fails.append({"button":variant,"error":str(e)})
        c.close()
        paths=[OUT/f"button-{v}.png" for v in ("selected","curve","dimension","junction","grid","material","marker")]
        if all(x.is_file() for x in paths):
            pics=[Image.open(x).convert("RGB") for x in paths]
            gap=15;top=42;canvas=Image.new("RGB",(sum(i.width for i in pics)+gap*(len(pics)+1),max(i.height for i in pics)+top+gap),"#E6E3DC")
            draw=ImageDraw.Draw(canvas);font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",16);x=gap
            for label,img in zip(("Selected / Homepage","A / Concept to reality","B / Dimension","C / Junction","D / Grid","E / Material detail","F / Section marker"),pics):
                draw.text((x,13),label,fill="#202123",font=font);canvas.paste(img,(x,top));x+=img.width+gap
            canvas.save(OUT/"button-options.png")
    browser.close()
report={"engine":A.engine,"head":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"changed":changed,"results":results,"failures":fails,"physical_iphone":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2))
print(json.dumps(report),flush=True)
assert not fails,fails
