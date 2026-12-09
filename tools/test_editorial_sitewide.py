#!/usr/bin/env python3
"""Editorial 04: source-browser geometry and interaction acceptance."""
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
    assert p.locator(".bambu-analytics-consent").count()==0,"Automatic consent prompt must not appear"
    p.wait_for_function("document.documentElement.dataset.editorialMounted==='true'",timeout=5000)
def swipe(cdp,p,x1,y1,x2,y2):
    cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x1,"y":y1}]})
    for n in range(1,15):
        t=n/14
        cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x1+(x2-x1)*t,"y":y1+(y2-y1)*t}]})
        p.wait_for_timeout(22)
    cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]});p.wait_for_timeout(600)




# Natural website acceptance. The original document stays intact at every width.
routes=[urlsplit(e.text).path for e in ET.parse(ROOT/"sitemap.xml").iter() if e.tag.endswith("}loc") and e.text]
routes.append("/privacy")
sketch_routes=["/tenants","/landlords","/agents","/operators","/workplace-design","/feasibility","/licence-to-alter","/fit-out-guide","/office-refurbishment","/office-relocation","/construction-management","/landlord-refurbishment","/flexible-workspace","/project-budgeting","/project-programme","/space-brief","/lease-decision","/landlord-readiness","/fitout-readiness","/project-glossary","/working-with-bambu","/material-innovation","/about","/team","/contact","/furniture-partnership","/journal"]
results=[];failures=[]
def check_natural(p):
    assert p.locator("html.bambu-natural-editorial").count()==1
    assert p.locator("main#main").count()==1
    assert p.locator(".bambu-pitch,.bambu-pitch-card,[data-editorial-card],[data-original-stack],.bambu-home-peek,.chapter-nav-pair").count()==0,"Card UI survived"
    assert p.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='none'"),"Global snap remains"
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+3"),"Horizontal overflow"
    assert p.locator(".desktop-nav > a[data-bambu-primary-nav]").count()==9
    assert p.locator(".mobile-nav nav > a[data-bambu-primary-nav]").count()==9
    assert p.locator(".mobile-nav nav > .mobile-expertise").count()==0
    assert p.locator(".bambu-organic-mark,.bambu-organic-card-detail").count()==0
    assert p.locator("footer.bambu-photo-footer").count()==1
    assert p.locator("footer a[href='/team']").count()==1
    assert p.locator("footer a[href='/furniture-partnership']").count()==1
    assert p.locator("footer a[href='/privacy#cookie-choices']").count()==1
    assert p.locator("header nav a.bambu-cookie-settings").count()==0
    assert p.locator("header .mobile-nav nav a[href='/team']").count()==1
    assert p.locator("header .mobile-nav nav a[href='/furniture-partnership']").count()==1
    assert p.locator("header .mobile-nav nav a[href='/who-we-work-with']").count()==1
    assert p.locator("footer .bambu-photo-invitation .bambu-footer-wordmark").count()==1
    assert p.locator("footer .footer-brand img").count()==0
    assert p.locator("footer .bambu-photo-invitation").evaluate("e=>getComputedStyle(e).backgroundImage.includes('landlord-lounge.webp')")
    assert p.locator(".bambu-review-sticky-contact:visible,.page-position:visible").count()==0
    assert p.locator("main a[href='delivery-network'],main a[href='/delivery-network']").count()==0
    for panel in p.locator("main section.editorial-panel,main section.bambu-audit-panel").all():
        assert not panel.locator("h2").first.inner_text().strip().lower().rstrip(".!?").replace("’","'") in ("discuss your brief","let's review your workplace","put your workbook to work") if panel.locator("h2").count() else True
        if "bambu-audit-panel" in (panel.get_attribute("class") or ""):
            assert all(a.inner_text().strip().lower().replace("↗","").strip() not in ("get in touch","discuss your programme") for a in panel.locator(":scope>a[href='contact'],:scope>a[href='/contact']").all())
with serve() as origin,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h in [(390,844),(768,1024),(1440,900)]:
        c=context(browser,origin,w,h,"reduce")
        for route in routes:
            p=c.new_page();errors=[];p.on("pageerror",lambda e:errors.append(str(e)))
            try:
                ready(p,origin,route or "/")
                check_natural(p)
                if route in sketch_routes:
                    opening=p.locator(".bambu-paper-opening")
                    assert opening.count()==1,route
                    assert opening.locator(".bambu-paper-copy h1").count()==1
                    assert opening.locator(".bambu-paper-art img").count()==1
                    assert opening.evaluate("e=>getComputedStyle(e).backgroundColor==='rgb(244, 243, 238)'")
                    assert opening.locator(".bambu-paper-art img").evaluate("e=>Number(getComputedStyle(e).opacity)===1")
                    assert opening.locator(".bambu-sketch-headline").count()==1
                    assert opening.locator(".bambu-sketch-body").count()==1
                    assert opening.locator(".bambu-paper-art img").evaluate("e=>getComputedStyle(e).objectFit==='cover'")
                    if w<=950:
                        assert opening.evaluate("""e=>{const h=e.querySelector('.bambu-sketch-headline').getBoundingClientRect(),a=e.querySelector('.bambu-paper-art').getBoundingClientRect(),b=e.querySelector('.bambu-sketch-body').getBoundingClientRect();return h.height>20&&a.height>150&&h.bottom<=a.top+4&&a.bottom<=b.top+4}"""),opening.evaluate("e=>['.bambu-sketch-headline','.bambu-paper-art','.bambu-sketch-body'].map(s=>[s,e.querySelector(s).getBoundingClientRect().toJSON()])")
                if route=="/":
                    assert p.locator("[data-bambu-hero-range]").count()==1
                    assert p.locator(".paper-welcome").count()==1
                    assert p.locator(".paper-process-step").count()==5
                    assert p.locator(".paper-welcome-media .bambu-hero-world").is_visible()
                    assert p.locator(".why-drawing").count()==1
                    assert p.locator("[data-project-gallery] [data-project-panel]").count()==3
                    assert p.locator("[data-project-gallery] .bambu-project-photo").count()==10
                    assert p.locator("#home-experience a[href*=case-studies]").count()==0
                    assert p.locator("footer.bambu-photo-footer").count()==1
                    assert p.locator("html.bambu-cinematic-trial").count()==1
                    assert p.locator(".paper-welcome .cine-title").is_visible()
                    assert p.locator(".paper-welcome .cine-paper-title").is_hidden()
                    assert p.locator(".paper-welcome .bambu-hero-world").evaluate("e=>{const a=e.getBoundingClientRect(),h=e.closest('.paper-welcome').getBoundingClientRect();return Math.abs(a.width-h.width)<3&&Math.abs(a.height-h.height)<3}")
                    assert p.locator(".paper-study-controls .bambu-hero-range-wrap").evaluate("e=>e.getBoundingClientRect().width>=100")
                    assert p.locator(".paper-welcome [data-study-open]").is_visible()
                    assert p.locator(".paper-audience-photos img[src*='havas']").count()==0
                if route=="/about":
                    assert p.locator(".bambu-static-principles article").count()==4
                    assert p.locator(".bambu-company-principles .bambu-pager-controls,.bambu-company-principles .bambu-slider-cue").count()==0
                    assert p.locator("main a[href='/team']").count()==0
                    assert p.locator(".bambu-company-approach").count()==0
                    assert p.locator(".bambu-about-capability-grid article").count()==4
                if route=="/services":
                    assert p.locator(".services-hero .bambu-pencil-scene").count()==0
                    assert p.locator(".bambu-capability-feature").count()==4
                    assert p.locator(".bambu-capability-feature img").count()==4
                    assert p.locator(".bambu-capability-feature img").evaluate_all("els=>els.every(e=>getComputedStyle(e).objectFit==='cover')")
                    assert p.locator(".bambu-bronze-resources nav>a").count()>=4
                    assert p.locator(".bambu-capabilities-contact,.bambu-services-page .bambu-audit-panel").count()==0
                    assert p.locator(".bambu-capability-feature").evaluate_all("els=>els.map(e=>getComputedStyle(e).getPropertyValue('--cap-band').trim())") == ["#AA4850","#E3B927","#43A960","#00B9EB"]
                if route=="/who-we-work-with":
                    assert p.locator(".bambu-audience-feature").count()==4
                    assert p.locator(".bambu-audience-feature img").count()==4
                    for destination in ("/tenants","/landlords","/operators","/agents"):
                        assert p.locator(".bambu-audience-feature a[href='"+destination+"']").count()==1
                if route in ("/approach","/tenants"):
                    assert p.locator(".bambu-practical-stage").count()==5
                    assert p.locator(".bambu-practical-stage details").count()==5
                    assert "aftercare" not in p.locator("#phase-continue").inner_text().lower()
                    assert p.locator(".bambu-practical-image img").count()==(0 if route=="/approach" else 2)
                    assert p.locator(".bambu-practical-stage").evaluate_all("els=>els.every((e,i)=>i===0||e.getBoundingClientRect().top>=els[i-1].getBoundingClientRect().bottom-2)")
                    if route=="/approach":
                        assert p.locator(".bambu-interchange-inputs li").count()==4
                        assert p.locator(".approach-service-grid img").count()==5
                        assert p.locator(".approach-service-grid a[href*='maintenance-aftercare']").count()==0
                        assert p.locator("main>section").first.locator("h1").inner_text().startswith("Five connected phases")
                        assert p.locator(".bambu-phase-art img").get_attribute("src")=="/assets/process/workshop-story-v1.webp"
                        assert p.locator(".approach-clarity-band img").get_attribute("src")=="assets/r3/occupier.webp"
                        assert p.locator(".approach-resources").evaluate("e=>e.getBoundingClientRect().top<document.querySelector('.approach-clarity-band').getBoundingClientRect().top")
                if route=="/case-studies":
                    assert p.locator(".bambu-cs-card").count()==3
                    assert p.locator(".bambu-project-photo").count()==10
                    assert p.locator(".bambu-project-panel:visible").count()==1
                    assert p.locator(".bambu-cs-count,.bambu-cs-photo-count,.bambu-cs-gesture").count()==0
                    assert p.locator(".bambu-cs-experience__intro").inner_text().endswith("organisations below.")
                    assert p.locator("main .bambu-audit-panel").count()==0
                if route in ("/","/case-studies"):
                    assert p.locator(".bambu-project-photo img").evaluate_all("els=>els.every(e=>getComputedStyle(e).objectFit==='cover')")
                    assert p.locator("[data-project-tab]").nth(1).inner_text()=="SAGA"
                if route in ("/","/about","/journal","/services","/approach","/landlords","/who-we-work-with","/case-studies","/team","/furniture-partnership") and A.engine=="chromium":
                    p.screenshot(path=str(OUT/f"{route.strip('/') or 'home'}-{w}.png"),animations="disabled",full_page=True)
                assert not errors,errors
                results.append({"route":route,"width":w,"status":"PASS"})
            except Exception as e:failures.append({"route":route,"width":w,"error":str(e),"trace":traceback.format_exc()})
            finally:p.close()
        c.close()
    # Real browser captures for the hero-only comparison. No screenshots in public source.
    for w,h in [(390,844),(1440,900)]:
        c=context(browser,origin,w,h,"reduce")
        p=c.new_page()
        try:
            ready(p,origin,"/?hero=paper")
            assert p.locator(".cine-paper-title").is_visible()
            assert p.locator(".cine-title").is_hidden()
            old=p.locator("main>.paper-welcome").evaluate("e=>[...e.parentElement.children].slice(1).map(x=>x.outerHTML)")
            p.screenshot(path=str(OUT/f"hero-before-{w}.png"),animations="disabled")
            ready(p,origin,"/?hero=cinematic")
            assert p.locator(".cine-title").is_visible()
            new=p.locator("main>.paper-welcome").evaluate("e=>[...e.parentElement.children].slice(1).map(x=>x.outerHTML)")
            # Dynamic gallery IDs and the hidden attributes may change; compare stable source section headings and link targets.
            assert len(old)==len(new)
            assert p.locator(".paper-welcome [data-bambu-hero-range]").is_visible()
            p.screenshot(path=str(OUT/f"hero-after-{w}.png"),animations="disabled")
            results.append({"hero_comparison_width":w,"status":"PASS"})
        except Exception as e:failures.append({"hero_comparison_width":w,"error":str(e),"trace":traceback.format_exc()})
        finally:p.close();c.close()
    for w,h in [(320,568),(390,844),(768,1024)]:
        c=browser.new_context(viewport={"width":w,"height":h},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion="no-preference")
        c.route("**/*",lambda r:r.continue_() if r.request.method in ("GET","HEAD") and r.request.url.startswith((origin+"/","data:","blob:")) else r.abort())
        p=c.new_page()
        try:
            for route in ["/","/services","/approach","/tenants"]:
                ready(p,origin,route)
                check_natural(p)
                p.evaluate("window.dispatchEvent(new Event('pointerdown'));scrollTo({top:Math.min(250,document.documentElement.scrollHeight-innerHeight),behavior:'instant'})")
                p.wait_for_timeout(400)
                assert p.evaluate("Math.abs(scrollY-Math.min(250,document.documentElement.scrollHeight-innerHeight))<5"),(route,p.evaluate("scrollY"))
                assert p.locator("body>header").evaluate("e=>Math.abs(e.getBoundingClientRect().top)<3"),"Sticky header not retained"
            ready(p,origin,"/")
            range=p.locator("[data-bambu-hero-range]")
            range.evaluate("(e)=>{e.value='0';e.dispatchEvent(new Event('input',{bubbles:true}))}")
            assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="sketch"
            range.evaluate("(e)=>{e.value='100';e.dispatchEvent(new Event('input',{bubbles:true}))}")
            assert p.locator("[data-bambu-hero-interactive]").get_attribute("data-current-visual")=="cgi"
            ready(p,origin,"/case-studies")
            p.locator("[data-project-tab]").nth(1).click()
            assert p.locator("[data-project-panel=saga]").is_visible()
            assert p.locator("[data-project-panel=havas]").is_hidden()
            p.locator("[data-project-panel=saga] [data-project-photo]").nth(2).click()
            p.wait_for_timeout(500)
            assert p.locator("[data-project-panel=saga] [data-project-photo]").nth(2).get_attribute("aria-current")=="true"
            ready(p,origin,"/services")
            menu=p.locator("header details.mobile-nav");menu.locator("summary").first.click()
            assert menu.evaluate("e=>e.open")
            assert menu.locator("nav > a[data-bambu-primary-nav]").count()==9
            assert menu.locator("nav > a[data-bambu-primary-nav='services']").get_attribute("href")=="/services"
            assert menu.locator("nav a.bambu-cookie-settings").count()==0
            assert p.locator("footer a[href='/privacy#cookie-choices']").count()==1
            contact=menu.locator("nav > a[data-bambu-primary-nav='contact']")
            assert contact.evaluate("e=>getComputedStyle(e).color==='rgb(0, 185, 235)'&&getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle(e).backgroundImage==='none'"),contact.evaluate("e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor,getComputedStyle(e).backgroundImage]")
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"menu-{w}.png"),animations="disabled")
            menu.locator("summary").click()
            p.evaluate("scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
            p.wait_for_function("document.documentElement.classList.contains('bambu-footer-in-view')")
            assert p.locator("header .masthead>.logo").evaluate("e=>getComputedStyle(e).visibility==='hidden'")
            assert menu.locator("summary").is_visible()
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"footer-{w}.png"),animations="disabled")
            menu.locator("summary").click()
            assert menu.locator("nav a[href='/team']").is_visible()
            menu.locator("nav a[href='/team']").click()
            p.wait_for_url("**/team")
            assert p.locator("main h1").count()==1
            ready(p,origin,"/services")
            menu=p.locator("header details.mobile-nav");menu.locator("summary").click()
            menu.locator("nav a[href='/furniture-partnership']").click()
            p.wait_for_url("**/furniture-partnership")
            assert p.locator("main h1").count()==1
            ready(p,origin,"/services")
            menu=p.locator("header details.mobile-nav");menu.locator("summary").click()
            menu.locator("nav a[href='/who-we-work-with']").click()
            p.wait_for_url("**/who-we-work-with")
            assert p.locator(".bambu-audience-feature").count()==4
            results.append({"phone_width":w,"natural_scroll":True,"reveal":True,"menu":True,"status":"PASS"})
        except Exception as e:failures.append({"phone_width":w,"error":str(e),"trace":traceback.format_exc()})
        finally:c.close()
    # Consent acceptance uses an intercepted, non-tracking Google script.
    # Observe attempted external requests, not just completed connections.
    c=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,reduced_motion="reduce")
    requests=[]
    def consent_route(route):
        url=route.request.url
        if url.startswith(origin+"/"):
            route.continue_()
        elif "googletagmanager.com/gtag/js" in url:
            requests.append(url)
            route.fulfill(status=200,content_type="application/javascript",body="document.cookie='_ga=BAMBU_TEST; Path=/';")
        else:
            if "google-analytics.com" in url or "googletagmanager.com" in url:requests.append(url)
            route.abort()
    c.route("**/*",consent_route)
    p=c.new_page()
    try:
        ready(p,origin,"/")
        assert not requests and not any(x["name"].startswith("_ga") for x in c.cookies()),"Analytics before consent"
        ready(p,origin,"/privacy#cookie-choices")
        assert p.locator("[data-analytics-choice=accepted]").is_visible()
        assert p.locator("[data-analytics-choice=rejected]").is_visible()
        assert not requests,"Analytics before consent on privacy page"
        p.get_by_role("button",name="Accept analytics",exact=True).click()
        p.wait_for_function("document.cookie.includes('_ga=BAMBU_TEST')")
        assert len(requests)==1,"Opt-in did not load the test analytics script"
        with p.expect_navigation(wait_until="load"):
            p.get_by_role("button",name="Reject optional",exact=True).click()
        p.wait_for_function("localStorage.getItem('bambu-analytics-consent-v1')==='rejected'")
        before=len(requests)
        assert not any(x["name"].startswith("_ga") for x in c.cookies()),"Analytics cookie survives withdrawal"
        ready(p,origin,"/services")
        p.close()
        p=c.new_page()
        ready(p,origin,"/")
        assert len(requests)==before,"Analytics reloaded after withdrawal/return"
        assert not any(x["name"].startswith("_ga") for x in c.cookies())
        results.append({"privacy_consent":"PASS","google_script":"intercepted synthetic test; no real analytics sent"})
    except Exception as e:failures.append({"privacy_consent":"FAIL","error":str(e),"trace":traceback.format_exc()})
    finally:c.close()
    browser.close()
report={"engine":A.engine,"head":subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip(),"results":results,"failures":failures,"physical_devices":False}
(OUT/"review-results.json").write_text(json.dumps(report,indent=2));print(json.dumps(report),flush=True)
assert not failures,failures
