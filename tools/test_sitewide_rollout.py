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
P.add_argument("--interaction-pass", action="store_true")
P.add_argument("--focused", action="store_true")
A = P.parse_args()
ROOT = Path(__file__).resolve().parents[1]
BASE = A.baseline.resolve()
OUT = A.output.resolve()
OUT.mkdir(parents=True, exist_ok=True)
CAP = OUT / "captures"
CAP.mkdir(exist_ok=True)
BASE_SHA = "1ac596955746a1cf0ff5a538fd128d0d67026967" if A.interaction_pass else "469235cec54eff1d7dce736ff9dd847da51cccd2"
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
    if A.interaction_pass:
        allowed.update(["approach.html","tenants.html","services.html","case-studies.html","index.html","bambu-rev10.css","site.js","bambu-case-studies-carousel.js","feature-home-chapters.js","bambu-home-immersive.js","bambu-home-opening-20261205.js","process-horizontal.js","bambu-refined-sliders.js","feature-process.js","strategy-design.js","home-scroll.js","brand-opening.js","bambu-editorial-interactions.js","process-story.js","occupier-tech.js","tools/audit_site.py","tools/test_sitewide_rollout.py",".github/workflows/rev11-sitewide-review.yml","docs/development-register.md","docs/HANDOVER.md","docs/SITEWIDE-ROLLOUT.md","feature-home-cinematic.js","bambu-rev10-interactions.js"])
    changed=[]
    for name in filter(None,old):
        src,dst=BASE/name,ROOT/name
        if not dst.is_file(): changed.append(name);continue
        if src.read_bytes()!=dst.read_bytes() and name not in allowed: changed.append(name)
    assert not changed,f"Protected source files changed: {changed}"
    if not A.interaction_pass:
        for name in ("bambu-rev10.css","site.js"):
            assert (ROOT/name).read_bytes().startswith((BASE/name).read_bytes()),f"Prior shared source rewritten: {name}"
    # The only permitted homepage HTML change is cache-busting of existing CSS/JS.
    strip_versions=lambda s:re.sub(r'\?v=[^"\'\s>]+','?v=VERSION',s)
    assert strip_versions((ROOT/"index.html").read_text())==strip_versions((BASE/"index.html").read_text()),"Homepage content/markup changed"
    if A.interaction_pass:
        for name in ("services.html","case-studies.html"):
            src=(BASE/name).read_text();dst=(ROOT/name).read_text()
            for pattern in (r'<title>.*?</title>',r'<meta[^>]*name="description"[^>]*>',r'<link[^>]*rel="canonical"[^>]*>'):
                assert re.findall(pattern,src,re.S)==re.findall(pattern,dst,re.S),f"SEO changed: {name}"
        # Keep every prior service destination and project claim, with no new
        # media file or protected content modification.
        src=(BASE/"case-studies.html").read_text()
        dst=(ROOT/"case-studies.html").read_text()
        for name in ("havas","saga","msci"):
            assert f'id="case-{name}"' in dst
        assert re.findall(r'<p class="bambu-cs-(?:card__description|card__facts|photo-credit)"[^>]*>.*?</p>',src,re.S)==re.findall(r'<p class="bambu-cs-(?:card__description|card__facts|photo-credit)"[^>]*>.*?</p>',dst,re.S)
    return {"baseline":actual,"protected_file_count":len(list(filter(None,old))),"homepage_content_identical":True}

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


def verify_interaction_redesign(page,origin):
    """Focused actual browser checks; Chromium dispatches real emulated
    touch events, WebKit checks native overflow and explicit controls.
    Physical iPhone hardware is a separate acceptance gate."""
    route=urlsplit(page.url).path.rstrip("/") or "/"
    if route=="/services":
        rail=page.locator("#service-showcase")
        cards=rail.locator(".interaction-service-card")
        assert cards.count()==8,"Eight directly accessible existing service routes"
        assert page.locator(".service-showcase-index a").count()==8
        assert rail.evaluate("el=>el.scrollWidth>el.clientWidth+20"),"Showcase must be horizontally browseable"
        if page.locator('[data-service-redesign="12c"]').count():
            page.wait_for_function("document.querySelector('#service-showcase').dataset.serviceReady==='12c'")
            assert cards.first.evaluate("el=>getComputedStyle(el).backgroundColor")== "rgb(25, 27, 31)","Dedicated dark card styling lost to legacy CSS"
            assert rail.evaluate("el=>getComputedStyle(el).overflowX==='scroll'"),"Dedicated native overflow missing"
            assert page.locator(".service-swipe-cue").is_visible()
            if MOBILE:
                # Verify the first photograph is visible without navigating or
                # scrolling past a large legacy hero.
                top=cards.first.locator("img").evaluate("el=>el.getBoundingClientRect().top+window.scrollY")
                assert top<A.height-30,f"Service showcase below opening viewport: image top={top}"

        rail.scroll_into_view_if_needed()
        y=page.evaluate("scrollY")
        selectors=page.locator(".service-showcase-index a")
        selectors.nth(3).click()
        page.wait_for_timeout(250)
        assert rail.evaluate("el=>el.scrollLeft")>10
        assert selectors.nth(3).get_attribute("aria-current")=="true"
        # Explicit controls and keyboard navigate in both directions.
        prev=page.locator("[data-service-prev]");nxt=page.locator("[data-service-next]")
        prev.click();page.wait_for_timeout(200)
        assert selectors.nth(2).get_attribute("aria-current")=="true"
        nxt.click();page.wait_for_timeout(200)
        assert selectors.nth(3).get_attribute("aria-current")=="true"
        rail.focus()
        page.keyboard.press("Home");page.wait_for_timeout(250)
        assert rail.evaluate("el=>el.scrollLeft")<=3
        # At narrow widths the next card must be partly visible.
        if MOBILE:
            assert rail.evaluate("""el=>{const r=el.getBoundingClientRect(),c=el.children[1].getBoundingClientRect();return c.left<r.right&&c.right>r.right}"""),"No next-card peek"
        if A.engine=="chromium" and MOBILE:
            cdp=page.context.new_cdp_session(page)
            rail.scroll_into_view_if_needed()
            b=rail.bounding_box()
            x1=b["x"]+b["width"]*.80;x2=b["x"]+b["width"]*.16
            y1=max(110,min(A.height-85,b["y"]+min(120,b["height"]*.35)))
            def swipe(a,b):
                cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":a,"y":y1}]})
                for i in range(1,13):
                    cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":a+(b-a)*i/12,"y":y1}]})
                    page.wait_for_timeout(18)
                cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
                page.wait_for_timeout(500)
            swipe(x1,x2);left=rail.evaluate("el=>el.scrollLeft")
            assert left>20,"Native touch swipe did not advance"
            swipe(x2,x1);assert rail.evaluate("el=>el.scrollLeft")<left-10,"Native touch swipe did not return"
            cdp.detach()
        else:
            # WebKit automation has no native swipe injection. Horizontal
            # scrolling and keyboard/selection remain tested without pretending.
            rail.evaluate("el=>el.scrollLeft=el.clientWidth")
            page.wait_for_timeout(200);assert rail.evaluate("el=>el.scrollLeft")>20
            rail.evaluate("el=>el.scrollLeft=0");page.wait_for_timeout(200)
            assert rail.evaluate("el=>el.scrollLeft")<=3
        # A vertical scroll beginning over the horizontal rail must move the
        # document instead of being redirected into the service carousel.
        rail.scroll_into_view_if_needed()
        before=page.evaluate("scrollY")
        b=rail.bounding_box();page.mouse.move(b["x"]+b["width"]/2,max(90,min(A.height-90,b["y"]+80)))
        if A.engine=="webkit" and MOBILE:
            # Mobile WebKit does not implement Playwright mouse.wheel.
            page.evaluate("window.scrollBy(0,120)");page.wait_for_timeout(350)
            assert page.evaluate("scrollY")>before+25,"WebKit native vertical scrolling failed"
        else:
            page.mouse.wheel(0,120);page.wait_for_timeout(500)
            delta=page.evaluate("scrollY")-before
            assert delta>25,f"Vertical wheel scroll trapped: delta={delta}, origin={before}, rail={b}"
        page.locator(".service-showcase-index a").first.click()
        cards.first.click();page.wait_for_url("**/workplace-design")
        page.go_back();page.wait_for_load_state("domcontentloaded")
        assert page.locator("#service-showcase").count()==1,"Back navigation lost showcase"
    elif route=="/case-studies":
        grid=page.locator(".project-document-grid")
        assert grid.count()==1 and grid.locator("article.bambu-cs-card").count()==3
        assert grid.evaluate("el=>getComputedStyle(el).overflowX==='visible'&&el.scrollWidth<=el.clientWidth+3"),"Outer project carousel remains"
        page.locator("#project-index a").nth(1).click()
        assert urlsplit(page.url).fragment=="case-saga"
        card=page.locator("#case-saga")
        assert card.locator(".bambu-cs-project-name").is_visible()
        track=card.locator("[data-photo-track]")
        card.locator("[data-photo-next]").click();page.wait_for_timeout(350)
        assert track.evaluate("el=>el.scrollLeft")>5
        card.locator("[data-photo-prev]").click();page.wait_for_timeout(350)
        assert track.evaluate("el=>el.scrollLeft")<=3
        trigger=card.locator(".rev10-case-expand")
        trigger.click();dialog=page.locator(".rev10-photo-dialog[open]")
        assert dialog.count()==1
        dialog.locator("[data-next]").click()
        dialog.locator("[data-close]").click()
        assert trigger.evaluate("el=>document.activeElement===el"),"Gallery did not restore focus"
        card.locator(".project-back-link").click()
        assert urlsplit(page.url).fragment=="project-index"
    elif route in ("/approach","/tenants"):
        flow=page.locator(".bambu-journey-flow")
        assert flow.count()==1 and flow.locator(".tube-stations>li:visible").count()==5
        assert page.locator(".bambu-process-toolbar:visible").count()==0
        assert page.locator(".bambu-journey-index a").count()==5
        page.locator(".bambu-journey-index a").nth(3).click()
        assert urlsplit(page.url).fragment
        assert flow.evaluate("el=>el.scrollWidth<=el.clientWidth+3"),"Journey overflow"
    elif route=="/operators":
        assert page.locator(".operator-roadmap.interaction-reading-grid>li:visible").count()==5
        assert page.locator(".bambu-journey-index a").count()==5
    elif route in ("/landlords","/agents"):
        role="landlord" if route=="/landlords" else "agent"
        assert page.locator(f'a[href="/contact?role={role}#project-brief"]').count()>0
    elif route=="/":
        assert page.evaluate("getComputedStyle(document.documentElement).scrollSnapType")== "none"
        assert page.locator(".chapter-nav-pair:visible").count()==0
        slider=page.locator("[data-bambu-hero-range]")
        assert slider.input_value()=="100"
        slider.focus()
        page.keyboard.press("Home");assert slider.input_value()=="0"
        page.keyboard.press("End");assert slider.input_value()=="100"
        hit=page.locator("[data-bambu-hero-hit]")
        assert hit.evaluate("el=>el.getBoundingClientRect().height>=43")
        study=page.locator("[data-study-open]")
        assert study.is_visible(),"Existing study link unavailable at rest"
        study.click()
        assert page.locator("#design-study-modal[open]").count()==1
        page.keyboard.press("Escape")
        assert page.locator("#design-study-modal[open]").count()==0
        page.evaluate("window.scrollTo(0,0)")
        page.wait_for_timeout(400)
        start=page.evaluate("scrollY")
        page.mouse.move(A.width//2,A.height//2)
        if A.engine=="webkit" and MOBILE:
            page.evaluate("window.scrollBy(0,100)");page.wait_for_timeout(350)
            assert 25<page.evaluate("scrollY")-start<220,"WebKit native scroll was not free"
            page.evaluate("window.scrollBy(0,-100)");page.wait_for_timeout(350)
        else:
            page.mouse.wheel(0,100);page.wait_for_timeout(600)
            delta=page.evaluate("scrollY")-start
            assert 25<delta<220,f"Homepage wheel movement outside expected range: delta={delta}"
            page.mouse.wheel(0,-100);page.wait_for_timeout(500)
        assert page.evaluate("scrollY")<50,"Homepage cannot scroll back naturally"
        tab=page.locator(".aud-tabs button")
        tab.nth(1).click();assert page.locator('.aud-panel:not([hidden]) a[href="/landlords"]').count()==1
        tab.nth(3).click();assert page.locator('.aud-panel:not([hidden]) a[href="/agents"]').count()==1

def record(browser,origin,items,label):
    c=context(browser,origin)
    result=[]
    for item in items:
        page=c.new_page()
        errors=[];fail=[];warnings=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        rec={**item,"variant":label}
        try:
            if item["kind"]=="redirect":
                old_path="/"+item["file"]
                page.goto(origin+old_path,wait_until="commit",timeout=20000)
                page.wait_for_function("(old)=>location.pathname!==old",arg=old_path,timeout=6000)
                page.wait_for_load_state("domcontentloaded",timeout=10000)
                page.wait_for_timeout(300)
                rec["redirect_destination"]=urlsplit(page.url).path
                response=None
            else:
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
                if A.interaction_pass and label=="candidate":
                    try:verify_interaction_redesign(page,origin)
                    except Exception as e:fail.append("Rev12 interaction: "+str(e))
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
    if A.focused:
        items=[x for x in items if x["route"] in ("/","/services","/case-studies","/approach","/tenants","/operators","/landlords","/agents","/contact")]
    before=[] if A.focused else record(browser,old,items,"baseline")
    after=record(browser,new,items,"candidate")
    differences=[] if A.focused else home_diff(home_captures(browser,old),home_captures(browser,new))
    browser.close()
by_file={r["file"]:r for r in before}
new_failures=[]
for r in after:
    r["new_failures"]=sorted(set(r["failures"])-set(by_file.get(r["file"],{}).get("failures",[])))
    old_cls=by_file.get(r["file"],{}).get("metrics",{}).get("cls")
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
if not A.interaction_pass:
    assert all(x["changed_pixel_fraction"]<=.001 for x in differences),"Homepage capture mismatch; investigate"
# In the interaction pass visible controls intentionally change. Retain the
# pixel delta for review, but enforce unchanged source/metadata separately.
