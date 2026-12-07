"""Review only: render real production pages with London Modernism palette overrides.
Never publish these CSS treatments or change source page markup.
"""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import json
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"audience-captures"/"london-modernism"
OUT.mkdir(parents=True,exist_ok=True)
REDS={"01-oxide":"#A33F32","02-vermilion":"#BC4935","03-carmine":"#85343E"}
BASE=ROOT
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}"
# Explicit targeted control overrides, with actual source layouts, images, and logos left in place.
CSS="""
html[data-palette-review]{--review-red: RED;--review-dark:#18191B;--review-graphite:#303236;--review-paper:#F5F4F0;--review-bronze:#B89B68;--review-blue:#00B9EB}
html[data-palette-review] body{background:#F5F4F0!important}
html[data-palette-review] body>header{background:#18191B!important}
html[data-palette-review] body footer.site-footer{background-color:#18191B!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene]{--paper:#F5F4F0!important;--ink:#18191B!important;--brand-line:#B89B68!important;--brand-petrol:#303236!important;--brand-terracotta:var(--review-red)!important;--brand-outline:#B89B68!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs){background:rgba(24,25,27,.94)!important;border-color:#b89b6870!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button[aria-selected=true]{background:var(--review-red)!important;color:#fff!important;box-shadow:none!important;border-color:transparent!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button[aria-selected=true]::after{background:#B89B68!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-tabs,.project-tabs,.stage-tabs) button:not([aria-selected=true]){color:#F5F4F0!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-actions a,.aud-actions a.brief,.feature-overlay .underlink,.opening-primary){background:#303236!important;box-shadow:inset 0 0 0 1px #B89B68!important;border-color:transparent!important;color:#F5F4F0!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.aud-actions,.feature-overlay,.work-switch,.process-chapter) .arrow{color:#B89B68!important}
html[data-palette-review] body main#main.bambu-home [data-home-scene][data-home-scene][data-home-scene] :is(.kicker,.eyebrow){color:#D3B98A!important}
html[data-palette-review] body main#main.bambu-home .chapter-nav-button{background:transparent!important;border-color:transparent!important;box-shadow:none!important;color:#F5F4F0!important}
html[data-palette-review] body main#main.bambu-home .chapter-nav-button svg path{stroke:#F5F4F0!important}
html[data-palette-review] body main#main.bambu-home > section.why-drawing .chapter-nav-button svg path{stroke:var(--review-red)!important}
html[data-palette-review] body main#main.bambu-home > section.bambu-proof-strip.why-drawing{--why-paper:#F5F4F0!important;--why-ink:#18191B!important;background:#F5F4F0!important;color:#18191B!important}
html[data-palette-review] body main#main.bambu-home > section.why-drawing #home-why-title::before{background:var(--review-red)!important}
html[data-palette-review] body main#main.bambu-home > section.why-drawing .why-stat-number span{color:var(--review-red)!important}
html[data-palette-review] body main#main.bambu-home > section.why-drawing .why-drawing-reason{border-color:#B89B68!important}
html[data-palette-review] body main#main.bambu-home > section.bambu-immersive > .bambu-hero-destinations > a.bambu-hero-destination:not(.bambu-hero-destination--contact) svg{color:#B89B68!important}
html[data-palette-review] body main#main.bambu-home > section.bambu-immersive > .bambu-hero-destinations > a.bambu-hero-destination--contact{background:#18191B!important;border-color:#00B9EB!important;box-shadow:none!important}
html[data-palette-review] body main#main.bambu-home > section.relaunch-utility{background:#C9C9C4!important;background-image:none!important}
html[data-palette-review] body main#main.bambu-home > section.relaunch-utility .kicker{color:var(--review-red)!important}
html[data-palette-review] body main#main.bambu-home > section.relaunch-utility a[href*="workbook"]{color:#18191B!important;text-decoration-color:var(--review-red)!important}
html[data-palette-review] body:has(>main#main.bambu-home)>footer.site-footer.cinematic-home-footer .bambu-footer-invite__cta{background:#18191B!important;box-shadow:none!important;border-color:#00B9EB!important}
html[data-palette-review] body main#main:not(.bambu-home) :is(.kicker,.eyebrow,.section-kicker){color:var(--review-red)!important}
html[data-palette-review] body main#main:not(.bambu-home) a.cta:not([href*="contact"]){background:#303236!important;color:#F5F4F0!important;border-color:#B89B68!important;box-shadow:none!important}
html[data-palette-review] body main#main:not(.bambu-home) a.cta[href*="contact"]{background:#18191B!important;color:#F5F4F0!important;border-color:#00B9EB!important;box-shadow:none!important}
html[data-palette-review] body main#main.bambu-cs .bambu-cs-card{background:#F5F4F0!important;border-color:#B89B68!important}
html[data-palette-review] body main#main.bambu-cs .bambu-cs-photo-arrow{background:#18191B!important;border-color:#B89B68!important;color:#F5F4F0!important;box-shadow:none!important}
html[data-palette-review] body main#main.bambu-cs .bambu-cs-project-thumbs button[aria-current=true]{border-color:var(--review-red)!important}
"""
MAPPING="""red=>{
 const pairs=[['#1f1f21','#18191b'],['#f4f3ee','#f5f4f0'],['#f4f1e9','#f5f4f0'],['#a7472d',red],['#d66a4a',red],['#a24632',red],['#243236','#303236'],['#204c50','#303236']];
 const pattern=new RegExp(pairs.map(p=>p[0]).join('|'),'gi');
 const map=Object.fromEntries(pairs);
 function visit(rules){for(const r of rules||[]){if(r.style){for(const name of Array.from(r.style)){if(!/color|background|border|shadow|fill|stroke|^--/.test(name))continue;const value=r.style.getPropertyValue(name);if(value.includes('url('))continue;const next=value.replace(pattern,m=>map[m.toLowerCase()]);if(value!==next)r.style.setProperty(name,next,r.style.getPropertyPriority(name));}}if(r.cssRules)visit(r.cssRules)}}
 for(const sheet of document.styleSheets){try{visit(sheet.cssRules)}catch(e){}}
 document.documentElement.dataset.paletteReview='true';
}"""
sections=[".relaunch-hero","#bambu-approach",".why-drawing","[aria-labelledby=home-experience-title]","#home-process-entry",".relaunch-utility"]
names=["01-opening","02-who-we-work-with","03-why-bambu","04-our-work","05-how-we-work","06-workbook-footer"]
secondary=["about","services","approach","case-studies","contact","tenants","landlords","agents","operators","furniture-partnership","journal"]
manifest=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch()
  for variant,red in REDS.items():
   for w,h in [(390,844),(1440,900)]:
    # Three full homepage comparisons at phone size; desktop for all three.
    page=browser.new_page(viewport={"width":w,"height":h},device_scale_factor=2 if w<700 else 1,reduced_motion="reduce",is_mobile=w<700,has_touch=w<700)
    page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(origin) else route.abort())
    def load(path):
     page.goto(origin+"/"+path+".html",wait_until="load")
     page.evaluate("document.fonts.ready")
     page.wait_for_timeout(600)
     page.evaluate(MAPPING,red)
     page.add_style_tag(content=CSS.replace("RED",red))
     page.wait_for_timeout(80)
    def capture(name):
     file=f"{variant}-{w}-{name}.png"
     page.screenshot(path=str(OUT/file),animations="disabled")
     manifest.append({"file":file,"variant":variant,"width":w,"height":h})
    load("index")
    for idx,(sel,name) in enumerate(zip(sections,names)):
     if idx==0:page.evaluate("scrollTo({top:0,behavior:'instant'})")
     else:page.locator(sel).evaluate("el=>scrollTo({top:Math.round(el.getBoundingClientRect().top+scrollY),behavior:'instant'})")
     page.wait_for_timeout(220)
     capture(name)
    if variant=="01-oxide":
     for slug in secondary:
      if not (ROOT/(slug+".html")).exists():continue
      load(slug)
      page.evaluate("scrollTo({top:0,behavior:'instant'})")
      page.wait_for_timeout(120)
      capture("page-"+slug)
    page.close()
  browser.close()
finally:
 server.shutdown()
(OUT/"manifest.json").write_text(json.dumps({"source":"c3da6abf3dbef642cdfa9553bc38f51589ff85b6","mode":"actual browser screenshots with review-only CSS; not deployed","images":manifest},indent=2))
print("Palette review captures:",len(manifest),flush=True)
