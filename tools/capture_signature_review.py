"""Capture-only BAMBU Signature review, no production modifications.
Run from repository checkout. Uses real HTML, CSS, JavaScript, approved imagery and logo geometry.
"""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json, re, base64
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"signature-captures"
OUT.mkdir(exist_ok=True)
for folder in ["mobile","desktop","details"]:
 (OUT/folder).mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}"
CSS="\nhtml[data-palette-review]{--review-red: #AA4850;--review-dark:#191A1C;--review-graphite:#303236;--review-paper:#F5F4F0;--review-bronze:#BFB5A1;--review-blue:#00B9EB}\nhtml[data-palette-review] body{background:#F5F4F0!important}\nhtml[data-palette-review] body>header{background:#191A1C!important}\nhtml[data-palette-review] body footer.site-footer{background-color:#191A1C!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene]{--paper:#F5F4F0!important;--ink:#191A1C!important;--brand-line:#BFB5A1!important;--brand-petrol:#303236!important;--brand-terracotta:var(--review-red)!important;--brand-outline:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs){background:rgba(24,25,27,.94)!important;border-color:#bfb5a170!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button[aria-selected=true]{background:#303236!important;color:#F5F4F0!important;box-shadow:inset 0 0 0 1px #BFB5A1!important;border-color:transparent!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button[aria-selected=true]::after{background:#AA4850!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button:not([aria-selected=true]){color:#F5F4F0!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-actions a,.aud-actions a.brief,.feature-overlay .underlink,.opening-primary){background:#303236!important;box-shadow:inset 0 0 0 1px #BFB5A1!important;border-color:transparent!important;color:#F5F4F0!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-actions,.feature-overlay,.work-switch,.process-chapter) .arrow{color:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.kicker,.eyebrow){color:#D4CABC!important}\nhtml[data-palette-review] body main#main.bambu-home .chapter-nav-button{background:transparent!important;border-color:transparent!important;box-shadow:none!important;color:#F5F4F0!important}\nhtml[data-palette-review] body main#main.bambu-home .chapter-nav-button svg path{stroke:#F5F4F0!important}\nhtml[data-palette-review] body main#main.bambu-home > section.why-drawing .chapter-nav-button svg path{stroke:var(--review-red)!important}\nhtml[data-palette-review] body main#main.bambu-home > section.bambu-proof-strip.why-drawing{--why-paper:#F5F4F0!important;--why-ink:#191A1C!important;background:#F5F4F0!important;color:#191A1C!important}\nhtml[data-palette-review] body main#main.bambu-home > section.why-drawing #home-why-title::before{background:var(--review-red)!important}\nhtml[data-palette-review] body main#main.bambu-home > section.why-drawing .why-stat-number span{color:var(--review-red)!important}\nhtml[data-palette-review] body main#main.bambu-home > section.why-drawing .why-drawing-reason{border-color:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home > section.bambu-immersive > .bambu-hero-destinations > a.bambu-hero-destination:not(.bambu-hero-destination--contact) svg{color:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home > section.bambu-immersive > .bambu-hero-destinations > a.bambu-hero-destination--contact{background:#191A1C!important;border-color:#00B9EB!important;box-shadow:none!important}\nhtml[data-palette-review] body main#main.bambu-home > section.relaunch-utility{background:#F5F4F0!important;background-image:none!important}\nhtml[data-palette-review] body main#main.bambu-home > section.relaunch-utility .kicker{color:var(--review-red)!important}\nhtml[data-palette-review] body main#main.bambu-home > section.relaunch-utility a[href*=\"workbook\"]{color:#191A1C!important;text-decoration-color:var(--review-red)!important}\nhtml[data-palette-review] body:has(>main#main.bambu-home)>footer.site-footer.cinematic-home-footer .bambu-footer-invite__cta{background:#191A1C!important;box-shadow:none!important;border-color:#00B9EB!important}\nhtml[data-palette-review] body main#main:not(.bambu-home) :is(.kicker,.eyebrow,.section-kicker){color:var(--review-red)!important}\nhtml[data-palette-review] body main#main:not(.bambu-home) a.cta:not([href*=\"contact\"]){background:#303236!important;color:#F5F4F0!important;border-color:#BFB5A1!important;box-shadow:none!important}\nhtml[data-palette-review] body main#main:not(.bambu-home) a.cta[href*=\"contact\"]{background:#191A1C!important;color:#F5F4F0!important;border-color:#00B9EB!important;box-shadow:none!important}\nhtml[data-palette-review] body main#main.bambu-cs .bambu-cs-card{background:#F5F4F0!important;border-color:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-cs .bambu-cs-photo-arrow{background:#191A1C!important;border-color:#BFB5A1!important;color:#F5F4F0!important;box-shadow:none!important}\nhtml[data-palette-review] body main#main.bambu-cs .bambu-cs-project-thumbs button[aria-current=true]{border-color:var(--review-red)!important}\n\n/* Signature: preserve logo geometry and blue, recolour only the supporting metallic strokes.\n   Typography is a proposal: locally available high-contrast serif fallback, not final font licensing. */\nhtml[data-palette-review] body main#main :is(h1,h2):not(.kicker,.eyebrow,#home-why-title,.why-drawing-label,.bambu-cs-project-name){font-family:\"BAMBU Review Serif\",Georgia,\"Times New Roman\",serif!important;font-weight:400!important;letter-spacing:-.045em!important;line-height:1.09!important;text-transform:none!important}\nhtml[data-palette-review] body main#main.bambu-home #home-title,html[data-palette-review] body main#main.bambu-home .why-drawing-lead,html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.headline,h3.feature-title){font-family:\"BAMBU Review Serif\",Georgia,\"Times New Roman\",serif!important;font-weight:400!important;letter-spacing:-.04em!important}\nhtml[data-palette-review] body main#main.bambu-home #home-title .home-character{font-family:inherit!important;color:#CC737B!important;font-style:italic}\nhtml[data-palette-review] body main#main.bambu-home #home-title .home-welcome-prefix{font-family:\"BAMBU Manrope\",Manrope,Arial,sans-serif!important;font-style:normal!important}\nhtml[data-palette-review] body main#main.bambu-home .why-drawing-reason h3{font-family:\"BAMBU Review Serif\",Georgia,serif!important;font-weight:400!important}\nhtml[data-palette-review] body main#main.bambu-home .chapter-nav-button svg path{stroke:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home .bambu-hero-scroll svg{color:#BFB5A1!important;stroke:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home > section.why-drawing .chapter-nav-button svg path{stroke:#AA4850!important}\nhtml[data-palette-review] body main#main.bambu-home .bambu-hero-destinations #design-reveal .bambu-hero-range-wrap{--bambu-rail:#BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home .why-drawing-art::after{opacity:.92}\nhtml[data-palette-review] body main#main.bambu-home > section.relaunch-utility{background:#F5F4F0!important}\nhtml[data-palette-review] body footer.site-footer .bambu-footer-invite h2{font-family:\"BAMBU Review Serif\",Georgia,serif!important;font-weight:400!important;letter-spacing:-.035em!important}\nhtml[data-palette-review] body>header .bambu-menu-glyph{stroke:#BFB5A1!important;color:#BFB5A1!important}\nhtml[data-palette-review].bambu-navigation-ready body>header .masthead details.bambu-cross-current[open]>nav{background:#191A1C!important}\nhtml[data-palette-review].bambu-navigation-ready body>header .masthead details.bambu-cross-current[open]>nav [data-cross-row]{color:#F5F4F0!important;border-color:#BFB5A166!important;box-shadow:none!important;background-color:#303236!important}\nhtml[data-palette-review].bambu-navigation-ready body>header .masthead details.bambu-cross-current[open]>nav a.bambu-mobile-contact[data-cross-row]{border-color:#00B9EB!important;background:#191A1C!important}\nhtml[data-palette-review].bambu-navigation-ready body>header .masthead details.bambu-cross-current[open]>nav .menu-tile-light path{stroke:#BFB5A1!important}\nhtml[data-palette-review].bambu-navigation-ready body>header .masthead details.bambu-cross-current[open] .paired-menu-addresses strong{color:#BFB5A1!important}\nhtml[data-palette-review] body>header .desktop-nav :is(a,.nav-group-toggle):not(.nav-contact):is(:hover,:focus-visible){color:#BFB5A1!important}\nhtml[data-palette-review] body main#main:not(.bambu-home) :is(a.cta,button[type=submit],button.cta){border-radius:3px 14px 3px 10px!important;box-shadow:none!important}\nhtml[data-palette-review] body main#main :is(button,a):focus-visible{outline:2px solid #00B9EB!important;outline-offset:3px!important}\nhtml[data-palette-review] body main#main.bambu-home :is(.aud-actions a,.feature-overlay .underlink,.process-chapter>.underlink){border-radius:3px 14px 3px 10px!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] .aud-actions a.brief{background:#191A1C!important;box-shadow:inset 0 0 0 1px #00B9EB!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] .aud-actions a.brief .arrow{color:#00B9EB!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button:hover{background:#303236!important;box-shadow:inset 0 0 0 1px #BFB5A1!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button[aria-selected=true]::after{background:#AA4850!important}\nhtml[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button[aria-selected=true]{background:#303236!important;box-shadow:inset 0 0 0 1px #BFB5A1!important}\nhtml[data-palette-review] body main#main :is(.bambu-cs-project-thumbs button[aria-current=true]){border-color:#AA4850!important}\n"
# Restrained global legacy colour replacement; preserve cyan in brand assets and meaningful primary actions.
MAPPING="""()=>{
 const pairs=[['#1f1f21','#191a1c'],['#f4f3ee','#f5f4f0'],['#f4f1e9','#f5f4f0'],['#b89b68','#bfb5a1'],['#d1b481','#bfb5a1'],['#a7472d','#aa4850'],['#d66a4a','#aa4850'],['#a24632','#aa4850'],['#243236','#303236'],['#204c50','#303236']];
 const pattern=new RegExp(pairs.map(p=>p[0]).join('|'),'gi'),map=Object.fromEntries(pairs);
 function visit(rules){for(const r of rules||[]){if(r.style){for(const n of Array.from(r.style)){if(!/color|background|border|shadow|fill|stroke|^--/.test(n))continue;const v=r.style.getPropertyValue(n);if(v.includes('url('))continue;const next=v.replace(pattern,m=>map[m.toLowerCase()]);if(next!==v)r.style.setProperty(n,next,r.style.getPropertyPriority(n));}}if(r.cssRules)visit(r.cssRules)}}
 for(const sheet of document.styleSheets){try{visit(sheet.cssRules)}catch(e){}}
 document.documentElement.dataset.paletteReview='true';
}"""
# Include every public sitemap route and the accessible legal page. Exclude legacy aliases/private experiments.
slugs=[urlparse(u).path.strip("/") or "index" for u in re.findall(r"<loc>(.*?)</loc>",(ROOT/"sitemap.xml").read_text())]
slugs=list(dict.fromkeys(slugs+["privacy"]))
selectors=[".relaunch-hero","#bambu-approach",".why-drawing","[aria-labelledby=home-experience-title]","#home-process-entry",".relaunch-utility"]
names=["01-opening","02-who-we-work-with","03-why-bambu","04-our-work","05-how-we-work","06-workbook-footer"]
manifest={"source":"c3da6abf3dbef642cdfa9553bc38f51589ff85b6","mode":"actual browser captures with temporary CSS, no deployment","pages":slugs,"captures":[],"warnings":[],"font":"Bodoni Moda candidate with Manrope; fallback Liberation Serif only if unavailable; not approved"}
# Use installed serif as a reproducible editorial stand-in, not a final typeface selection.
font=Path("/tmp/bambu-bodoni-review.ttf")
if not font.exists():font=Path("/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf")
if not font.exists():font=Path("/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf")
if font.exists():
 CSS="@font-face{font-family:'BAMBU Review Serif';src:url(data:font/ttf;base64,"+base64.b64encode(font.read_bytes()).decode()+") format('truetype');font-weight:100 900;font-display:swap}\n"+CSS
logo=(ROOT/"assets/brand/bambu-a1-primary.svg").read_text().replace("#B89B68","#BFB5A1")
logo_uri="data:image/svg+xml;base64,"+base64.b64encode(logo.encode()).decode()
def final_type_and_menu(page):
 # Apply selected headline styles directly, overriding the legacy !important selectors without editing source.
 page.evaluate("""()=>{const serif='"BAMBU Review Serif", Georgia, serif';
 const selectors='main h1,main h2,main .why-drawing-lead,main .why-drawing-reason h3,main .headline,main .feature-title,main .chapter-title,main .project-title,main .aud-title,footer #bambu-footer-invite-title';
 for(const e of document.querySelectorAll(selectors)){
 if(e.matches('.kicker,.eyebrow,.section-kicker,.why-drawing-label,#home-why-title')||e.closest('form,button,[role=tab],nav,dialog'))continue;
 e.style.setProperty('font-family',serif,'important');e.style.setProperty('font-weight','500','important');e.style.setProperty('letter-spacing','-.035em','important');
 for(const s of e.querySelectorAll('span,strong,em')){if(s.matches('.home-welcome-prefix,.home-title-accessible')||s.closest('.home-welcome-prefix'))continue;s.style.setProperty('font-family',serif,'important');s.style.setProperty('font-weight','500','important');}
 }
 const w=document.querySelector('#home-title .home-character');if(w){w.style.setProperty('color','#CC737B','important');w.style.setProperty('font-style','italic','important')}
 for(const p of document.querySelectorAll('header .bambu-menu-glyph path,header .bambu-menu-glyph line'))p.style.setProperty('stroke','#BFB5A1','important');
 }""")
 page.evaluate("document.fonts.ready")
def add_review(page):
 page.evaluate(MAPPING)
 page.add_style_tag(content=CSS)
 page.evaluate("""uri=>{for(const img of document.querySelectorAll('img.unified-wordmark,.cinematic-footer-logo')){if(img.closest('picture')){for(const s of img.closest('picture').querySelectorAll('source'))s.removeAttribute('srcset')}img.removeAttribute('srcset');img.src=uri}}""",logo_uri)
 page.evaluate("document.fonts.ready")
 final_type_and_menu(page)
 page.evaluate("""()=>{for(const i of document.images)i.loading='eager'}""")
 page.wait_for_timeout(180)
def shot(page,path,full=False):
 page.screenshot(path=str(OUT/path),full_page=full,animations="disabled",timeout=30000)
 manifest["captures"].append({"file":str(path),"url":page.url.replace(origin,""),"full_page":full})
def load(page,slug):
 page.goto(origin+"/"+slug+".html",wait_until="load",timeout=25000)
 page.evaluate("document.fonts.ready")
 try:
  reject=page.get_by_role("button",name="Reject optional",exact=True)
  if reject.count() and reject.first.is_visible():reject.first.click(timeout=1500)
 except Exception:pass
 if slug=="index":page.wait_for_timeout(650)
 add_review(page)
 page.evaluate("scrollTo({top:0,behavior:'instant'})")
 page.wait_for_timeout(120)
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch()
  for width,height,folder in [(390,844,"mobile"),(1440,900,"desktop")]:
   page=browser.new_page(viewport={"width":width,"height":height},device_scale_factor=1 if width>700 else 2,reduced_motion="reduce",is_mobile=width<700,has_touch=width<700)
   page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin) or r.request.url.startswith("data:") else r.abort())
   for idx,slug in enumerate(slugs,1):
    if not (ROOT/(slug+".html")).exists():
     manifest["warnings"].append("Missing route file: "+slug);continue
    try:
     load(page,slug)
     shot(page,Path(folder)/f"{idx:02d}-{slug}.png",True)
     if slug=="index":
      for i,(sel,name) in enumerate(zip(selectors,names)):
       page.evaluate("scrollTo({top:0,behavior:'instant'})") if i==0 else page.locator(sel).evaluate("el=>scrollTo({top:Math.round(el.getBoundingClientRect().top+scrollY),behavior:'instant'})")
       page.wait_for_timeout(200)
       shot(page,Path("details")/f"{folder}-home-{name}.png")
      # capture real expanded menu and desktop drop-down without changing its structure
      page.evaluate("scrollTo({top:0,behavior:'instant'})")
      page.wait_for_timeout(200)
      if width<700:
       page.locator("header .mobile-nav>summary").click(timeout=5000)
       page.wait_for_timeout(600)
       final_type_and_menu(page)
       shot(page,Path("details")/"mobile-menu-open.png")
       page.keyboard.press("Escape")
      else:
       shot(page,Path("details")/"desktop-menu-closed.png")
       toggle=page.locator("header .nav-group-toggle").first
       if toggle.count() and toggle.is_visible():
        try:
         toggle.click(timeout=4000);page.wait_for_timeout(350);shot(page,Path("details")/"desktop-menu-expanded.png")
        except Exception as exc:manifest["warnings"].append("Desktop menu expanded: "+str(exc)[:180])
     print(folder,idx,slug,"OK",flush=True)
    except Exception as exc:
     manifest["warnings"].append(folder+" "+slug+": "+str(exc)[:220])
     print(folder,slug,"ERROR",str(exc)[:220],flush=True)
   page.close()
  # A true browser rendered component sheet for the proposed system, clearly separate from page screenshots.
  page=browser.new_page(viewport={"width":1100,"height":980},device_scale_factor=1)
  swatches=[("Architectural black","#191A1C"),("Graphite","#303236"),("Gallery white","#F5F4F0"),("Mineral concrete","#CED0D1"),("Satin champagne","#BFB5A1"),("Architectural crimson","#AA4850"),("Signature cyan","#00B9EB")]
  sw="".join(f'<div><i style="background:{v}"></i><b>{n}</b><small>{v}</small></div>' for n,v in swatches)
  page.set_content("""<!doctype html><html><head><meta charset=utf-8><style>body{margin:0;background:#F5F4F0;color:#191A1C;font:16px Arial,sans-serif;padding:40px;box-sizing:border-box}h1{font:42px Georgia,serif;margin:14px 0}h2{font:26px Georgia,serif;margin:12px 0}.swatches{display:grid;grid-template-columns:repeat(7,1fr);gap:10px;margin:25px 0 35px}.swatches i{height:70px;display:block;border:1px solid #ccc}.swatches b,.swatches small{display:block;font-size:13px;margin-top:7px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.panel{padding:26px;border:1px solid #CED0D1}.dark{background:#191A1C;color:#F5F4F0}.light{background:#fff;color:#191A1C}button{display:flex;justify-content:space-between;align-items:center;width:100%;height:48px;margin:11px 0;padding:0 16px;border:1px solid #BFB5A1;border-radius:3px 14px 3px 10px;font:600 12px Arial;letter-spacing:.07em;cursor:pointer}.dark button{color:#F5F4F0;background:#303236}.light button{color:#191A1C;background:transparent}button.primary{border-color:#00B9EB}button.statement{background:#AA4850;color:white;border-color:#AA4850}button:hover,.hover{box-shadow:inset 0 -2px #BFB5A1}.focus{outline:2px solid #00B9EB;outline-offset:3px}.disabled{opacity:.4}.tabs{display:flex;gap:5px}.tabs button{justify-content:center;letter-spacing:0;padding:4px}.tabs button:first-child{box-shadow:inset 0 -2px #AA4850;border-color:#BFB5A1}.arrow{font-size:26px;color:#BFB5A1;text-align:right}.light .arrow{color:#AA4850}p{font-size:13px;line-height:1.5}</style></head><body><p>BAMBU SIGNATURE / PRIVATE DESIGN REVIEW</p><h1>Colour, typography and interaction</h1><p>Existing blue, a cooler architectural palette and restrained metallic detail. Proposed button hierarchy, not a replacement for page content.</p><div class=swatches>"""+sw+"""</div><div class=grid>"""+''.join(f'<div class="panel {theme}"><h2>{title}</h2><button class=primary>GET IN TOUCH <span>→</span></button><button>EXPLORE OUR SERVICES <span>→</span></button><button class=statement>EDITORIAL FEATURE <span>→</span></button><button class=hover>HOVER / ACTIVE <span>→</span></button><button class=focus>KEYBOARD FOCUS <span>→</span></button><button class=disabled disabled>DISABLED <span>→</span></button><div class=tabs><button>OCCUPIERS</button><button>LANDLORDS</button><button>AGENTS</button></div><div class=arrow>↓</div></div>' for theme,title in [('dark','Dark photographic surfaces'),('light','Light editorial surfaces')])+"""</div></body></html>""")
  shot(page,Path("details")/"colour-and-button-system.png",True)
  browser.close()
finally:
 server.shutdown()
(OUT/"manifest.json").write_text(json.dumps(manifest,indent=2))
print("CAPTURES",len(manifest["captures"]),"WARNINGS",json.dumps(manifest["warnings"]),flush=True)
