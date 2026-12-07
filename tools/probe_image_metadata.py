"""Read-only audit of image metadata on all source pages, using the actual browser and local assets.
Report all dimension mismatches in one pass. Do not modify pages or download replacement images.
"""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import json
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"rev10-captures";OUT.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}"
problems=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch()
  for w in (360,1440):
   page=browser.new_page(viewport={"width":w,"height":844 if w==360 else 900},reduced_motion="reduce")
   for f in sorted(ROOT.glob("*.html")):
    try:
     page.goto(origin+"/"+f.name,wait_until="load",timeout=18000)
     page.evaluate("Promise.allSettled(Array.from(document.images).map(i=>{i.loading='eager';return i.decode()}))")
     result=page.evaluate("""()=>Array.from(document.images).filter(i=>/\\.(webp|png|jpe?g)(\\?|$)/i.test(i.getAttribute('src')||'')).map(i=>({src:i.getAttribute('src'),currentSrc:i.currentSrc,declared:[+i.getAttribute('width'),+i.getAttribute('height')],natural:[i.naturalWidth,i.naturalHeight]})).filter(p=>!p.declared[0]||!p.declared[1]||!p.natural[0]||!p.natural[1]||Math.abs(p.declared[0]/p.declared[1]-p.natural[0]/p.natural[1])>.005)""")
     for p in result:problems.append({"page":f.name,"viewport":w,**p})
    except Exception as exc:problems.append({"page":f.name,"viewport":w,"error":str(exc)[:300]})
   page.close()
  browser.close()
finally:server.shutdown()
(OUT/"image-metadata.json").write_text(json.dumps(problems,indent=2))
print("ALL PAGE IMAGE METADATA PROBE",json.dumps(problems),flush=True)
