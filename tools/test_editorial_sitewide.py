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




# All active routes retain their own URL. Explicit utility pages are
# traditional reading/forms, not fake slides. Verify every route at a
# narrow phone viewport and a normal desktop.
routes=[urlsplit(e.text).path for e in ET.parse(ROOT/"sitemap.xml").iter() if e.tag.endswith("}loc") and e.text]
routes.append("/privacy")
utility={"agents","contact","feasibility","licence-to-alter","fit-out-guide","office-refurbishment","office-relocation","furniture-partnership","maintenance-aftercare","flexible-workspace","project-budgeting","project-programme","space-brief","lease-decision","landlord-readiness","fitout-readiness","project-glossary","about","team","journal","journal-higher-risk-buildings","journal-introducing-bambu","privacy"}
expected={"/services":(".service-tile",4),"/approach":(".tube-stations>li",5),"/workplace-design":(".strategy-stage",4),"/commercial-fit-out":(".strategy-stage",8),"/construction-management":(".strategy-stage",4),"/furniture-ff-e":(".strategy-stage",4),"/av-technology":(".strategy-stage",4),"/landlord-refurbishment":(".strategy-stage",4),"/operators":(".operator-roadmap>li",5),"/feasibility":(".guide-step",4)}
results=[];failures=[]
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
                if w==390 and slug not in utility and slug!="index":
                    p.wait_for_function("document.documentElement.classList.contains('editorial-deck-ready')")
                    cards=p.locator("[data-editorial-card]")
                    assert cards.count()>=2,"Meaningful cards missing"
                    assert cards.evaluate_all("a=>a.every(e=>!e.hidden&&!e.inert&&e.getBoundingClientRect().height>0)"),"Hidden narrative content"
                    assert p.locator(".editorial-page-index select").count()==1
                    if route in expected:
                        selector,n=expected[route];items=p.locator(selector)
                        assert items.count()==n
                        assert items.evaluate_all("a=>a.every(e=>e.hasAttribute('data-editorial-card')&&!e.hidden&&!e.inert)"),"Source narrative not converted"
                    if route=="/case-studies":
                        assert p.locator(".bambu-cs-card").count()==3
                        assert p.locator(".bambu-cs-photo-track").count()==3
                        assert p.locator(".bambu-cs-rail").evaluate("e=>e.scrollWidth>e.clientWidth"),"Project swipe missing"
                    assert p.locator("footer .editorial-footer-info").count()==1
                elif w==1440 or slug in utility:
                    assert p.locator("[data-editorial-card]").count()==0,"Desktop/utility must preserve layout"
                if route in ("/services","/approach","/workplace-design","/case-studies","/"):
                    if A.engine=="chromium":p.screenshot(path=str(OUT/f"{slug}-{w}.png"),animations="disabled")
                assert not errors,errors
                results.append({"route":route,"width":w,"cards":p.locator("[data-editorial-card]").count(),"status":"PASS"})
            except Exception as e:failures.append({"route":route,"width":w,"error":str(e),"trace":traceback.format_exc()})
            finally:p.close()
        c.close()
    # Real phone-size native overlap and folded/touch viewport initial
    # layout. Physical hinge and in-place fold/unfold remain device QA.
    for w,h in [(320,568),(390,844),(768,1024)]:
        c=browser.new_context(viewport={"width":w,"height":h},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion="no-preference")
        c.route("**/*",lambda r:r.continue_() if r.request.method in ("GET","HEAD") and r.request.url.startswith((origin+"/","data:","blob:")) else r.abort())
        p=c.new_page()
        try:
            ready(p,origin,"/services?view=cards")
            p.wait_for_function("document.documentElement.classList.contains('editorial-deck-ready')")
            assert p.locator(".service-tile[data-editorial-card]").count()==4
            p.evaluate("""()=>{document.documentElement.style.setProperty('scroll-snap-type','none','important');const a=document.querySelectorAll('.services-grid .editorial-flow-anchor')[1],h=document.querySelector('header').getBoundingClientRect().height;scrollTo({top:a.getBoundingClientRect().top+scrollY-h-(innerHeight-h)*.45,behavior:'instant'})}""")
            p.wait_for_timeout(250)
            g=p.evaluate("""()=>{const [a,b]=document.querySelectorAll('.services-grid .service-tile'),r=a.getBoundingClientRect(),s=b.getBoundingClientRect();return {position:getComputedStyle(a).position,priorBottom:r.bottom,nextTop:s.top,covered:b.contains(document.elementFromPoint(innerWidth*.5,Math.min(innerHeight-5,s.top+20)))}}""")
            assert g["position"]=="sticky" and g["priorBottom"]>g["nextTop"]+5 and g["covered"],g
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"services-transition-{w}.png"),animations="disabled")
            ready(p,origin,"/services?view=classic")
            assert p.locator("[data-editorial-card]").count()==0
            assert p.locator(".service-tile").count()==4
            results.append({"phone_width":w,"overlap":g,"classic":True,"status":"PASS"})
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
