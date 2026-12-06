"""Opening Rev01 acceptance: source server, not production. No real enquiries."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from test_cross_engine import Handler, ROOT

WORDS=['purposeful','inspiring','welcoming','flexible','connected','distinctive','considered','balanced','productive','timeless']
def main():
    out=Path('/tmp/bambu-home-opening')
    out.mkdir(parents=True,exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=ROOT)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        base=f'http://127.0.0.1:{server.server_port}/'
        with sync_playwright() as pw:
            for engine in (pw.chromium,pw.webkit):
                browser=engine.launch()
                for w,h in [(320,640),(390,844),(430,932),(768,1024),(844,390),(1024,768),(1440,900),(1920,1080)]:
                    ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=w<951,has_touch=w<951,reduced_motion='reduce',device_scale_factor=1)
                    page=ctx.new_page()
                    errors=[]
                    page.on('pageerror',lambda e:errors.append(str(e)))
                    page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
                    page.goto(base,wait_until='load')
                    expect(page.locator('.bambu-opening')).to_be_hidden()
                    page.wait_for_function("document.querySelector('[data-bambu-hero-interactive]').dataset.revealSettled==='true'",timeout=15000)
                    page.evaluate('document.fonts.ready')
                    consent=page.get_by_role('button',name='Reject optional')
                    if consent.is_visible():consent.click()
                    if w>=951:page.mouse.move(8,8)
                    page.wait_for_timeout(300)
                    word=page.locator('[data-home-character]')
                    expect(word).to_have_text('purposeful')
                    metrics=page.evaluate("""()=>{const q=s=>document.querySelector(s),r=s=>q(s).getBoundingClientRect();const hero=r('.bambu-immersive'),bar=r('.bambu-hero-destinations'),slider=r('.bambu-hero-playground'),copy=r('.relaunch-hero-copy');return {barGap:hero.bottom-bar.bottom,sliderGap:slider.top-bar.top,barHeight:bar.height,sliderHeight:slider.height,sliderContained:slider.left>=bar.left-1&&slider.right<=bar.right+1&&slider.bottom<=bar.bottom+1,copyGap:bar.top-copy.bottom,pos:getComputedStyle(q('.bambu-hero-destinations')).position,overflow:document.documentElement.scrollWidth-innerWidth,navCase:getComputedStyle(q('.desktop-nav .nav-group-toggle')).textTransform,contact:getComputedStyle(q('.desktop-nav .nav-contact')).display,img:q('.bambu-hero-layer--cgi').naturalWidth,scrollText:q('.bambu-hero-scroll').innerText}}""")
                    assert 0<=metrics['barGap']<=20 and metrics['sliderGap']>=-2 and metrics['sliderContained'] and metrics['sliderHeight']<=56 and metrics['barHeight']<=(104 if w<951 else 76) and metrics['copyGap']>=-2,metrics
                    assert metrics['pos']=='relative' and metrics['overflow']<=2 and metrics['navCase']=='uppercase' and metrics['img']>0 and not metrics['scrollText'],metrics
                    if w>=951:assert metrics['contact']=='none',metrics
                    expect(page.locator('.bambu-hero-scroll')).to_have_attribute('aria-label','Scroll down to Who we work with')
                    for value in WORDS:
                        word.evaluate('(el,v)=>el.textContent=v',value)
                        assert word.evaluate("el=>el.getBoundingClientRect().right <= document.querySelector('#home-title').getBoundingClientRect().right+2"),(w,value)
                    word.evaluate("(el)=>el.textContent='purposeful'")
                    if w in (390,1440,1920):page.screenshot(path=out/f'{engine.name}-{w}.png')
                    range_control=page.locator('[data-bambu-hero-range]')
                    track=page.locator('[data-bambu-hero-hit]')
                    study=page.locator('[data-study-open]')
                    expect(page.locator('.home-connect-toggle')).to_have_count(0)
                    expect(page.locator('#design-reveal .bambu-hero-stages')).to_be_hidden()
                    expect(study).to_be_visible(timeout=3000)
                    expect(page.locator('.bambu-hero-destinations [data-study-open]')).to_have_count(1)
                    assert study.evaluate("el=>{const a=el.getBoundingClientRect(),b=el.closest('.bambu-hero-destinations').getBoundingClientRect();return a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1}")
                    range_control.focus()
                    page.keyboard.press('Home')
                    expect(range_control).to_have_value('0')
                    page.keyboard.press('End')
                    expect(range_control).to_have_value('100')
                    box=track.bounding_box()
                    if w>=951:
                        page.mouse.move(box['x']+box['width']*.98,box['y']+box['height']/2)
                        page.mouse.down()
                        expect(study).to_be_visible()
                        page.mouse.move(box['x']+box['width']*.5,box['y']+box['height']/2)
                        assert abs(int(range_control.input_value())-50)<=3
                        page.mouse.up()
                    else:
                        track.tap(position={'x':box['width']/2,'y':box['height']/2})
                        assert abs(int(range_control.input_value())-50)<=3
                    expect(study).to_be_visible(timeout=3000)
                    if w in (390,1440):page.screenshot(path=out/f'{engine.name}-{w}-continuous-rail.png')
                    study.click()
                    expect(page.locator('#design-study-modal')).to_be_visible()
                    page.locator('[data-study-close]').click()
                    expect(page.locator('#design-study-modal')).to_be_hidden()
                    page.locator('.bambu-hero-scroll').click()
                    page.wait_for_function("document.querySelector('.bambu-hero-destinations').getBoundingClientRect().bottom<=1")
                    assert not page.evaluate('location.hash')
                    assert not errors,errors
                    print('PASS',engine.name,w,h,metrics,flush=True)
                    ctx.close()
                browser.close()
if __name__=='__main__':main()
