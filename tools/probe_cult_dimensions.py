"""Read-only dimensions for the existing approved public Cult image; do not substitute or upload artwork."""
from urllib.request import Request, urlopen
from io import BytesIO
from PIL import Image
from html.parser import HTMLParser
from pathlib import Path
import json
class Pics(HTMLParser):
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if tag=="img" and "CONTRACT-SOFAS-SUB-CAT-SML" in d.get("src",""):
   self.img=d
p=Pics();p.feed(Path("furniture-ff-e.html").read_text())
out=[]
for url in [p.img["src"]]+[x.strip().split()[0] for x in p.img["srcset"].split(",")]:
 if any(x.get("url")==url for x in out):continue
 try:
  req=Request(url,headers={"User-Agent":"Mozilla/5.0"})
  with urlopen(req,timeout=15) as r:
   im=Image.open(BytesIO(r.read()))
   out.append({"url":url,"width":im.width,"height":im.height})
 except Exception as e:out.append({"url":url,"error":str(e)})
print("CULT EXISTING IMAGE DIMENSIONS",json.dumps(out),flush=True)
Path("rev10-captures").mkdir(exist_ok=True)
Path("rev10-captures/cult-dimensions.json").write_text(json.dumps(out,indent=2))
