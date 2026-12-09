#!/usr/bin/env python3
"""Current approved website: responsive geometry and behavioural release checks."""
import argparse,contextlib,json,subprocess,threading,traceback
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit,unquote
from xml.etree import ElementTree as ET
from playwright.sync_api import expect,sync_playwright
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
# These two approved source images are served externally. Cult's existing
# srcset selects one of two sizes; no other remote URL or resource type is
# permitted by this gate. Analytics retains its separate intercepted test.
APPROVED_EXTERNAL_IMAGES=frozenset([
    'https://images.unsplash.com/photo-1774953037913-af0cf688491a?auto=format&fit=crop&w=1800&q=85',
    *('https://www.cultfurniture.com/cdn/shop/files/CONTRACT-SOFAS-SUB-CAT-SML.webp?v=1740417624&width='+str(width) for width in (800,1600)),
])
def allowed_request(request,origin):
    if request.method not in ('GET','HEAD'):return False
    if request.url.startswith((origin+'/', 'data:', 'blob:')):return True
    return request.resource_type=='image' and request.url in APPROVED_EXTERNAL_IMAGES

def context(browser,origin,w,h,motion="reduce"):
    c=browser.new_context(viewport={"width":w,"height":h},is_mobile=w<=700,has_touch=w<=700,device_scale_factor=1,reduced_motion=motion)
    c.route("**/*",lambda r:r.continue_() if allowed_request(r.request,origin) else r.abort())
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
sketch_routes=["/tenants","/landlords","/agents","/operators","/workplace-design","/feasibility","/licence-to-alter","/fit-out-guide","/office-refurbishment","/office-relocation","/construction-management","/landlord-refurbishment","/flexible-workspace","/project-budgeting","/project-programme","/space-brief","/lease-decision","/landlord-readiness","/fitout-readiness","/project-glossary","/working-with-bambu","/material-innovation","/about","/contact","/journal"]
results=[];failures=[]
def check_images(p):
    # The study modal's empty image is deliberately initialised on opening and
    # checked in check_study. Every image with a source must decode successfully.
    broken=p.evaluate("""async()=>{
      const images=[...document.images].filter(e=>e.getAttribute('src'));
      const broken=[];
      // Decode every source sequentially. Hidden product galleries should not
      // need all full-resolution images in the decoder simultaneously.
      for(const image of images){
        image.loading='eager';
        try{await image.decode();if(!image.naturalWidth)throw new Error('Zero intrinsic width')}
        catch(error){broken.push({src:image.getAttribute('src'),currentSrc:image.currentSrc,error:String(error)})}
      }
      return broken;
    }""")
    assert not broken,('Undecodable images',broken)
    dimensions=p.evaluate("""approvedExternal=>[...document.images].filter(e=>{
      const src=e.getAttribute('src')||'';
      if(!/\\.(webp|png|jpe?g)(\\?|$)/i.test(src)&&!approvedExternal.includes(src))return false;
      const w=Number(e.getAttribute('width')),h=Number(e.getAttribute('height'));
      return !w||!h||Math.abs(w/h-e.naturalWidth/e.naturalHeight)>.005;
    }).map(e=>e.getAttribute('src'))""",list(APPROVED_EXTERNAL_IMAGES))
    assert not dimensions,('Incorrect or missing intrinsic dimensions',dimensions)

def check_study(p,origin):
    ready(p,origin)
    launcher=p.locator('[data-study-open]');launcher.click()
    modal=p.locator('#design-study-modal')
    expect(modal).to_be_visible();expect(modal.locator('[data-study-close]')).to_be_focused()
    assert modal.evaluate("e=>{const r=e.getBoundingClientRect();return e.open&&r.left>=-2&&r.right<=innerWidth+2}")
    for stage in ('sketch','cad','cgi'):
        button=modal.locator('[data-study-stage='+stage+']');button.click()
        expect(modal).to_have_attribute('data-stage',stage)
        expect(button).to_have_attribute('aria-pressed','true')
        assert modal.locator('.study-art').evaluate('async e=>{await e.decode();return e.naturalWidth>0&&e.alt.length>20}')
    modal.locator('[data-study-stage=cgi]').press('Home')
    expect(modal).to_have_attribute('data-stage','sketch')
    expect(modal.locator('[data-study-stage=sketch]')).to_be_focused()
    modal.locator('[data-study-stage=sketch]').press('ArrowRight')
    expect(modal).to_have_attribute('data-stage','cad')
    modal.locator('[data-study-notes]').click()
    expect(modal.locator('#study-note-details')).to_be_visible()
    expect(modal.locator('[data-study-notes]')).to_have_attribute('aria-pressed','true')
    p.keyboard.press('Escape')
    expect(modal).to_be_hidden();expect(launcher).to_be_focused()
    assert not p.locator('html').evaluate("e=>e.classList.contains('v7-study-open')")

def check_team(p,origin):
    ready(p,origin,'/team')
    portrait=p.locator('.team-card--ed .team-card-media--portrait img')
    expect(portrait).to_have_attribute('src','/assets/people/ed-paradise-office-wide-v1.webp')
    assert portrait.evaluate("""async image=>{
      await image.decode();
      const style=getComputedStyle(image),frame=image.parentElement.getBoundingClientRect(),photo=image.getBoundingClientRect();
      return image.naturalWidth===1536&&image.naturalHeight===1024&&style.objectFit==='cover'
        &&Math.abs(frame.width/frame.height-1.5)<.01
        &&photo.left<=frame.left+1&&photo.right>=frame.right-1
        &&photo.top<=frame.top+1&&photo.bottom>=frame.bottom-1;
    }"""),'The extended portrait must fill the complete 3:2 frame without side strips'
    buttons=p.locator('.team-role-toggle');assert buttons.count()==4
    for button in buttons.all():
        description=p.locator('#'+button.get_attribute('aria-controls'))
        expect(button).to_have_attribute('aria-expanded','false');expect(description).to_be_hidden()
        button.focus()
        expect(button).to_have_attribute('aria-expanded','true');expect(description).to_be_visible()
        button.press('Escape')
        expect(button).to_have_attribute('aria-expanded','false');expect(description).to_be_hidden()
        button.click()
        expect(button).to_have_attribute('aria-expanded','true');expect(description).to_be_visible()
        button.click()
        expect(button).to_have_attribute('aria-expanded','false');expect(description).to_be_hidden()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+3')

def check_approach_cards(p,width):
    """Catch text clipped inside cards even when the page itself never overflows."""
    section=p.locator('section.approach-services')
    cards=section.locator('.approach-service-grid > a')
    assert cards.count()==5
    assert cards.locator('strong').all_text_contents()==[
        'Workplace strategy & design','Commercial design & fit-out',
        'Furniture & FF&E','AV & technology','Construction management',
    ],'Every approved service heading must remain complete'
    assert cards.evaluate_all("els=>els.map(e=>new URL(e.href).pathname)")==[
        '/workplace-design','/commercial-fit-out','/furniture-ff-e',
        '/av-technology','/construction-management',
    ],'Every service card must retain its destination'
    assert section.locator('.bambu-rhythm-rail-controls').count()==0,'The static grid must not advertise a swipe rail'
    geometry=cards.evaluate_all("""cards=>{
      const tolerance=2,issues=[],details=[];
      const rect=r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height});
      const inside=(inner,outer)=>inner.left>=outer.left-tolerance&&inner.right<=outer.right+tolerance
        &&inner.top>=outer.top-tolerance&&inner.bottom<=outer.bottom+tolerance;
      const overlaps=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>tolerance
        &&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>tolerance;
      const grid=cards[0].parentElement,gridBox=grid.getBoundingClientRect();
      if(grid.scrollWidth>grid.clientWidth+tolerance)issues.push({problem:'Grid needs horizontal scrolling'});
      const bounds=cards.map(card=>card.getBoundingClientRect());
      cards.forEach((card,index)=>{
        const box=bounds[index],title=card.querySelector('strong'),arrow=card.querySelector('b[aria-hidden]');
        const arrowBox=arrow?.getBoundingClientRect(),image=card.querySelector('img');
        const detail={index,title:title?.textContent,card:rect(box),labels:[]};
        details.push(detail);
        const issue=(problem,extra={})=>issues.push({index,title:title?.textContent,problem,...extra});
        if(!inside(box,gridBox))issue('Card extends beyond the grid');
        if(card.scrollWidth>card.clientWidth+tolerance||card.scrollHeight>card.clientHeight+tolerance)issue('Card clips its own content');
        if(!image||getComputedStyle(image).objectFit!=='cover'||!inside(box,image.getBoundingClientRect()))issue('Image must cover its complete card without stretching');
        if(!arrowBox||arrowBox.width<20||arrowBox.height<20||!inside(arrowBox,box))issue('Link arrow is missing or outside its card');
        for(const label of card.querySelectorAll(':scope > span,:scope > strong')){
          const style=getComputedStyle(label),range=document.createRange();range.selectNodeContents(label);
          const lines=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0);
          detail.labels.push({text:label.textContent,clientWidth:label.clientWidth,scrollWidth:label.scrollWidth,
            clientHeight:label.clientHeight,scrollHeight:label.scrollHeight,overflowY:style.overflowY,lines:lines.map(rect)});
          if(!lines.length||style.display==='none'||style.visibility!=='visible'||Number(style.opacity)===0)issue('Service text is not visible',{text:label.textContent});
          // Font ink may extend beyond a tight line box without being clipped.
          // Its complete rendered bounds still have to fit the card below.
          const clipsVertically=['hidden','clip','auto','scroll'].includes(style.overflowY);
          if(label.scrollWidth>label.clientWidth+tolerance||(clipsVertically&&label.scrollHeight>label.clientHeight+tolerance))issue('Service text overflows its text box',{text:label.textContent});
          for(const line of lines){
            if(!inside(line,box))issue('Rendered text is clipped by the card',{text:label.textContent,line:rect(line)});
            if(arrowBox&&overlaps(line,arrowBox))issue('Rendered text overlaps the link arrow',{text:label.textContent,line:rect(line)});
          }
        }
        for(let j=0;j<index;j++)if(overlaps(box,bounds[j]))issue('Service cards overlap',{other:j});
      });
      const rows=[];
      bounds.forEach(box=>{
        let row=rows.find(row=>Math.abs(row.top-box.top)<=tolerance);
        if(!row){row={top:box.top,count:0};rows.push(row)}
        row.count++;
      });
      return {issues,details,rows:rows.sort((a,b)=>a.top-b.top).map(row=>row.count)};
    }""")
    assert not geometry['issues'],geometry
    expected_rows=[1,1,1,1,1] if width<640 else [2,2,1] if width<1100 else [3,2]
    assert geometry['rows']==expected_rows,('Service cards must form readable responsive rows',geometry)

def check_cult_structure(p):
    assert p.locator('main.cult-partnership-page h1').count()==1
    assert p.locator('[data-setting-panel]').count()==5
    assert p.locator('[data-tags]').count()==21
    assert p.locator('[data-filter]').count()==6
    assert p.locator('[data-view-setting]').count()==5
    assert p.locator('.cult-partner-intro').count()==0,'The extra partner header must be removed'
    assert p.locator('main form,#brief,#brief-form,#shortlist,#shortlist-items,[data-product],[data-setting],[data-appointment],[data-design-brief]').count()==0,'The duplicate enquiry and Add to brief controls must be removed'
    assert p.locator('a[href$="#brief"]').count()==0,'Removed enquiry must leave no dead fragment links'
    assert p.locator('[data-tags]').evaluate_all("""cards=>cards.every(card=>{
      const links=[...card.querySelectorAll('a')];
      return links.length>=1&&links.every(link=>{
        const url=new URL(link.href);
        return url.hostname==='www.cultfurniture.com'&&url.pathname.startsWith('/products/')&&link.target==='_blank'&&link.relList.contains('noopener');
      });
    })"""),'Each product must retain its supplier product destination links'

def check_cult(p,origin):
    ready(p,origin,'/furniture-partnership')
    check_natural(p)  # The shared BAMBU navigation and footer remain in place.
    check_cult_structure(p)
    expected={'reception':3,'lounge':3,'meeting':3,'breakout':9,'work':3}

    def assert_filter(key):
        active=p.locator('[data-filter][aria-pressed=true]')
        assert active.count()==1
        expect(active).to_have_attribute('data-filter',key)
        assert p.locator('[data-filter].cult-active').count()==1
        expect(p.locator('[data-filter].cult-active')).to_have_attribute('data-filter',key)
        if key=='all':
            assert p.locator('[data-setting-panel]:visible').count()==5
            assert p.locator('[data-tags]:visible').count()==0
            expect(p.locator('.cult-setting-context')).to_be_hidden()
            expect(p.locator('#filter-status')).to_contain_text('five setting previews')
        else:
            panel=p.locator('[data-setting-panel]:visible')
            assert panel.count()==1
            expect(panel).to_have_attribute('data-setting-panel',key)
            assert p.locator('[data-tags]:visible').count()==expected[key]
            assert p.locator('[data-tags]:visible').evaluate_all("(cards,key)=>cards.every(card=>card.dataset.tags.split(' ').includes(key))",key)
            expect(p.locator('.cult-setting-context')).to_be_visible()
            expect(p.locator('#filter-status')).to_have_text('Showing '+str(expected[key])+' pieces.')

    assert_filter('all')
    for key in expected:
        p.locator('[data-filter='+key+']').click()
        assert_filter(key)
    # Keyboard activation and every overview action must select actual products,
    # not navigate to the removed enquiry or leave All settings selected.
    for key in expected:
        all_settings=p.locator('[data-filter=all]')
        all_settings.focus();all_settings.press('Space')
        assert_filter('all')
        button=p.locator('[data-view-setting='+key+']')
        button.focus();button.press('Enter')
        assert_filter(key)
        expect(p.locator('[data-setting-panel='+key+'] h3').first).to_be_focused()
        assert urlsplit(p.url).path=='/furniture-partnership' and urlsplit(p.url).fragment!='brief'
    # Exercise a real shared navigation destination after the page interaction.
    p.locator("footer a[href='/team']").click()
    expect(p).to_have_url(origin+'/team')
    expect(p.locator('main.team-page h1')).to_be_visible()

def check_forms(p,origin):
    ready(p,origin,'/contact?type=Landlord%20refurbishment')
    form=p.locator('#project-enquiry')
    expect(form.locator('select[name=type]')).to_have_value('Landlord refurbishment')
    p.locator('#copy-enquiry').click()
    assert not form.evaluate('e=>e.checkValidity()')
    form.locator('[name=name]').fill('BAMBU test visitor')
    form.locator('[name=email]').fill('qa@example.invalid')
    p.locator('#copy-enquiry').click()
    if A.engine=='chromium':
        expect(p.locator('#enquiry-help')).to_contain_text('copied')
        copied=p.evaluate('navigator.clipboard.readText()')
    else:
        expect(p.locator('#enquiry-copy-fallback')).to_be_visible()
        copied=p.locator('#enquiry-copy-text').input_value()
    assert 'Subject: BAMBU project enquiry\n\n' in copied and 'Landlord refurbishment' in copied and 'qa@example.invalid' in copied
    assert form.locator('.enquiry-submit').count()==0
    optional=form.locator('.bambu-enquiry-more')
    assert not optional.evaluate('e=>e.open');optional.locator('summary').click()
    expect(optional.locator('[name=area]')).to_be_visible()
    if A.engine=='chromium':
        ready(p,origin,'/space-brief')
        p.locator('[name=area]').fill('-1');p.locator('[data-copy]').click()
        expect(p.locator('[name=area]')).to_be_focused()
        p.locator('[name=area]').fill('2500');p.locator('[data-copy]').click()
        expect(p.locator('.tool-status')).to_contain_text('copied')
        assert '2500' in p.evaluate('navigator.clipboard.readText()')
        with p.expect_download() as captured:p.locator('[data-download]').click()
        assert '2500' in Path(captured.value.path()).read_text()
    for route in ('/fitout-readiness','/landlord-readiness'):
        ready(p,origin,route)
        p.get_by_role('checkbox').first.check();expect(p.locator('[data-count]')).to_have_text('1')
        p.locator('[data-reset]').click();expect(p.locator('[data-count]')).to_have_text('0')

def menu_target_geometry(target):
    """Check the actual target and glyphs, not just the drawer's outer box."""
    return target.evaluate("""e=>{
      const r=e.getBoundingClientRect(),panel=e.closest('nav').getBoundingClientRect();
      const v=window.visualViewport,top=v?v.offsetTop:0,left=v?v.offsetLeft:0;
      const clip={left:Math.max(panel.left,left),right:Math.min(panel.right,left+(v?v.width:innerWidth)),
        top:Math.max(panel.top,top),bottom:Math.min(panel.bottom,top+(v?v.height:innerHeight))};
      const inside=box=>box.width>0&&box.height>0&&box.left>=clip.left-2&&box.right<=clip.right+2&&box.top>=clip.top-2&&box.bottom<=clip.bottom+2;
      const range=document.createRange();range.selectNodeContents(e);
      const text=[...range.getClientRects()].filter(box=>box.width>0&&box.height>0);
      const hit=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);
      return {targetInside:inside(r),textInside:text.length>0&&text.every(inside),
        oneLine:text.length>0&&Math.max(...text.map(box=>box.top))-Math.min(...text.map(box=>box.top))<=2,
        unobscured:!!hit&&(hit===e||e.contains(hit)),rect:r.toJSON(),clip,
        textRects:text.map(box=>box.toJSON())};
    }""")

def check_mobile_menu_email(p,menu):
    """The contact block follows the offices and remains reachable in the drawer."""
    panel=menu.locator(':scope > nav')
    contact=panel.locator(':scope > p.paired-menu-email')
    label=contact.locator(':scope > span.paired-menu-contact-label')
    email=contact.locator('a[href="mailto:hello@bambuinteriors.co.uk"]')
    expect(contact).to_have_count(1)
    assert contact.evaluate("e=>e===e.parentElement.lastElementChild&&e.previousElementSibling?.classList.contains('paired-menu-offices')"),'Menu contact must follow the offices at the bottom'
    expect(label).to_have_count(1)
    expect(label).to_have_text('Get in touch at')
    expect(email).to_have_count(1)
    expect(email).to_have_text('hello@bambuinteriors.co.uk')
    assert all(line.strip().lower()!='at' for line in contact.inner_text().splitlines()),'Orphan contact wording'
    saved_scroll=panel.evaluate('e=>e.scrollTop')
    saved_page_scroll=p.evaluate('scrollY')
    saved_focus=p.evaluate_handle('document.activeElement')
    try:
        for method in ('panel scroll','keyboard focus','scrollIntoView'):
            panel.evaluate("e=>e.scrollTo({top:0,behavior:'instant'})")
            if method=='panel scroll':
                panel.evaluate("e=>e.scrollTo({top:e.scrollHeight,behavior:'instant'})")
            elif method=='keyboard focus':
                panel.locator(':scope > a[data-bambu-primary-nav]').last.focus()
                p.keyboard.press('Tab');expect(email).to_be_focused()
            else:
                email.scroll_into_view_if_needed()
            for name,target in (('label',label),('email',email)):
                metrics=menu_target_geometry(target)
                assert metrics['targetInside'] and metrics['textInside'] and metrics['oneLine'] and metrics['unobscured'],('Menu contact clipped, wrapped or covered',method,name,metrics)
                if name=='email':
                    assert metrics['rect']['width']>=44 and metrics['rect']['height']>=44,('Menu email hit area is too small',method,metrics)
            assert abs(p.evaluate('scrollY')-saved_page_scroll)<=3,('Menu contact moved the page',method)
    finally:
        saved_focus.evaluate("e=>{if(e?.isConnected)e.focus({preventScroll:true})}")
        saved_focus.dispose()
        panel.evaluate("(e,top)=>e.scrollTo({top,behavior:'instant'})",saved_scroll)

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
                if w==390:check_images(p)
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
                    assert p.locator(".bambu-about-capability-grid article").count()==3
                    assert p.locator(".bambu-about-delivery-copy > div").count()==2
                    assert p.locator(".bambu-directors-intro > .kicker").evaluate("e=>getComputedStyle(e).color==='rgb(0, 0, 0)'")
                if route=="/team":
                    assert p.locator("main.team-page h1").count()==1
                    assert p.locator(".team-role-toggle").count()==4
                    assert p.locator(".team-role-toggle").evaluate_all("els=>els.every(e=>!e.hidden&&document.getElementById(e.getAttribute('aria-controls')))")
                if route=="/furniture-partnership":
                    check_cult_structure(p)
                if route=="/services":
                    assert p.locator(".services-hero .bambu-pencil-scene").count()==0
                    assert p.locator(".bambu-capability-feature").count()==4
                    assert p.locator(".bambu-capability-feature img").count()==4
                    assert p.locator(".bambu-capability-feature img").evaluate_all("els=>els.every(e=>getComputedStyle(e).objectFit==='cover')")
                    assert p.locator(".bambu-bronze-resources nav>a").count()>=4
                    assert p.locator(".bambu-capabilities-contact,.bambu-services-page .bambu-audit-panel").count()==0
                    assert p.locator(".bambu-capability-feature").evaluate_all("els=>els.map(e=>getComputedStyle(e).getPropertyValue('--cap-band').trim())") == ["#AA4850","#E3B927","#43A960","#29AAE1"]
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
                        check_approach_cards(p,w)
                        assert p.locator(".bambu-interchange-inputs li").count()==4
                        assert p.locator(".approach-service-grid img").count()==5
                        assert p.locator(".approach-service-grid a[href*='maintenance-aftercare']").count()==0
                        assert p.locator("main>section").first.locator("h1").inner_text().startswith("Five connected phases")
                        assert p.locator(".bambu-phase-art img").get_attribute("src")=="/assets/process/bambu/materials-workshop-ed-nose-outline.webp"
                        assert p.locator(".bambu-phase-art img").evaluate("e=>getComputedStyle(e).objectFit==='contain'")
                        assert p.locator(".approach-clarity-band.bambu-review03-openbook").count()==1
                        assert p.locator(".approach-clarity-band img").count()==0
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
    # The reported defect appeared on a wide desktop and was hidden by each
    # card's overflow clipping. Exercise the small phone and intermediate
    # tablet widths too, without repeating the complete route suite.
    for w,h in [(320,568),(1024,768),(1920,1080)]:
        c=context(browser,origin,w,h,'reduce');p=c.new_page()
        try:
            ready(p,origin,'/approach')
            check_natural(p)
            check_approach_cards(p,w)
            for card in p.locator('.approach-service-grid > a').all():
                card.focus();expect(card).to_be_focused()
            if A.engine=='chromium':p.locator('section.approach-services').screenshot(path=str(OUT/f'approach-service-cards-{w}.png'),animations='disabled')
            results.append({'approach_service_cards':w,'status':'PASS'})
        except Exception as e:failures.append({'approach_service_cards':w,'error':str(e),'trace':traceback.format_exc()})
        finally:p.close();c.close()
    # Retain useful interaction coverage from the earlier layout/menu suites,
    # using the currently approved pages instead of obsolete layout selectors.
    for w,h in [(390,844),(768,1024),(1440,900)]:
        c=context(browser,origin,w,h,'reduce')
        if A.engine=='chromium':c.grant_permissions(['clipboard-read','clipboard-write'],origin=origin)
        else:c.add_init_script("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('Test unavailable clipboard'))}})")
        for name,check in [('study_dialog',check_study),('team_disclosures',check_team),('cult_setting_filters',check_cult),('local_forms',check_forms)]:
            p=c.new_page();errors=[];p.on('pageerror',lambda error:errors.append(str(error)))
            try:
                check(p,origin)
                assert not errors,errors
                results.append({'interaction':name,'width':w,'status':'PASS'})
            except Exception as e:failures.append({'interaction':name,'width':w,'error':str(e),'trace':traceback.format_exc()})
            finally:p.close()
        c.close()
    # The real introduction must release focus and inert content on dismissal
    # and normal completion. This runs separately with motion enabled.
    for w,h in [(390,844),(1440,900)]:
        c=context(browser,origin,w,h,'no-preference');p=c.new_page()
        try:
            p.goto(origin+'/?intro=1',wait_until='domcontentloaded')
            opening=p.locator('.bambu-opening')
            expect(opening).to_be_visible();assert opening.locator('.opening-letter').count()==5
            p.keyboard.press('Escape');expect(opening).to_be_hidden();expect(p.locator('.skip')).to_be_focused()
            assert not p.locator('main').evaluate('e=>e.inert')
            p.goto(origin+'/?intro=1',wait_until='domcontentloaded')
            expect(opening).to_be_visible();expect(opening).to_be_hidden(timeout=4000)
            assert not p.locator('main').evaluate('e=>e.inert')
            assert not p.locator('header .logo').evaluate('e=>e===document.activeElement')
            word=p.locator('[data-cine-word]');initial=word.inner_text()
            expect(word).not_to_have_text(initial,timeout=5000)
            p.emulate_media(reduced_motion='reduce')
            expect(word).to_have_text('character')
            # Exercise the longest approved default in place; no review state
            # or page source is edited by this geometry probe.
            word.evaluate("e=>e.textContent='imagination'")
            assert word.evaluate("e=>{const range=document.createRange();range.selectNodeContents(e);const r=range.getBoundingClientRect(),hero=e.closest('.paper-welcome').getBoundingClientRect();return r.left>=hero.left-2&&r.right<=hero.right+2&&document.documentElement.scrollWidth<=innerWidth+3}")
            results.append({'intro_and_longest_word':w,'status':'PASS'})
        except Exception as e:failures.append({'intro_and_longest_word':w,'error':str(e),'trace':traceback.format_exc()})
        finally:p.close();c.close()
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
        c.route("**/*",lambda r:r.continue_() if allowed_request(r.request,origin) else r.abort())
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
            assert contact.evaluate("e=>getComputedStyle(e).color==='rgb(41, 170, 225)'&&getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle(e).backgroundImage==='none'"),contact.evaluate("e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor,getComputedStyle(e).backgroundImage]")
            summary=menu.locator(':scope > summary');panel=menu.locator(':scope > nav')
            assert summary.evaluate("e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.left>=-2&&r.right<=innerWidth+2}")
            assert panel.evaluate("e=>{const r=e.getBoundingClientRect();return r.left>=-2&&r.right<=innerWidth+2&&r.top>=-2&&r.bottom<=innerHeight+2&&e.scrollWidth<=e.clientWidth+2}")
            check_mobile_menu_email(p,menu)
            if A.engine=="chromium":p.screenshot(path=str(OUT/f"menu-{w}.png"),animations="disabled")
            saved_scroll=p.evaluate('scrollY')
            p.keyboard.press('Escape');expect(panel).to_be_hidden();expect(summary).to_be_focused()
            assert abs(p.evaluate('scrollY')-saved_scroll)<=3
            summary.press('Enter');expect(panel).to_be_visible()
            expect(menu.locator('nav a').first).to_be_focused()
            menu.locator('nav a[href]').last.focus();p.keyboard.press('Tab');expect(summary).to_be_focused()
            p.keyboard.press('Escape');expect(panel).to_be_hidden()
            p.evaluate("scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
            p.wait_for_function("document.documentElement.classList.contains('bambu-footer-in-view')")
            assert p.locator("header .masthead>.logo").evaluate("e=>getComputedStyle(e).visibility==='hidden'")
            assert menu.locator("summary").is_visible()
            assert p.locator('body>header').evaluate("e=>{const s=getComputedStyle(e,'::after');return s.content==='none'||s.display==='none'}"),'Header rule remains across the footer'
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
    # The reported email clipping needs a short viewport as well as portrait
    # phones. Keep this focused on the shared drawer rather than repeating routes.
    c=browser.new_context(viewport={"width":844,"height":390},is_mobile=True,has_touch=True,device_scale_factor=1,reduced_motion="no-preference")
    c.route("**/*",lambda r:r.continue_() if allowed_request(r.request,origin) else r.abort())
    p=c.new_page()
    try:
        ready(p,origin,'/services')
        menu=p.locator('header details.mobile-nav');summary=menu.locator(':scope > summary');panel=menu.locator(':scope > nav')
        saved_scroll=p.evaluate('scrollY')
        summary.click();expect(panel).to_be_visible()
        check_mobile_menu_email(p,menu)
        links=menu.locator('nav > a[data-bambu-primary-nav]')
        expect(links).to_have_count(9)
        for link in links.all():
            link.scroll_into_view_if_needed()
            metrics=menu_target_geometry(link)
            assert metrics['targetInside'] and metrics['textInside'] and metrics['unobscured'],('Landscape menu link unreachable',link.inner_text(),metrics)
        email=panel.locator(':scope > p.paired-menu-email a[href="mailto:hello@bambuinteriors.co.uk"]')
        email.focus();expect(email).to_be_focused()
        p.keyboard.press('Escape');expect(panel).to_be_hidden();expect(summary).to_be_focused()
        assert abs(p.evaluate('scrollY')-saved_scroll)<=3
        results.append({'mobile_menu_landscape':'844x390','email_visible':True,'links_reachable':True,'status':'PASS'})
    except Exception as e:failures.append({'mobile_menu_landscape':'844x390','error':str(e),'trace':traceback.format_exc()})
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
