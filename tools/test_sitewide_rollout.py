#!/usr/bin/env python3
"""Rev11 inner-page rollout: actual-source route inventory, comparative browser
checks, and homepage pixel checks. No production requests or real enquiries.
Screenshots are runner-local, never captured for unindexed archives."""
from __future__ import annotations
import argparse, contextlib, hashlib, json, re, subprocess, threading, traceback
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
from io import BytesIO

P = argparse.ArgumentParser()
P.add_argument("--baseline", type=Path, required=True)
P.add_argument("--engine", choices=["chromium","webkit"], required=True)
P.add_argument("--width", type=int, required=True)
P.add_argument("--height", type=int, required=True)
P.add_argument("--output", type=Path, required=True)
A = P.parse_args()
ROOT = Path(__file__).resolve().parents[1]
BASE = A.baseline.resolve()
OUT = A.output.resolve()
OUT.mkdir(parents=True, exist_ok=True)
CAP = OUT / "captures"
CAP.mkdir(exist_ok=True)
BASE_SHA = "469235cec54eff1d7dce736ff9dd847da51cccd2"
MOBILE = A.width <= 950

class CleanRoutes(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        parsed=urlsplit(self.path)
        rel=unquote(parsed.path).lstrip("/")
        target=Path(self.directory)/rel
        if not target.exists() and not target.suffix and target.with_suffix(".html").is_file():
            self.path=parsed.path+".html"+(("?"+parsed.query) if parsed.query else "")
        return super().do_GET()
    def do_HEAD(self):
        parsed=urlsplit(self.path)
        target=Path(self.directory)/unquote(parsed.path).lstrip("/")
        if not target.exists() and not target.suffix and target.with_suffix(".html").is_file():
            self.path=parsed.path+".html"+(("?"+parsed.query) if parsed.query else "")
        return super().do_HEAD()

@contextlib.contextmanager
def serve(directory):
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(CleanRoutes,directory=str(directory)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try: yield "http://127.0.0.1:"+str(server.server_port)
    finally: server.shutdown(); server.server_close()

def inventory(root):
    sitemap={urlsplit(el.text).path.rstrip("/") or "/" for el in ET.parse(root/"sitemap.xml").iter() if el.tag.endswith("}loc") and el.text}
    items=[]
    for p in sorted(root.rglob("*.html")):
        if ".git" in p.parts: continue
        rel=p.relative_to(root).as_posix()
        raw=p.read_text(encoding="utf-8")
        route="/" if rel=="index.html" else "/"+rel[:-5]
        kind="redirect" if re.search(r'http-equiv=["\']refresh',raw,re.I) else "archive" if re.search(r'<meta[^>]*name=["\']robots["\'][^>]*content=["\'][^"\']*noindex',raw,re.I) else "public"
        items.append({"file":rel,"route":route,"kind":kind,"sitemap":route in sitemap})
    absent=sitemap-{x["route"] for x in items}
    assert not absent, f"Sitemap routes missing: {absent}"
    return items,sitemap

def source_guard():
    actual=subprocess.check_output(["git","rev-parse","HEAD"],cwd=BASE,text=True).strip()
    assert actual==BASE_SHA,actual
    # All prior HTML, images, downloads, SEO files and editorial sources must
    # remain byte-for-byte unchanged. Only additive shared CSS/JS are allowed.
    old=subprocess.check_output(["git","ls-files","-z"],cwd=BASE).decode().split("\0")
    allowed={"bambu-rev10.css","site.js","docs/development-register.md","docs/HANDOVER.md"}
    changed=[]
    for name in filter(None,old):
        src,dst=BASE/name,ROOT/name
        if not dst.is_file(): changed.append(name);continue
        if src.read_bytes()!=dst.read_bytes() and name not in allowed: changed.append(name)
    assert not changed,f"Protected source files changed: {changed}"
    for name in ("bambu-rev10.css","site.js"):
        assert (ROOT/name).read_bytes().startswith((BASE/name).read_bytes()),f"Prior shared source rewritten: {name}"
    assert (ROOT/"index.html").read_bytes()==(BASE/"index.html").read_bytes()
    return {"baseline":actual,"protected_file_count":len(list(filter(None,old))),"homepage_html_identical":True}

# Record all failures rather than let the first stale legacy assertion hide
# issues on other pages. Check candidate and the unchanged baseline separately.
def context(browser,origin):
    c=browser.new_context(viewport={"width":A.width,"height":A.height},
        is_mobile=MOBILE,has_touch=MOBILE,device_scale_factor=1,
        reduced_motion="reduce",accept_downloads=True)
    c.add_init_script("""window.__bambuQA={shifts:[]};try{
      new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__bambuQA.shifts.push(e.value)})
      .observe({type:'layout-shift',buffered:true})}catch(e){}""")
    # Only local GET/HEAD and already referenced remote images. Never send
    # form data, telemetry, mail or production API requests.
    def route(r):
        q=r.request
        if q.method not in ("GET","HEAD"):r.abort();return
        if q.url.startswith(origin+"/") or q.url.startswith(("data:","blob:")):r.continue_();return
        if q.resource_type=="image" and q.url.startswith("https://"):r.continue_();return
        r.abort()
    c.route("**/*",route)
    return c

def ready(page,origin,route):
    res=page.goto(origin+route,wait_until="domcontentloaded",timeout=20000)
    page.wait_for_load_state("load",timeout=20000)
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(420)
    consent=page.get_by_role("button",name="Reject optional",exact=True)
    if consent.count() and consent.first.is_visible():
        consent.first.click(timeout=3000)
        page.wait_for_timeout(100)
    return res

def visible_images(page):
    # Exercise normal lazy-loading with scrolling, then decode all declared
    # images (including images in offscreen carousels) after capture.
    return page.evaluate("""async()=>{const all=[...document.images].filter(i=>i.getAttribute('src'));
      const out=await Promise.all(all.map(async i=>{try{
        i.loading='eager';await Promise.race([i.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('decode timeout')),7000))]);
        return i.naturalWidth&&i.naturalHeight?null:i.getAttribute('src');
      }catch(e){return i.getAttribute('src')}}));return [...new Set(out.filter(Boolean))]}""")

def read_metrics(page):
    return page.evaluate("""()=>({
       width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
       cls:(window.__bambuQA?.shifts||[]).reduce((a,b)=>a+b,0),
       main:!!document.querySelector('main'),heading:!!document.querySelector('main h1'),
       reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
       missingImages:[...document.images].filter(i=>!i.hasAttribute('alt')).length,
       header:!!document.querySelector('body>header'),footer:!!document.querySelector('body>footer'),
       robots:document.querySelector('meta[name="robots"]')?.content||'',
       innerSystem:!!getComputedStyle(document.documentElement).getPropertyValue('--inner-paper').trim(),
       logo:document.querySelector('header img.unified-wordmark')?.getAttribute('src')||'',
       arrowCount:document.querySelectorAll('[data-bambu-ui-arrow]').length,
       rawArrows:[...document.querySelectorAll('a,button,summary')].flatMap(el=>[...el.childNodes].filter(n=>n.nodeType===3&&/^[↗→←↓↑][\\uFE0E\\uFE0F]?$/.test(n.textContent.trim())).map(n=>({text:n.textContent.trim(),label:el.getAttribute('aria-label')||'',class:el.className?.toString()}))).filter(x=>x.label),
       overflowingActions:[...document.querySelectorAll('main :is(a.cta,button.cta,.bambu-wayfinding__link,.journal-read-link,.journal-supplier-link,.private-brief-actions button,.enquiry-copy)')].filter(el=>{
         const r=el.getBoundingClientRect(),s=getComputedStyle(el);
         if(!r.width||!r.height||s.visibility==='hidden'||s.display==='none'||el.closest('[hidden]'))return false;
         return el.scrollWidth>el.clientWidth+2||(!el.closest('.bambu-cs-rail,.bambu-cs-photo-track')&&(r.left < -2||r.right>innerWidth+2));
       }).map(el=>el.className?.toString()),
       tinyActions:[...document.querySelectorAll('main :is(a.cta,button.cta,.private-brief-actions button,.enquiry-copy)')].filter(el=>{
         const r=el.getBoundingClientRect(),s=getComputedStyle(el);
         return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&!el.closest('[hidden]')&&r.height<43;
       }).map(el=>el.className?.toString()),
       floatingBack:[...document.querySelectorAll('body>a.page-position')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'})
    })""")

def verify_menu(page):
    if MOBILE:
        menu=page.locator("header details.mobile-nav")
        assert menu.count()==1,"Missing mobile navigation"
        summary=menu.locator(":scope > summary")
        summary.click(timeout=3500)
        assert menu.evaluate("el=>el.open"),"Mobile menu failed to open"
        assert menu.locator("nav").is_visible(),"Open menu not visible"
        first=menu.locator("nav a:visible, nav summary:visible").first
        assert first.count(),"Empty menu"
        first.focus()
        assert first.evaluate("el=>el===document.activeElement"),"Menu cannot be keyboard focused"
        summary.click(timeout=3500)
        assert not menu.evaluate("el=>el.open"),"Mobile menu failed to close"
    else:
        group=page.locator("header .desktop-nav .nav-group-toggle").first
        assert group.count(),"Missing desktop menu"
        group.focus()
        page.keyboard.press("Enter")
        assert group.get_attribute("aria-expanded")=="true","Desktop menu did not open"
        page.keyboard.press("Escape")
        assert group.get_attribute("aria-expanded")=="false","Desktop menu did not close on Escape"

def verify_special(page,origin,item):
    route=item["route"]
    if route=="/contact":
        # Deliberately use fictional data and never submit a form.
        # Existing site.js intentionally reveals the copy-only form on load.
        # Its online submission remains paused. Do not mistake visibility for
        # a transmission path, and do not hide approved copy functionality.
        form=page.locator("#project-enquiry")
        assert form.is_visible(),"Copy-only enquiry form missing"
        assert page.locator("[data-direct-enquiry]").count()==0,"Unexpected live recipient"
        assert form.locator("button[type=submit],input[type=submit]").count()==0,"Unexpected submit control"
        form.locator("[name=name]").fill("Fictional QA Visitor")
        form.locator("[name=email]").fill("qa@example.invalid")
        form.locator("#copy-enquiry").click()
        page.wait_for_function("document.querySelector('#enquiry-help').textContent.includes('copied') || !document.querySelector('#enquiry-copy-fallback').hidden",timeout=5000)
        role=page.locator('[name="private-role"][value="occupier"]')
        role.check()
        page.locator("[data-brief-next]").click()
        options=page.locator("[data-brief-options] input[type=radio]")
        if options.count():options.first.check()
        page.locator("[data-brief-review]").click()
        wording=page.locator("[data-brief-wording]")
        assert wording.is_visible() and wording.input_value().strip(),"Private brief not generated"
        wording.fill("Fictional QA brief. No real enquiry.")
        assert wording.input_value()=="Fictional QA brief. No real enquiry."
        assert page.locator("[data-brief-copy]").is_visible(),"Copy-only route missing"
        assert page.locator('#project-enquiry button[type="submit"]').count()==0,"Unexpected submit"
    elif route=="/case-studies":
        card=page.locator("article.bambu-cs-card").first
        assert page.locator("article.bambu-cs-card").count()==3
        expand=card.locator(".rev10-case-expand")
        expand.click(timeout=5000)
        d=page.locator(".rev10-photo-dialog[open]")
        assert d.count()==1,"Gallery did not open"
        d.locator("[data-next]").click()
        assert d.locator("img").evaluate("i=>i.getAttribute('src')") is not None
        d.locator("[data-close]").click()
        assert d.count()==0
    elif route in ("/fitout-readiness","/landlord-readiness"):
        c=page.get_by_role("checkbox").first
        c.check()
        assert page.locator("[data-count]").inner_text()=="1"
        page.locator("[data-reset]").click()
        assert page.locator("[data-count]").inner_text()=="0"
    elif route=="/space-brief":
        area=page.locator('[name="area"]').first
        area.fill("2500")
        with page.expect_download(timeout=5000) as captured:
            page.locator("[data-download]").click()
        assert "2500" in captured.value.path().read_text(),"Tool download content"
    elif route=="/":
        link=page.locator("footer .footer-workbook")
        assert link.count()==1,"Workbook not in footer"
        href=link.get_attribute("href")
        res=page.request.get(origin+href)
        assert res.ok and res.body().startswith(b"%PDF"),"Workbook PDF missing"
        # Opening slide control remains unchanged from frozen reference.
        assert page.locator("#design-reveal").count()==1

def record(browser,origin,items,label):
    c=context(browser,origin)
    result=[]
    for item in items:
        page=c.new_page()
        errors=[];fail=[];warnings=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        rec={**item,"variant":label}
        try:
            response=ready(page,origin,item["route"] if item["kind"]=="public" else "/"+item["file"])
            if not response or response.status>=400:fail.append("HTTP load failed")
            m=read_metrics(page);rec["metrics"]=m
            if item["kind"]=="redirect":
                # Legacy aliases must resolve to an existing page, without
                # changing their original meta-refresh or link markup.
                page.wait_for_timeout(700)
                if urlsplit(page.url).path=="/"+item["file"]:fail.append("Redirect destination not observed")
            elif item["kind"]=="archive":
                if not re.search("noindex",m["robots"],re.I):fail.append("Archive lost noindex")
                if m["innerSystem"]:fail.append("Archive unexpectedly restyled")
            else:
                if not(m["main"] and m["heading"] and m["header"] and m["footer"]):fail.append("Missing landmark")
                if m["scrollWidth"]>m["width"]+2:fail.append("Horizontal page overflow")
                if m["missingImages"]:fail.append("Missing image alt attribute")
                if not m["reduced"]:fail.append("Reduced motion not active")
                if m["overflowingActions"]:fail.append("CTA label/control overflow")
                if m["tinyActions"]:fail.append("CTA height under 44px")
                if label=="candidate" and item["route"]!="/" and not m["innerSystem"]:fail.append("Inner system not applied")
                if label=="candidate" and item["route"]!="/" and m["rawArrows"]:fail.append("Unconverted named arrow control")
                if label=="candidate" and item["route"]!="/":
                    page.evaluate("window.scrollTo(0,Math.min(500,document.documentElement.scrollHeight-innerHeight))")
                    page.wait_for_timeout(100)
                    if read_metrics(page)["floatingBack"]:fail.append("Floating control covers reading area")
                    page.evaluate("window.scrollTo(0,0)")
                # Trigger vertical lazy-loading before taking an unmodified
                # actual-source browser capture. Do not capture unindexed pages.
                page.evaluate("""async()=>{let end=document.documentElement.scrollHeight;
                  for(let y=0;y<end;y+=Math.max(500,innerHeight*.85)){scrollTo(0,y);await new Promise(r=>setTimeout(r,35))}
                  scrollTo(0,0)}""")
                page.wait_for_timeout(130)
                if label=="candidate" and A.width in (390,1440):
                    page.screenshot(path=str(CAP/(item["file"].replace("/","-")+".png")),full_page=True,animations="disabled",timeout=20000)
                broken=visible_images(page)
                if broken:fail.append("Image decode failed: "+json.dumps(broken))
                try:verify_menu(page)
                except Exception as e:fail.append("Navigation/focus: "+str(e))
                try:verify_special(page,origin,item)
                except Exception as e:fail.append("Interaction/download: "+str(e))
                if errors:fail.append("JavaScript errors: "+json.dumps(errors))
        except Exception as e:
            fail.append(type(e).__name__+": "+str(e))
        finally:
            rec["failures"]=fail;rec["warnings"]=warnings
            result.append(rec);page.close()
            print(json.dumps({"variant":label,"file":item["file"],"status":"PASS" if not fail else "FAIL","checks":len(fail)}),flush=True)
    c.close()
    return result

def home_captures(browser,origin):
    c=context(browser,origin);p=c.new_page();ready(p,origin,"/")
    # Same actual-source viewports and identical scroll destinations.
    sels=[".relaunch-hero","#bambu-approach",".why-drawing","[aria-labelledby=home-experience-title]","#home-process-entry","footer.cinematic-home-footer"]
    images=[]
    for i,sel in enumerate(sels):
        if i==0:p.evaluate("window.scrollTo(0,0)")
        else:p.locator(sel).evaluate("el=>scrollTo(0,Math.round(el.getBoundingClientRect().top+scrollY))")
        p.wait_for_timeout(650)
        images.append(p.screenshot(animations="disabled",timeout=15000))
    c.close();return images

def home_diff(a,b):
    out=[]
    for idx,(x,y) in enumerate(zip(a,b)):
        im1=Image.open(BytesIO(x)).convert("RGB")
        im2=Image.open(BytesIO(y)).convert("RGB")
        diff=ImageChops.difference(im1,im2)
        mask=diff.convert("L").point(lambda v:255 if v>12 else 0)
        fraction=mask.histogram()[255]/(im1.width*im1.height)
        out.append({"chapter":idx+1,"changed_pixel_fraction":fraction,"identical":x==y})
    return out

guard=source_guard()
items,sitemap=inventory(ROOT)
assert len(items)==46,len(items)
with serve(BASE) as old,serve(ROOT) as new,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    before=record(browser,old,items,"baseline")
    after=record(browser,new,items,"candidate")
    differences=home_diff(home_captures(browser,old),home_captures(browser,new))
    browser.close()
by_file={r["file"]:r for r in before}
new_failures=[]
for r in after:
    r["new_failures"]=sorted(set(r["failures"])-set(by_file[r["file"]]["failures"]))
    old_cls=by_file[r["file"]].get("metrics",{}).get("cls")
    new_cls=r.get("metrics",{}).get("cls")
    if r["kind"]=="public" and old_cls is not None and new_cls is not None:
        r["observed_layout_shift_delta"]=new_cls-old_cls
        if new_cls>.1 and new_cls-old_cls>.05:
            r["failures"].append("Observed layout shifts increased by more than .05")
            r["new_failures"].append("Observed layout shifts increased by more than .05")
    if r["new_failures"]:new_failures.append({"file":r["file"],"failures":r["new_failures"]})
report={"engine":A.engine,"width":A.width,"height":A.height,"source_guard":guard,"sitemap_count":len(sitemap),"route_count":len(items),"baseline":before,"candidate":after,"homepage_comparison":differences,"candidate_only_failures":new_failures}
(OUT/"route-report.json").write_text(json.dumps(report,indent=2),encoding="utf-8")
print("SUMMARY",json.dumps({"routes":len(items),"sitemap":len(sitemap),"baseline_failed":sum(bool(x["failures"]) for x in before),"candidate_failed":sum(bool(x["failures"]) for x in after),"candidate_only":len(new_failures),"homepage_comparison":differences}),flush=True)
# Existing defects are visible, not suppressed; this is a review, not a release.
assert not any(x["failures"] for x in after),"Candidate has outstanding route failures; see report"
assert all(x["changed_pixel_fraction"]<=.001 for x in differences),"Homepage capture mismatch; investigate"
