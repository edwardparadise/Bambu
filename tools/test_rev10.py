"""Rev10 actual-source browser review and focused functional checks; no injected styles."""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
from PIL import Image,ImageOps,ImageDraw,ImageFont
import json, traceback
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"rev10-captures";OUT.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}"
names=["opening","audience","why","work","lifecycle","footer"]
selectors=[".relaunch-hero","#bambu-approach",".why-drawing","[aria-labelledby=home-experience-title]","#home-process-entry","footer.cinematic-home-footer"]
failures=[]
try:
 with sync_playwright() as p:
  for engine in [p.chromium,p.webkit]:
   browser=engine.launch()
   for w,h in [(390,844),(1440,900),(320,720),(430,800)]:
    page=browser.new_page(viewport={"width":w,"height":h},is_mobile=w<700,has_touch=w<700,reduced_motion="reduce",device_scale_factor=2 if w<700 else 1)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin) or r.request.url.startswith("data:") else r.abort())
    try:
     page.goto(origin+"/index.html",wait_until="load")
     try:
      b=page.get_by_role("button",name="Reject optional",exact=True)
      if b.count() and b.first.is_visible():b.first.click(timeout=1500)
     except Exception:pass
     page.evaluate("document.fonts.ready")
     page.wait_for_timeout(650)
     for i,sel in enumerate(selectors):
      page.evaluate("scrollTo({top:0,behavior:'instant'})") if i==0 else page.locator(sel).evaluate("el=>scrollTo({top:Math.round(el.getBoundingClientRect().top+scrollY),behavior:'instant'})")
      page.wait_for_timeout(200)
      if w in (390,1440):
       page.screenshot(path=str(OUT/f"{engine.name}-{w}-{i+1}-{names[i]}.png"),animations="disabled")
     assert "bambu-rev10-dark.svg" in page.locator("header img.unified-wordmark").get_attribute("src")
     assert page.locator(".home-title-accessible").inner_text()=="We design and build spaces that are purposeful."
     assert page.locator(".aud-actions a.brief").first.evaluate("el=>getComputedStyle(el).borderTopLeftRadius")== "4px"
     assert page.locator(".aud-actions a.brief").first.evaluate("el=>getComputedStyle(el).backgroundColor")== "rgb(170, 72, 80)"
     assert page.locator(".aud-actions a.detail").first.evaluate("el=>getComputedStyle(el).backgroundColor")== "rgba(0, 0, 0, 0)"
     assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),"Horizontal overflow"
     assert page.locator("main .relaunch-utility").count()==0, "Workbook must not interrupt homepage journey"
     assert page.locator("footer .footer-workbook").count()==1, "Workbook footer link missing"
     assert page.locator("footer .footer-workbook").get_attribute("href").endswith(".pdf")
     assert page.locator("footer .footer-workbook").evaluate("el=>el.hasAttribute(\"download\")")
     assert page.locator(".aud-actions a.brief .bambu-line-arrow svg").count()==4
     if w<700:
      assert page.locator(".chapter-nav-pair:visible").count()==0, "Mobile should scroll without chapter buttons"
      assert page.locator(".aud-panel:not([hidden]) .aud-actions a").evaluate_all("links=>links.every(a=>{const r=a.getBoundingClientRect(),p=a.closest(\".aud-panel\").getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1&&r.height>=44&&a.scrollWidth<=a.clientWidth+1})"), "Mobile CTA fit"
     assert page.locator(".rev10-gallery img").evaluate_all("imgs=>imgs.every(i=>i.width>0 && i.height>0 && +i.getAttribute(\"width\")>0 && +i.getAttribute(\"height\")>0)")
     assert page.locator(".rev10-photo-dialog").count()==0
     g=page.locator(".cinematic-project:not([hidden]) .rev10-gallery")
     g.get_by_role("button",name="Next photograph").click(timeout=5000)
     assert g.locator(".count").inner_text()=="02 / 04"
     g.get_by_role("button",name="Expand photograph").click(timeout=5000)
     assert page.locator(".rev10-photo-dialog").evaluate("el=>el.open")
     dialog=page.locator(".rev10-photo-dialog")
     assert dialog.locator("p").inner_text().startswith("2 / 4")
     dialog.get_by_role("button",name="Next photograph").click(timeout=5000)
     assert dialog.locator("p").inner_text().startswith("3 / 4")
     dialog.press("ArrowLeft")
     assert dialog.locator("p").inner_text().startswith("2 / 4")
     if w in (390,1440):page.screenshot(path=str(OUT/f"{engine.name}-{w}-expanded.png"))
     dialog.locator("[data-close]").click(timeout=5000)
     assert g.get_by_role("button",name="Expand photograph").evaluate("el=>document.activeElement===el")
     assert g.locator(".count").inner_text()=="02 / 04"
     page.locator(".project-tabs button").nth(1).click(timeout=5000)
     assert page.locator(".cinematic-project:not([hidden]) .count").inner_text()=="01 / 03"
     for i in range(5):
      page.locator(".stage-tabs button").nth(i).click(timeout=5000)
      assert page.locator(".life-dot.active").count()==1
      assert page.locator(".life-dot").nth(i).evaluate("el=>el.classList.contains('active')")
     assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2")
     page.goto(origin+"/case-studies.html",wait_until="load")
     assert page.locator(".rev10-case-expand").count()==3
     page.locator(".rev10-case-expand").first.click(timeout=5000)
     assert page.locator(".rev10-photo-dialog").evaluate("el=>el.open")
     page.goto(origin+"/contact.html",wait_until="load")
     assert page.locator(".bambu-wayfinding__link").first.get_attribute("href")=="#project-brief"
     assert page.locator("#project-enquiry").is_hidden()
     assert page.locator("#project-brief").is_visible()
     assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2")
     assert not errors,errors
     print(engine.name,w,"PASS",flush=True)
    except Exception as e:
     failures.append(f"{engine.name} {w}: {type(e).__name__}: {e}\n{traceback.format_exc()}")
     page.screenshot(path=str(OUT/f"{engine.name}-{w}-failure.png"),animations="disabled")
     print(failures[-1],flush=True)
    page.close()
   browser.close()
finally:server.shutdown()
font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",20)
for w,cols,cell in [(390,3,390),(1440,2,760)]:
 paths=[OUT/f"chromium-{w}-{i+1}-{n}.png" for i,n in enumerate(names)]
 if all(p.exists() for p in paths):
  ims=[ImageOps.contain(Image.open(p).convert("RGB"),(cell,1600)) for p in paths]
  ht=max(i.height for i in ims)+46
  sheet=Image.new("RGB",(cols*(cell+18)+18,((len(ims)+cols-1)//cols)*ht+18),"#F4F5F3")
  d=ImageDraw.Draw(sheet)
  for i,im in enumerate(ims):
   x=18+i%cols*(cell+18);y=18+i//cols*ht;d.text((x,y),f"{i+1:02d} {names[i].upper()}",font=font,fill="#191B1F");sheet.paste(im,(x,y+28))
  sheet.save(OUT/f"rev10-{w}-homepage-review.png")
(OUT/"results.json").write_text(json.dumps({"failures":failures},indent=2))
assert not failures,failures
