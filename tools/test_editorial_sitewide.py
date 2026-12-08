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




# Every original source route stays addressable; only selected marketing
# routes receive a curated pitch. Long-form and utility content stays classic.
routes=[urlsplit(e.text).path for e in ET.parse(ROOT/"sitemap.xml").iter() if e.tag.endswith("}loc") and e.text]
routes.append("/privacy")
expected={"/services":6,"/approach":5,"/tenants":4,"/landlords":4,"/agents":2,"/operators":4,"/workplace-design":4,"/commercial-fit-out":5,"/construction-management":3,"/furniture-ff-e":3,"/av-technology":3,"/landlord-refurbishment":3,"/working-with-bambu":3,"/delivery-network":3,"/material-innovation":3}
results=[];failures=[]
def verify_pitch(p,route):
    cards=p.locator(".bambu-pitch-card")
    assert cards.count()==expected[route],(route,cards.count())
    assert p.locator(".bambu-pitch").is_visible()
    assert p.locator("main>[data-pitch-source-hidden]").count()>0
    assert cards.evaluate_all("""els=>els.every(e=>{
      const h=e.querySelector('.bambu-pitch-title'),l=e.querySelector('.bambu-pitch-lead'),a=e.querySelector('.bambu-pitch-actions');
      const r=e.getBoundingClientRect(),b=e.querySelector('.bambu-pitch-content').getBoundingClientRect();
      return !!(h?.textContent.trim()&&l?.textContent.trim()&&a?.querySelector('a[href]')&&r.height>100&&b.bottom<=r.bottom+2&&e.scrollWidth<=e.clientWidth+3)
    })"""),"Incomplete or overflowing pitch chapter"
    assert p.locator(".bambu-pitch-peek").count()==cards.count()-1
    assert p.locator(".bambu-pitch-peek").evaluate_all("els=>els.every(a=>document.getElementById(a.hash.slice(1))&&a.textContent.trim()&&a.getBoundingClientRect().height>=44)")
    assert cards.last.locator(".bambu-pitch-peek").count()==0
    assert p.locator("main .bambu-pitch-detail").count()==cards.count()
    assert p.locator("main .bambu-pitch-detail").evaluate_all("els=>els.every(a=>new URL(a.href).searchParams.get('detail')==='1'&&document.getElementById(a.hash.slice(1)))")
    assert p.locator("main>[data-pitch-source-hidden]").evaluate_all("els=>els.every(e=>e.hidden&&e.inert)")
with serve() as origin,sync_playwright() as pw:
    browser=getattr(pw,A.engine).launch()
    for w,h in [(390,844),(1440,900)]:
        c=context(browser,origin,w,h,"reduce")
        for route in routes:
            p=c.new_page();errors=[];p.on("pageerror",lambda e:errors.append(str(e)))
            try:
                ready(p,origin,route or "/")
                slug=route.strip("/") or "index"
                assert p.locator("html.bambu-editorial-review").count()==1
                assert p.locator("main#main").count()==1
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+3"),"Horizontal document overflow"
                assert p.locator(".desktop-nav .bambu-nav-group").count()==0,"Nested desktop menus retained"
                assert p.locator(".desktop-nav > a").count()==7
                assert p.locator(".mobile-nav nav > .mobile-expertise").count()==0
                if w==390 and route in expected:verify_pitch(p,route)
                else:
                    assert p.locator("html.bambu-pitch-ready").count()==0
                    assert p.locator("main>[data-pitch-source-hidden]").count()==0
                    assert p.locator("main>.bambu-pitch").count()==0
                if route=="/":
                    assert p.locator("[data-bambu-hero-range]").count()==1
                    if w==390:
                        p.wait_for_function("document.documentElement.classList.contains('deck-ready')")
                        assert p.locator(".bambu-home-peek").count()==5
                if route=="/case-studies":
                    assert p.locator(".bambu-cs-card").count()==3
                    assert p.locator(".bambu-cs-photo-track").count()==3
                if route in ("/services","/approach","/landlords","/workplace-design","/case-studies","/"):
                    if A.engine=="chromium":p.screenshot(path=str(OUT/f"{slug}-{w}.png"),animations="disabled")
                assert not errors,errors
                results.append({"route":route,"width":w,"cards":p.locator(".bambu-pitch-card:visible").count(),"status":"PASS"})
            except Exception as e:failures.append({"route":route,"width":w,"error":str(e),"trace":traceback.format_exc()})
            finally:p.close()
        c.close()
    for w,h in [(320,568),(390,844),(768,1024)]:
        c=browser.new_context(viewport={"width":w,"height":h},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion="no-preference")
        c.route("**/*",lambda r:r.continue_() if r.request.method in ("GET","HEAD") and r.request.url.startswith((origin+"/","data:","blob:")) else r.abort())
        p=c.new_page()
        try:
            for route in ["/services","/landlords","/approach","/workplace-design"]:
                ready(p,origin,route+"?view=cards")
                verify_pitch(p,route)
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+3")
                assert p.locator(".bambu-pitch-card").evaluate_all("""els=>els.every(e=>!e.hasAttribute('data-pitch-fits')||e.offsetHeight<=innerHeight-document.querySelector('header').offsetHeight+2)""")
            ready(p,origin,"/services?view=cards")
            p.locator(".bambu-pitch-peek").first.click()
            p.wait_for_timeout(500)
            assert p.evaluate("location.hash==='#pitch-services-2'")
            assert p.locator(".bambu-pitch-card").nth(1).locator("h2").evaluate("e=>e.getBoundingClientRect().top<innerHeight&&e.getBoundingClientRect().bottom>0")
            href=p.locator(".bambu-pitch-detail").nth(1).get_attribute("href")
            p.goto(origin+href,wait_until="load")
            p.wait_for_function("!document.documentElement.classList.contains('bambu-pitch-ready')")
            assert p.locator(".service-tile").count()==4
            assert p.locator(".service-tile").first.is_visible()
            assert p.evaluate("localStorage.getItem('bambu-mobile-view-v1')==='cards'")
            p.go_back(wait_until="load")
            p.wait_for_function("document.documentElement.classList.contains('bambu-pitch-ready')")
            assert p.evaluate("location.hash==='#pitch-services-2'")
            ready(p,origin,"/services?view=classic")
            assert p.locator("html.bambu-pitch-ready").count()==0
            assert p.locator(".service-tile").count()==4
            ready(p,origin,"/services?view=cards")
            menu=p.locator("header details.mobile-nav")
            menu.locator("summary").first.click()
            assert menu.evaluate("e=>e.open")
            primary=menu.locator("nav > a[data-bambu-primary-nav]")
            assert primary.count()==7,menu.locator("nav > a").evaluate_all("els=>els.map(a=>[a.textContent,a.getAttribute('href'),a.getAttribute('data-cross-row'),a.dataset.bambuPrimaryNav])")
            assert primary.evaluate_all("els=>els.every(a=>a.hasAttribute('data-cross-row'))")
            assert menu.locator("nav > a.bambu-cookie-settings").count()==1
            assert menu.locator("nav > a[href='/services']").count()==1
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"menu-{w}.png"),animations="disabled")
            results.append({"phone_width":w,"pitch_routes":4,"peek":True,"full_detail":True,"back":True,"classic":True,"menu":True,"status":"PASS"})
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
