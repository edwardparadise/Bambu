"""Design-only prototypes based on the current BAMBU source and existing image assets."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from html import escape
import re,json,base64
from playwright.sync_api import sync_playwright
from PIL import Image,ImageOps,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"option-review";OUT.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
home=(ROOT/"index.html").read_text()
case=(ROOT/"case-studies.html").read_text()
# Original text, links and photo inventory, not synthetic project evidence.
from bs4 import BeautifulSoup as BS
h=BS(home,"html.parser");c=BS(case,"html.parser")
aud=[]
for p in h.select(".aud-panel"):
 k=p["data-audience-panel"];img=h.select_one(f'[data-audience-photo="{k}"]')["src"];ps=p.select("p")
 aud.append(dict(name=p.h3.get_text(),short={"occupier":"Occupiers","landlord":"Landlords","operator":"Operators","agent":"Agents"}[k],kicker=ps[0].get_text(),copy=ps[1].get_text(),img=img,links=[dict(text=a.get_text(strip=True).replace("↗",""),url=a["href"]) for a in p.select("a")]))
projects=[]
for p in c.select("article.bambu-cs-card"):
 projects.append(dict(name=p.select_one("h2").get_text(),meta=p.select_one(".bambu-cs-card__meta").get_text(),desc=p.select_one(".bambu-cs-card__description").get_text(),facts=p.select_one(".bambu-cs-card__facts").get_text(),credit=p.select_one(".bambu-cs-photo-credit").get_text() if p.select_one(".bambu-cs-photo-credit") else "Selected experience from previous roles.",photos=[dict(src="/"+im["src"].lstrip("/"),alt=im["alt"]) for im in p.select(".bambu-cs-photo img")],id=p["id"]))
logo=(ROOT/"assets/brand/bambu-a1-primary.svg").read_text().replace("#B89B68","#BFB5A1")
# Font in repository is used only in rendering; no fonts included in deliverable.
font=Path("/tmp/bambu-bodoni-review.ttf")
fontcss="@font-face{font-family:Editorial;src:url(data:font/ttf;base64,"+base64.b64encode(font.read_bytes()).decode()+");font-weight:100 900;}" if font.exists() else ""
CSS=fontcss+"""
@font-face{font-family:Manrope;src:url('/assets/brand/manrope-bambu.woff')}*{box-sizing:border-box}body{margin:0;background:#191A1C;color:#F5F4F0;font:16px Manrope,Arial,sans-serif;--metal:#BFB5A1;--red:#AA4850;--blue:#00B9EB;--paper:#F5F4F0}button,a{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid #00B9EB;outline-offset:4px}h1,h2,h3,p{margin:0}h1,h2,h3{font-family:Editorial,Georgia,serif;font-weight:500;letter-spacing:-.04em;line-height:1.02}h1{font-size:clamp(38px,4.4vw,66px)}h2{font-size:clamp(36px,4vw,61px)}h3{font-size:clamp(26px,3vw,43px)}p{line-height:1.5}img{max-width:100%;display:block}header{display:flex;align-items:center;justify-content:space-between;padding:18px 4%;border-bottom:1px solid #bfb5a166;height:94px;background:#191A1C}.brand{width:185px}.brand svg{display:block;width:100%;height:auto}.index{font-size:11px;letter-spacing:.17em;color:var(--metal);text-transform:uppercase}.wrap{padding:32px 4%;max-width:1600px;margin:auto}.heading{display:flex;gap:25px;align-items:end;justify-content:space-between;margin-bottom:24px}.heading p{max-width:480px;color:#d9d8d4;font-size:15px}.eyebrow{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:var(--metal);margin:0 0 12px}.tabs{display:flex;gap:5px;margin:0 0 18px;flex-wrap:wrap}.tabs button{flex:1;min-height:44px;border:1px solid #77756d;background:#303236;padding:8px 12px;font-size:13px;border-radius:3px 13px 3px 9px}.tabs button[aria-selected=true]{border-color:var(--metal);box-shadow:inset 0 -2px var(--red);background:#191A1C}.action{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:54px;padding:12px 17px;text-decoration:none;border:1px solid var(--metal);border-radius:3px 14px 3px 10px;color:var(--paper);background:#303236;font-size:14px}.action.primary{border-color:var(--blue);background:#191A1C}.action span{font-size:23px;color:var(--metal)}.action.primary span{color:var(--blue)}.actions{display:grid;gap:10px;margin-top:22px}.action:hover{box-shadow:inset 0 -2px var(--metal)}.small{font-size:12px;color:#c6c5bf}.down{font-size:28px;color:var(--metal);text-align:right;margin-top:16px}.aud-split{display:grid;grid-template-columns:36% 64%;height:610px;overflow:hidden;border:1px solid #bfb5a144}.aud-copy{padding:32px;display:flex;flex-direction:column;justify-content:center;gap:15px}.aud-copy .actions{margin-top:10px}.photo{width:100%;height:100%;object-fit:cover}.aud-split .photo{object-position:50% 52%}.aud-film{position:relative;min-height:610px;isolation:isolate;overflow:hidden}.aud-film>.photo{position:absolute;inset:0;z-index:-1}.aud-film .aud-copy{background:#191a1cf2;max-width:410px;position:absolute;bottom:22px;left:22px;padding:24px;border:1px solid #bfb5a166}.directory{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.directory button{position:relative;padding:0;overflow:hidden;border:1px solid #77756d;background:#303236;height:280px;cursor:pointer}.directory button img{height:100%;width:100%;object-fit:cover}.directory button span{position:absolute;bottom:0;left:0;right:0;background:#191a1ce8;padding:14px;text-align:left}.directory button[aria-selected=true]{outline:2px solid var(--metal);outline-offset:2px}.aud-detail{display:grid;grid-template-columns:1.4fr 1fr;gap:32px;margin-top:24px;padding:24px;border-top:1px solid #bfb5a166}.aud-detail h3{margin-bottom:10px}.aud-detail .actions{margin:0}.gallery{position:relative;min-width:0;background:#242527}.gallery-image{width:100%;height:100%;object-fit:contain}.frame{position:relative;height:490px;background:#252729;overflow:hidden}.frame.cover .gallery-image{object-fit:cover}.nav{position:absolute;top:50%;transform:translateY(-50%);border:1px solid #bfb5a188;background:#191a1cd9;color:white;width:46px;height:46px;font-size:24px;border-radius:3px 12px 3px 8px}.prev{left:12px}.next{right:12px}.expand{position:absolute;right:12px;bottom:12px;border:1px solid #bfb5a188;background:#191a1ce8;padding:10px 13px;font-size:12px}.gallery-meta{display:flex;justify-content:space-between;gap:12px;align-items:center;margin:12px 0;color:#ddd;font-size:12px}.thumbs{display:flex;gap:8px;overflow:auto}.thumbs button{width:76px;height:58px;padding:0;border:1px solid transparent;background:transparent}.thumbs button[aria-selected=true]{border:2px solid #BFB5A1}.thumbs img{width:100%;height:100%;object-fit:cover}.case-split{display:grid;grid-template-columns:64% 36%;gap:0}.project-copy{padding:32px;display:flex;flex-direction:column;justify-content:center;gap:15px;background:#303236}.project-copy h3{margin:0}.case-split .frame{height:480px}.project-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.project-card{border:1px solid #bfb5a166;background:#303236;padding:0;text-align:left;cursor:pointer}.project-card img{height:300px;width:100%;object-fit:cover}.project-card .info{padding:18px;display:grid;gap:10px}.project-card h3{font-size:32px}.project-card .info p{font-size:13px}.project-card .info .small{font-size:11px}.case-cinematic .frame{height:510px}.case-cinematic .caption{display:grid;grid-template-columns:1fr 1fr;gap:28px;padding:20px 0}.case-cinematic .caption h3{margin-bottom:12px}.diptych{display:grid;grid-template-columns:1fr 1fr;height:490px;gap:12px}.diptych img{width:100%;height:100%;object-fit:contain;background:#252729}.photo-page .frame{height:540px}.photo-page .diptych{height:540px}.photo-page .heading p{max-width:430px}.button-demo{min-height:630px;display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center}.button-panel{padding:40px;border:1px solid #bfb5a155;display:grid;gap:20px}.button-panel.light{background:#F5F4F0;color:#191A1C}.button-panel.light .action:not(.primary){color:#191A1C;background:transparent}.cut{border-radius:0;clip-path:polygon(0 0,100% 0,94% 100%,0 100%);padding-right:35px;background:#303236;position:relative}.cut:after{content:"";position:absolute;right:12px;top:-10px;height:78px;border-right:1px solid var(--metal);transform:rotate(24deg)}.editorial{background:none!important;border:0;border-bottom:1px solid var(--metal);border-radius:0;padding-inline:0}.editorial span{transition:transform .2s}.editorial:hover span{transform:translateX(8px)}.destination{min-height:76px;padding:14px 16px;gap:18px}.destination span{display:grid;place-items:center;width:58px;align-self:stretch;border-left:1px solid #bfb5a166}.destination small{display:block;font-size:10px;letter-spacing:.13em;margin-bottom:5px;color:var(--metal)}.light .destination small{color:#67635a}dialog{width:min(96vw,1100px);max-width:none;background:#191A1C;color:#F5F4F0;border:1px solid var(--metal);padding:18px}dialog::backdrop{background:#000c}dialog .frame{height:70vh}dialog .close{float:right;background:none;color:white;border:1px solid #777;padding:7px 12px;margin-bottom:10px}dialog h2{font-size:32px;margin-bottom:12px}
@media(max-width:700px){header{height:69px;padding:12px 18px}.brand{width:130px}.index{font-size:8px}.wrap{padding:22px 18px}.heading{display:block;margin-bottom:18px}.heading h1{font-size:42px}.heading p{font-size:14px;margin-top:12px}.tabs{gap:4px;margin-bottom:14px}.tabs button{font-size:10px;padding:5px 4px;min-height:42px}.aud-split{grid-template-columns:1fr;height:auto}.aud-split .photo{height:300px;order:-1}.aud-copy{padding:19px;gap:12px}.aud-copy h2{font-size:36px}.aud-copy p{font-size:14px}.aud-film{min-height:560px}.aud-film .aud-copy{left:10px;right:10px;bottom:10px;max-width:none;padding:16px}.aud-film .photo{object-position:center 25%}.actions{margin-top:8px}.action{font-size:12px;min-height:48px;padding:9px 12px}.directory{grid-template-columns:1fr 1fr;gap:8px}.directory button{height:156px}.directory button span{font-size:12px;padding:10px}.aud-detail{display:block;padding:15px 0;margin-top:18px}.aud-detail h3{font-size:30px}.aud-detail p{font-size:14px}.aud-detail .actions{margin-top:15px}.case-split{display:block}.case-split .frame,.frame,.photo-page .frame{height:360px}.project-copy{padding:18px;gap:9px}.project-copy p{font-size:14px}.case-cinematic .frame{height:420px}.case-cinematic .caption{display:block;padding:15px 0}.case-cinematic .caption p{font-size:14px}.case-cinematic .caption .action{margin-top:12px}.project-cards{grid-template-columns:1fr;gap:14px}.project-card img{height:235px}.project-card .info{padding:14px}.project-card h3{font-size:30px}.diptych,.photo-page .diptych{height:420px;grid-template-columns:1fr 1fr;gap:6px}.thumbs button{width:56px;height:45px}.gallery-meta{font-size:10px}.button-demo{grid-template-columns:1fr;min-height:0}.button-panel{padding:22px}.destination{min-height:64px}.down{margin-top:8px}.nav{width:44px;height:44px}}
"""
data=json.dumps({"aud":aud,"projects":projects},ensure_ascii=False)
JS="""
const {aud,projects}=DATA;let ai=0,pi=0,fi=0;let kind=KIND,variant=VARIANT;
const q=s=>document.querySelector(s),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const title={buttons:'Desktop action system',audience:'Who we work with',cases:'Some of our work',photos:'Photography presentation'}[kind];
const names={buttons:['Architectural cut','Editorial action','Interactive destination'],audience:['Architectural split','Cinematic editorial','Four photographic destinations'],cases:['Editorial master–detail','Project collection','Cinematic project gallery'],photos:['Original proportions','Immersive full bleed','Architectural diptych']}[kind];
function action(text,cls='',href='#'){return '<a class="action '+cls+'" href="'+esc(href)+'">'+esc(text)+'<span aria-hidden=true>↗</span></a>'}
function tabs(items,active,fn){return '<div class=tabs role=tablist>'+items.map((n,i)=>'<button role=tab aria-selected="'+(i===active)+'" onclick="'+fn+'('+i+')">'+esc(n)+'</button>').join('')+'</div>'}
function head(t,p){return '<div class=heading><h1>'+t+'</h1><p>'+p+'</p></div>'}
function chooseA(i){ai=i;render()}function chooseP(i){pi=i;fi=0;render()}function photo(i){fi=(i+projects[pi].photos.length)%projects[pi].photos.length;render();if(q('dialog').open)dialogContent()}
function arrows(){return '<button class="nav prev" aria-label="Previous photograph" onclick="photo(fi-1)">←</button><button class="nav next" aria-label="Next photograph" onclick="photo(fi+1)">→</button><button class=expand onclick="openGallery()">Expand photograph ↗</button>'}
function thumbs(p){return '<div class=gallery-meta><span>'+esc(p.photos[fi].alt)+'</span><span>'+String(fi+1).padStart(2,'0')+' / '+String(p.photos.length).padStart(2,'0')+'</span></div><div class=thumbs>'+p.photos.map((im,i)=>'<button aria-label="Photograph '+(i+1)+'" aria-selected="'+(i===fi)+'" onclick="photo('+i+')"><img src="'+esc(im.src)+'" alt=""></button>').join('')+'</div>'}
function frame(p,cover=false){let im=p.photos[fi];return '<div class="frame '+(cover?'cover':'')+'" data-swipe><img class=gallery-image src="'+esc(im.src)+'" alt="'+esc(im.alt)+'">'+arrows()+'</div>'}
function info(p){return '<p class=eyebrow>'+esc(p.meta)+'</p><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><p class=small>'+esc(p.facts)+'</p><p class=small>'+esc(p.credit)+'</p>'}
function openGallery(){dialogContent();q('dialog').showModal()}function dialogContent(){let p=projects[pi];q('#dialog-body').innerHTML='<h2>'+esc(p.name)+'</h2>'+frame(p)+thumbs(p);wire()}
function openProject(i){pi=i;fi=0;openGallery()}
function wire(){for(const el of document.querySelectorAll('[data-swipe]')){if(el.dataset.wired)return;el.dataset.wired=1;let x,y;el.style.touchAction='pan-y';el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x=e.clientX;y=e.clientY});el.addEventListener('pointerup',e=>{if(x==null)return;let dx=e.clientX-x,dy=e.clientY-y;x=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)photo(fi+(dx<0?1:-1))});el.addEventListener('pointercancel',()=>x=null)}}
function render(){let p=projects[pi],a=aud[ai],out='';
if(kind==='buttons'){let cl=['cut','editorial','destination'][variant];out=head(title,'Same design language, deliberately larger desktop proportions. Cyan is used for the priority action only.')+'<div class=button-demo>'+['dark','light'].map(t=>'<div class="button-panel '+t+'"><p class=eyebrow>'+t+' surface</p><h2>Every detail.<br>Every decision.</h2>'+[['Get in touch','primary'],['Explore our services',''],['View project','']].map(([s,k])=>'<a href="#" class="action '+cl+' '+k+'"><div>'+(variant===2?'<small>'+(['Get in touch'].includes(s)?'YOUR NEXT WORKPLACE':'OUR EXPERTISE')+'</small>':'')+s+'</div><span>→</span></a>').join('')+'</div>').join('')+'</div>'}
if(kind==='audience'){let copy='<p class=eyebrow>'+esc(a.kicker)+'</p><h2>'+esc(a.name)+'</h2><p>'+esc(a.copy)+'</p>',actions='<div class=actions>'+a.links.map((l,i)=>action(l.text,i===0?'primary':'',l.url)).join('')+'</div>';out=head(title,'Whether you’re staying, moving or getting a space ready to let, we help you make the big decisions early.');
if(variant===2)out+='<div class=directory>'+aud.map((v,i)=>'<button aria-selected="'+(i===ai)+'" onclick="chooseA('+i+')"><img src="'+esc(v.img)+'" alt=""><span>'+esc(v.short)+'　↗</span></button>').join('')+'</div><div class=aud-detail><div>'+copy+'</div>'+actions+'</div>';
else out+=tabs(aud.map(v=>v.short),ai,'chooseA')+'<div class="'+(variant===0?'aud-split':'aud-film')+'">'+(variant===0?'<div class=aud-copy>'+copy+actions+'</div><img class=photo src="'+esc(a.img)+'" alt="">':'<img class=photo src="'+esc(a.img)+'" alt=""><div class=aud-copy>'+copy+actions+'</div>')+'</div><p class=small style="margin-top:8px">Existing website audience imagery; reference images, not evidence of BAMBU-delivered projects.</p>'}
if(kind==='cases'){out=head(title,'Selected workplace projects, including work completed in previous roles.');
if(variant===1){out+='<div class=project-cards>'+projects.map((v,i)=>'<article class=project-card><button style="border:0;padding:0;background:none;width:100%" onclick="openProject('+i+')"><img src="'+esc(v.photos[0].src)+'" alt="'+esc(v.photos[0].alt)+'"></button><div class=info><p class=eyebrow>'+esc(v.meta)+'</p><h3>'+esc(v.name)+'</h3><p>'+esc(v.facts)+'</p><p class=small>'+esc(v.credit)+'</p><button class=action onclick="openProject('+i+')">Explore '+v.photos.length+' photographs <span>↗</span></button>'+action('View project details','','/case-studies#'+v.id)+'</div></article>').join('')+'</div>'}
else{out+=tabs(projects.map(v=>v.name),pi,'chooseP');if(variant===0)out+='<div class=case-split><div class=gallery>'+frame(p)+thumbs(p)+'</div><div class=project-copy>'+info(p)+action('View project details','','/case-studies#'+p.id)+'</div></div>';else out+='<div class=case-cinematic>'+frame(p,true)+thumbs(p)+'<div class=caption><div><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><p class=small>'+esc(p.credit)+'</p></div><div><p class=small>'+esc(p.facts)+'</p>'+action('View project details','','/case-studies#'+p.id)+'</div></div></div>'}}
if(kind==='photos'){out='<div class=photo-page>'+head(title,variant===0?'See the entire original photograph, without cropping.':variant===1?'Edge-to-edge drama with a separate full-resolution viewer.':'A paired view that reveals more of the space and its details.')+tabs(projects.map(v=>v.name),pi,'chooseP');if(variant===2){let a=p.photos[fi],b=p.photos[(fi+1)%p.photos.length];out+='<div class="diptych frame" data-swipe><img src="'+esc(a.src)+'" alt="'+esc(a.alt)+'"><img src="'+esc(b.src)+'" alt="'+esc(b.alt)+'">'+arrows()+'</div>'}else out+=frame(p,variant===1);out+=thumbs(p)+'<p class=small>'+esc(p.credit)+'</p></div>'}
q('main').innerHTML=out+'<div class=down aria-hidden=true>↓</div>';wire()}
document.addEventListener('keydown',e=>{if(kind==='photos'||kind==='cases'){if(e.key==='ArrowLeft')photo(fi-1);if(e.key==='ArrowRight')photo(fi+1)}});
render();
"""
manifest=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch()
  for kind in ["buttons","audience","cases","photos"]:
   for v in range(3):
    for width,height,device in [(1440,1000,"desktop"),(390,844,"mobile")]:
     if kind=="buttons" and device=="mobile":continue
     page=browser.new_page(viewport={"width":width,"height":height},device_scale_factor=1 if width>700 else 2,is_mobile=width<700,has_touch=width<700,reduced_motion="reduce")
     page.goto(base+"/index.html",wait_until="domcontentloaded")
     name=f"{kind}-{v+1:02d}-{device}"
     code=JS.replace("DATA",data,1).replace("KIND",json.dumps(kind),1).replace("VARIANT",str(v),1)
     # New document only; existing site source remains untouched.
     page.set_content('<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><base href="'+base+'/"><style>'+CSS+'</style></head><body><header><div class=brand>'+logo+'</div><div class=index>BAMBU / DESIGN REVIEW · '+kind.upper()+' '+str(v+1).zfill(2)+'</div></header><main class=wrap></main><dialog><button class=close onclick="this.closest(\'dialog\').close()">Close ×</button><div id=dialog-body></div></dialog><script>'+code+'</script></body></html>',wait_until="load")
     page.evaluate("document.fonts.ready")
     page.evaluate("Promise.allSettled(Array.from(document.images).map(i=>i.decode()))")
     page.screenshot(path=str(OUT/(name+".png")),full_page=True,animations="disabled")
     manifest.append(name+".png")
     # Test real prototype controls, separate from screenshot.
     if kind=="audience":
      page.locator("button[aria-selected]").nth(1).click();assert "Landlords" in page.locator("main").inner_text()
     if kind=="photos" or kind=="cases" and v!=1:
      page.locator(".next").first.click();assert "02 / 04" in page.locator("main").inner_text()
      page.locator(".expand").first.click();assert page.locator("dialog").evaluate("e=>e.open")
     if kind=="cases" and v==1:
      page.locator(".project-card button").first.click();assert page.locator("dialog").evaluate("e=>e.open")
     page.close();print(name,"OK",flush=True)
  browser.close()
finally:server.shutdown()
# Contact sheets: original browser PNGs, scaled for side-by-side review only.
font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",25)
for kind in ["buttons","audience","cases","photos"]:
 for device in ["desktop","mobile"]:
  if kind=="buttons" and device=="mobile":continue
  imgs=[Image.open(OUT/f"{kind}-{i:02d}-{device}.png").convert("RGB") for i in range(1,4)]
  w=760 if device=="desktop" else 420
  scaled=[ImageOps.contain(im,(w,2200)) for im in imgs]
  H=max(i.height for i in scaled)+80
  sheet=Image.new("RGB",(w*3+64,H),"#E7E6E1");d=ImageDraw.Draw(sheet)
  for i,im in enumerate(scaled):
   x=16+i*(w+16);d.text((x,20),f"{kind.upper()} {i+1:02d} / {device.upper()}",font=font,fill="#191A1C");sheet.paste(im,(x,60))
  sheet.save(OUT/f"{kind}-{device}-comparison.png")
(OUT/"manifest.json").write_text(json.dumps({"source":"c3da6abf3dbef642cdfa9553bc38f51589ff85b6","type":"browser-rendered isolated section prototypes; not production pages","captures":manifest,"audiences":aud,"projects":projects},indent=2,ensure_ascii=False))
