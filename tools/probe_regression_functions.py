"""Diagnostic only: independent, unmodified regression functions on each checkout.
Failures are collected, never treated as passes or as release approval."""
import sys, importlib.util, traceback, json, os
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect
root=Path(sys.argv[1]).resolve()
width=int(sys.argv[2])
label=sys.argv[3]
out=Path(sys.argv[4]);out.mkdir(parents=True,exist_ok=True)
spec=importlib.util.spec_from_file_location("regression",root/"tools/test_layouts.py")
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
server=ThreadingHTTPServer(("127.0.0.1",0),partial(mod.StaticFiles,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/"
results=[]
expect.set_options(timeout=5000)
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.getenv("BAMBU_CHROMIUM") or None)
  for name in sorted(n for n in vars(mod) if n.startswith("test_") and callable(getattr(mod,n))):
   ctx=browser.new_context(viewport={"width":width,"height":740 if width<700 else 900},reduced_motion="reduce",permissions=["clipboard-read","clipboard-write"])
   page=ctx.new_page();page.set_default_timeout(8000);page.set_default_navigation_timeout(20000)
   try:
    page.goto(base+"contact.html",wait_until="domcontentloaded")
    reject=page.get_by_role("button",name="Reject optional",exact=True)
    if reject.is_visible():reject.click()
    getattr(mod,name)(page,base)
    results.append({"test":name,"status":"pass"})
   except Exception as e:
    results.append({"test":name,"status":"fail","message":str(e)[:1500],"trace":traceback.format_exc(limit=4)[-2500:]})
    try:page.screenshot(path=str(out/f"{label}-{width}-{name}.png"),animations="disabled",timeout=5000)
    except Exception:pass
   finally:ctx.close()
   print(label,width,name,results[-1]["status"],flush=True)
  browser.close()
finally:server.shutdown()
(out/f"{label}-{width}.json").write_text(json.dumps(results,indent=2))
print("DIAGNOSTIC RESULTS",json.dumps(results),flush=True)
