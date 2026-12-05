"""Focused Rev07 viewport-fit acceptance and browser captures; no production requests."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from test_cross_engine import Handler, ROOT

def main():
    output=Path('/tmp/bambu-menu-rev04')
    output.mkdir(parents=True,exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=ROOT)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        base=f'http://127.0.0.1:{server.server_port}/'
        with sync_playwright() as pw:
            for engine in (pw.chromium,pw.webkit):
                browser=engine.launch()
                for width,height in [(320,640),(375,620),(390,650),(393,700),(390,844),(430,932),(440,760),(768,1024),(844,390)]:
                    ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=True,has_touch=True,reduced_motion='reduce',device_scale_factor=1)
                    page=ctx.new_page()
                    errors=[]
                    page.on('pageerror',lambda e:errors.append(str(e)))
                    page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
                    page.goto(base+'about.html',wait_until='load')
                    page.wait_for_function("document.documentElement.classList.contains('bambu-navigation-ready')")
                    page.evaluate("document.fonts.ready")
                    consent=page.get_by_role('button',name='Reject optional')
                    if consent.is_visible():consent.click()
                    menu=page.locator('header .mobile-nav')
                    close=menu.locator(':scope > summary')
                    panel=menu.locator(':scope > nav')
                    for docked in (False,True):
                        if docked:
                            page.evaluate("scrollTo({top:Math.max(350,(document.documentElement.scrollHeight-innerHeight)/2),behavior:'instant'})")
                            page.wait_for_function("document.documentElement.classList.contains('bambu-menu-docked')")
                        else:
                            page.evaluate("scrollTo({top:0,behavior:'instant'})")
                            page.wait_for_function("!document.documentElement.classList.contains('bambu-menu-docked')")
                        saved=page.evaluate('scrollY')
                        before=close.locator('svg.bambu-menu-glyph').bounding_box()
                        before_hit=close.bounding_box()
                        if docked:
                            assert width-(before_hit['x']+before_hit['width'])>=19,(engine.name,width,'closed menu inset',before_hit)
                            if width==390:page.screenshot(path=output/f'{engine.name}-390-docked-closed.png')
                        close.click()
                        expect(panel).to_be_visible()
                        page.wait_for_timeout(250)
                        after=close.locator('svg.bambu-menu-glyph').bounding_box()
                        assert abs((before['x']+before['width']/2)-(after['x']+after['width']/2))<=1,(engine.name,width,docked,'menu glyph moved',before,after)
                        metrics=panel.evaluate("""nav=>{
                          const rows=[...nav.querySelectorAll('[data-paired-index]')];
                          const rect=e=>e.getBoundingClientRect();
                          const contact=nav.querySelector(':scope > a.bambu-mobile-contact');
                          const glyph=nav.parentElement.querySelector(':scope > summary svg.bambu-menu-glyph');
                          const paths=[glyph.firstElementChild,glyph.lastElementChild];
                          const right=Math.max(...paths.map(p=>rect(p).right+parseFloat(getComputedStyle(p).strokeWidth)/2));
                          const docked=document.documentElement.classList.contains('bambu-menu-docked');
                          const band=docked?parseFloat(getComputedStyle(nav,'::before').height):0;
                          const office=nav.querySelector('.paired-menu-offices');
                          return {count:rows.length,firstGap:Math.min(...rows.map(e=>rect(e).top))-rect(nav).top-band,lastGap:rect(contact).top-Math.max(...rows.map(e=>rect(e).bottom)),delta:right-rect(contact).right,
                            case:getComputedStyle(rows[0]).textTransform,number:parseFloat(getComputedStyle(rows[0],'::before').fontSize),contactCase:getComputedStyle(contact).textTransform,
                            hit:rect(nav.parentElement.querySelector(':scope > summary')).width,offices:office.innerText,officeWidth:rect(office).width,contactWidth:rect(contact).width,overflow:nav.scrollWidth-nav.clientWidth};
                        }""")
                        assert metrics['count']==6 and metrics['case']=='uppercase' and metrics['contactCase']=='uppercase' and metrics['number']>=14,metrics
                        # Founder withdrew exact painted X-to-tile alignment in favour of a safe edge inset.
                        after_hit=close.bounding_box()
                        assert abs(before_hit['x']-after_hit['x'])<=1,(engine.name,width,docked,'hit target moved',before_hit,after_hit)
                        assert after_hit['x']>=0 and after_hit['x']+after_hit['width']<=width+1,(engine.name,width,docked,'hit target clipped',after_hit)
                        if docked:
                            assert width-(after_hit['x']+after_hit['width'])>=19,(engine.name,width,'open menu inset',after_hit)
                        assert abs((after['x']+after['width']/2)-(after_hit['x']+after_hit['width']/2))<=1,(engine.name,width,docked,'glyph not centred',after,after_hit)
                        assert abs(metrics['firstGap']-metrics['lastGap'])<=3,(engine.name,width,docked,'section gaps',metrics)
                        assert metrics['hit']>=44 and metrics['overflow']<=2,metrics
                        assert all(x in metrics['offices'] for x in ['Unit 2G Union Court','20-22 Union Road','SW4 6JP','Tavis House Business Centre','TN24 0YY','hello@bambuinteriors.co.uk']),metrics
                        assert abs(metrics['officeWidth']-metrics['contactWidth'])<=2,metrics
                        visibility=panel.evaluate("""nav=>{
                          const office=nav.querySelector('.paired-menu-offices'),email=nav.querySelector('.paired-menu-email');
                          const rect=nav.getBoundingClientRect(), e=email.getBoundingClientRect();
                          return {panelHeight:nav.clientHeight,scrollHeight:nav.scrollHeight,remaining:rect.bottom-e.bottom,
                            email:email.innerText,cityCase:getComputedStyle(office.querySelector('strong')).textTransform};
                        }""")
                        assert visibility['cityCase']=='uppercase' and visibility['email'].strip()=='hello@bambuinteriors.co.uk',visibility
                        if width>=375 and width<=440 and height>=620:
                            assert visibility['remaining']>=0,(engine.name,width,height,docked,'office email below fold',visibility)
                        # The shortest viewports and expanded states may scroll; keep contact accessible.
                        panel.evaluate('el=>el.scrollTop=el.scrollHeight')
                        assert panel.locator('.paired-menu-email').evaluate("el=>el.getBoundingClientRect().bottom<=el.closest('nav').getBoundingClientRect().bottom+2")
                        panel.evaluate('el=>el.scrollTop=0')
                        if (width,height) in [(375,620),(390,650),(393,700),(440,760)]:
                            page.screenshot(path=output/f'{engine.name}-{width}x{height}-{"docked" if docked else "top"}.png')
                        print('VISIBILITY',engine.name,width,height,docked,visibility,flush=True)
                        for group in panel.locator(':scope > .mobile-expertise').all():
                            group.locator(':scope > summary').click()
                            expect(group).to_have_attribute('open','')
                            page.wait_for_timeout(100)
                            assert panel.locator(':scope > .mobile-expertise[open]').count()==1
                            expanded=group.locator(':scope > summary').evaluate("""el=>{
                              const r=el.getBoundingClientRect(), n=getComputedStyle(el,'::before'), glyph=el.querySelector(':scope > span').getBoundingClientRect(), st=getComputedStyle(el);
                              const cv=document.createElement('canvas').getContext('2d');
                              cv.font=n.fontWeight+' '+n.fontSize+' '+n.fontFamily;
                              return {numberGap:parseFloat(st.paddingLeft)-parseFloat(n.left)-cv.measureText(el.dataset.pairedIndex).width,minusCentre:Math.abs(glyph.top+glyph.height/2-r.top-r.height/2)};
                            }""")
                            assert expanded['numberGap']>=9 and expanded['minusCentre']<=2,(engine.name,width,docked,expanded)
                            link=group.locator(':scope > div a').first
                            link.focus()
                            page.wait_for_timeout(50)
                            expect(link).to_have_css('color','rgb(112, 221, 250)')
                            assert link.evaluate("el=>getComputedStyle(el,'::after').transform")== 'matrix(1, 0, 0, 1, 0, 0)'
                            if width==390 and docked:
                                link.hover()
                                expect(link).to_have_css('color','rgb(112, 221, 250)')
                            box=group.bounding_box()
                            contact=panel.locator(':scope > a.bambu-mobile-contact').bounding_box()
                            assert abs(box['width']-contact['width'])<=2,(engine.name,width,docked,box,contact)
                            if width==390 and docked and group.get_attribute('data-nav-group')=='services':
                                panel.evaluate('el=>el.scrollTop=0')
                                page.screenshot(path=output/f'{engine.name}-390-expanded.png')
                            group.locator(':scope > summary').click()
                            expect(group).not_to_have_attribute('open','')
                        page.keyboard.press('Escape')
                        expect(panel).to_be_hidden()
                        page.wait_for_function('(y)=>Math.abs(scrollY-y)<=3',arg=saved)
                        print('PASS',engine.name,width,height,'docked' if docked else 'top',metrics,flush=True)
                    assert not errors,errors
                    ctx.close()
                browser.close()
if __name__=='__main__':main()
