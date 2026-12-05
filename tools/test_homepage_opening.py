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
                    metrics=page.evaluate("""()=>{const q=s=>document.querySelector(s),r=s=>q(s).getBoundingClientRect();const hero=r('.bambu-immersive'),bar=r('.bambu-hero-destinations'),slider=r('.bambu-hero-playground'),copy=r('.relaunch-hero-copy');return {barGap:hero.bottom-bar.bottom,sliderGap:bar.top-slider.bottom,copyGap:bar.top-copy.bottom,pos:getComputedStyle(q('.bambu-hero-destinations')).position,overflow:document.documentElement.scrollWidth-innerWidth,navCase:getComputedStyle(q('.desktop-nav .nav-group-toggle')).textTransform,contact:getComputedStyle(q('.desktop-nav .nav-contact')).display,img:q('.bambu-hero-layer--cgi').naturalWidth,scrollText:q('.bambu-hero-scroll').innerText}}""")
                    assert 0<=metrics['barGap']<=20 and metrics['sliderGap']>=-2 and metrics['copyGap']>=-2,metrics
                    assert metrics['pos']=='relative' and metrics['overflow']<=2 and metrics['navCase']=='uppercase' and metrics['img']>0 and not metrics['scrollText'],metrics
                    if w>=951:assert metrics['contact']=='none',metrics
                    expect(page.locator('.bambu-hero-scroll')).to_have_attribute('aria-label','Scroll down to Who we work with')
                    for value in WORDS:
                        word.evaluate('(el,v)=>el.textContent=v',value)
                        assert word.evaluate("el=>el.getBoundingClientRect().right <= document.querySelector('#home-title').getBoundingClientRect().right+2"),(w,value)
                    word.evaluate("(el)=>el.textContent='purposeful'")
                    if w in (390,1440,1920):page.screenshot(path=out/f'{engine.name}-{w}.png')
                    toggle=page.locator('.home-connect-toggle')
                    expect(toggle).to_have_attribute('aria-expanded','false',timeout=3000)
                    if w>=951:
                        toggle.hover()
                        expect(toggle).to_have_attribute('aria-expanded','true')
                        page.mouse.move(8,8)
                        expect(toggle).to_have_attribute('aria-expanded','false')
                    toggle.click()
                    expect(toggle).to_have_attribute('aria-expanded','true')
                    if w in (390,1440):page.screenshot(path=out/f'{engine.name}-{w}-connect-expanded.png')
                    for value in ('0','50','100'):
                        page.locator(f'[data-bambu-hero-stage="{value}"]').click()
                        expect(page.locator('[data-bambu-hero-range]')).to_have_value(value)
                    toggle.click()
                    expect(toggle).to_have_attribute('aria-expanded','false')
                    expect(page.locator('#design-reveal')).to_have_attribute('inert','')
                    page.wait_for_timeout(300)
                    expect(toggle).to_have_attribute('aria-expanded','false')
                    toggle.focus()
                    page.keyboard.press('Enter')
                    expect(toggle).to_have_attribute('aria-expanded','true')
                    page.keyboard.press('Escape')
                    expect(toggle).to_have_attribute('aria-expanded','false')
                    page.locator('.bambu-hero-scroll').click()
                    page.wait_for_function("document.querySelector('.bambu-hero-destinations').getBoundingClientRect().bottom<=1")
                    assert not page.evaluate('location.hash')
                    assert not errors,errors
                    print('PASS',engine.name,w,h,metrics,flush=True)
                    ctx.close()
                browser.close()
if __name__=='__main__':main()
