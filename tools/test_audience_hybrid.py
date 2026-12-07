"""Independent acceptance for the homepage audience selector."""
from pathlib import Path
# Isolated design review: render colour treatments before unchanged acceptance checks.
import subprocess, sys
subprocess.run([sys.executable, str(Path(__file__).with_name("capture_london_modernism.py"))], check=True)
import subprocess, sys
subprocess.run([sys.executable, str(Path(__file__).with_name("test_home_chapters.py"))], check=True)
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
# Check every source HTML page (including unlisted landing pages) for the unwanted label.
import re
for path in ROOT.rglob("*.html"):
    if any(part in (".git", "node_modules") for part in path.parts):
        continue
    raw = path.read_text(encoding="utf-8")
    assert not re.search(r"director(?:[’']|&rsquo;|&#8217;|&#39;)s\s+experience", raw, re.I), str(path)
roles = [("occupier", "tenants"), ("landlord", "landlords"), ("operator", "operators"), ("agent", "agents")]
try:
    with sync_playwright() as pw:
        for name in ("chromium", "webkit"):
            browser = getattr(pw, name).launch()
            for width in (320, 390, 430, 768, 1440):
                page = browser.new_page(viewport={"width": width, "height": 844}, reduced_motion="reduce")
                page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(base + "/index.html")
                why = page.locator("section.why-drawing")
                expect(why).to_be_visible()
                expect(why.locator("#home-why-title")).to_have_text("Why BAMBU")
                expect(why.locator(".why-drawing-lead")).to_have_text("Every detail.Every decision.", use_inner_text=False)
                expect(why.locator(".why-drawing-reason")).to_have_count(3)
                expect(why.locator(".why-drawing-reason h3")).to_have_text(["Experience that informs decisions.", "Commercial clarity from the outset.", "Directors who stay involved."])
                expect(why.locator(".why-drawing-reason p")).to_have_text(["Our founders bring more than 30 years of design and build experience between them.", "We test the brief, budget and building constraints before you commit.", "Our directors remain involved and our hands-on site teams adapt around your operations."])
                expect(why.locator(".chapter-nav-button")).to_have_count(2)
                art = why.locator(".why-drawing-art")
                image = art.locator("img")
                expect(image).to_have_count(1)
                expect(image).to_have_attribute("src", "/assets/studies/pencil-heroes/operators.webp")
                image.scroll_into_view_if_needed()
                assert image.evaluate("el => el.decode().then(() => el.naturalWidth === 881 && el.naturalHeight === 437)")
                assert image.evaluate("el => getComputedStyle(el).filter === 'none'")
                assert art.evaluate("el => getComputedStyle(el, '::after').backgroundImage.includes('linear-gradient')")
                if width <= 700:
                    assert art.evaluate("el => getComputedStyle(el).position === 'relative'")
                    assert art.evaluate("el => getComputedStyle(el, '::after').backgroundImage.includes('0.96')")
                    expect(why.locator(".why-mobile-stat")).to_be_visible()
                    assert why.locator(".why-drawing-reason").evaluate_all("els=>els.every(el=>getComputedStyle(el).borderLeftWidth==='0px')")
                else:
                    expect(why.locator(".why-mobile-stat")).to_be_hidden()
                    assert art.evaluate("el => el.getBoundingClientRect().width / el.closest('section').getBoundingClientRect().width >= .64")
                    assert art.evaluate("el => el.getBoundingClientRect().height / el.closest('section').getBoundingClientRect().height >= .98")
                assert why.evaluate("el => getComputedStyle(el).backgroundColor === 'rgb(244, 243, 238)'")
                assert why.evaluate("el => Math.abs(el.getBoundingClientRect().width - innerWidth) < 3"), (name,width,"why full bleed")
                assert why.evaluate("el => el.scrollWidth <= el.clientWidth + 2")
                assert why.locator(".why-drawing-inner").evaluate("el => getComputedStyle(el).display") == ("block" if width <= 700 else "grid")
                if width in (390,1440):
                    (ROOT / "audience-captures").mkdir(exist_ok=True)
                    why.screenshot(path=str(ROOT / "audience-captures" / f"{name}-{width}-why-drawing.png"), animations="disabled")
                root = page.locator("#audience-hybrid")
                root.scroll_into_view_if_needed()
                tabs = root.get_by_role("tab")
                expect(tabs).to_have_count(4)
                expect(tabs.first).to_have_attribute("aria-selected", "true")
                expect(root.locator(".r2-num, .audience-vignette, .panel-icon")).to_have_count(0)
                photos = root.locator("[data-audience-photo]")
                expect(photos).to_have_count(4)
                assert len(set(photos.evaluate_all("imgs => imgs.map(i => i.src)"))) == 4
                assert root.evaluate("el => Math.abs(el.getBoundingClientRect().width - innerWidth) < 3"), (name, width, "full bleed")
                assert root.locator("#audiences-heading").evaluate("el => getComputedStyle(el).textTransform === 'none'")
                assert tabs.first.evaluate("el => getComputedStyle(el).textTransform === 'uppercase'")
                assert root.locator(".aud-tabs").evaluate("el => getComputedStyle(el).borderTopRightRadius === '5px'")
                positions = []
                for i, (role, path) in enumerate(roles):
                    tabs.nth(i).click()
                    panel = root.locator(f'[data-audience-panel="{role}"]')
                    expect(panel).to_be_visible()
                    expect(root.locator("[data-audience-panel]:visible")).to_have_count(1)
                    expect(panel.locator(".audience-hybrid-detail")).to_have_attribute("href", "/" + path)
                    expect(panel.locator(".audience-hybrid-brief")).to_have_attribute("href", "/contact?role=" + role + "#project-brief")
                    img = root.locator(f'[data-audience-photo="{role}"]')
                    expect(root.locator(".audience-hybrid-photo.is-active")).to_have_count(1)
                    expect(img).to_have_class(re.compile(r"\bis-active\b"))
                    expected_photos = {"occupier": "/assets/projects/havas-meeting-room-10-02.jpg", "landlord": "/assets/projects/havas-glazed-corridor.jpg", "operator": "/assets/visuals/cult-audience/operator-cafe.webp", "agent": "/assets/visuals/cult-audience/landlord-lounge.webp"}
                    expect(img).to_have_attribute("src", expected_photos[role])
                    expect(panel.locator(".audience-hybrid-source-note")).to_have_count(0)
                    assert tabs.nth(i).evaluate("el => getComputedStyle(el).backgroundColor === 'rgba(0, 185, 235, 0.12)'"), (name, width, role, "blue active")
                    assert tabs.nth(i).evaluate("el => getComputedStyle(el).color === 'rgb(244, 243, 238)'"), (name, width, role, "ivory active text")
                    assert panel.locator(".kicker").evaluate("el => getComputedStyle(el).color === 'rgb(146, 223, 238)'")
                    if width <= 700:
                        assert root.evaluate("el => el.getBoundingClientRect().height >= innerHeight - 2"), (name, width, role, "full mobile screen")
                        assert root.locator(".aud-inner").evaluate("el => parseFloat(getComputedStyle(el).paddingTop) >= 30")
                    img.scroll_into_view_if_needed()
                    assert img.evaluate("(img) => img.decode().then(() => img.naturalWidth > 0)"), role
                    assert root.evaluate("el => el.scrollWidth <= el.clientWidth + 2"), (name, width, role)
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), (name, width, role)
                    assert tabs.nth(i).evaluate("el => el.getBoundingClientRect().height >= 44")
                    assert panel.evaluate("el => el.querySelector('h3').getBoundingClientRect().bottom < document.querySelector('.aud-tabs').getBoundingClientRect().top")
                    # Compare coordinates relative to the section, not scroll position.
                    positions.append(root.evaluate("""el => {
                        const r = el.getBoundingClientRect();
                        const panel = el.querySelector('[data-audience-panel]:not([hidden])');
                        const top = selector => panel.querySelector(selector).getBoundingClientRect().top - r.top;
                        return [r.height,el.querySelector('.aud-tabs').getBoundingClientRect().top-r.top,top('h3'),top('.kicker'),top('p:not(.kicker)'),top('.aud-actions')];
                    }"""))
                    if width in (390, 1440):
                        (ROOT / "audience-captures").mkdir(exist_ok=True)
                        root.screenshot(path=str(ROOT / "audience-captures" / f"{name}-{width}-{role}.png"), animations="disabled")
                for position in positions[1:]:
                    assert all(abs(a-b)<2 for a,b in zip(position,positions[0])), (name,width,positions)
                tabs.last.focus()
                page.keyboard.press("Home")
                expect(tabs.first).to_be_focused()
                page.keyboard.press("ArrowRight")
                expect(tabs.nth(1)).to_be_focused()
                expect(tabs.nth(1)).to_have_attribute("aria-selected", "true")
                for opt,count in (("03C",3),("04B",5)):
                    scene=page.locator(f'[data-home-scene="{opt}"]')
                    st=scene.get_by_role("tab")
                    expect(st).to_have_count(count)
                    for j in range(count):
                        st.nth(j).click()
                        expect(st.nth(j)).to_have_attribute("aria-selected","true")
                        expect(scene.get_by_role("tabpanel")).to_have_count(1)
                        assert st.nth(j).evaluate("el=>getComputedStyle(el).color==='rgb(244, 243, 238)'")
                    st.first.click()
                    assert scene.evaluate("el=>getComputedStyle(el).backgroundColor==='rgb(31, 31, 33)'")
                    if opt=="03C": assert "previous roles" not in scene.inner_text().lower()
                    if opt=="04B":
                        st.nth(1).click()
                        expect(st.nth(1)).to_have_attribute("aria-selected","true")
                        st.first.click()
                    if width in (390,1440):
                        scene.screenshot(path=str(ROOT/"audience-captures"/f"{name}-{width}-{opt}.png"),animations="disabled")
                footer=page.locator("footer.cinematic-home-footer")
                expect(footer.locator(".bambu-footer-invite__cta")).to_be_visible()
                assert footer.locator(".bambu-footer-invite__cta").evaluate("el=>getComputedStyle(el).color==='rgb(244, 243, 238)'")
                invitation=footer.locator(".bambu-footer-invite")
                assert invitation.evaluate("el=>getComputedStyle(el).backgroundImage.includes('landlord-lounge.webp')")
                expect(footer.locator(".cinematic-footer-logo")).to_be_visible()
                expect(footer.locator(".footer-brand img")).to_be_hidden()
                assert footer.locator(".cinematic-footer-logo").evaluate("el=>{const r=el.getBoundingClientRect(),p=el.closest('.bambu-footer-invite').getBoundingClientRect(),h=document.querySelector('#bambu-footer-invite-title').getBoundingClientRect();return r.top>=p.top&&r.bottom<=h.top+1&&r.left>=p.left&&r.right<=p.right}")
                assert footer.locator(".bambu-footer-invite__cta").evaluate("el=>getComputedStyle(el).whiteSpace==='nowrap'")
                expect(footer.locator(".bambu-cookie-settings")).to_have_count(1)
                expect(footer.locator(".bambu-company-registration")).to_have_count(1)
                if width in (390,1440):
                    footer.screenshot(path=str(ROOT/"audience-captures"/f"{name}-{width}-footer.png"),animations="disabled")
                assert not errors, errors
                page.close()
                print(f"PASS {name} {width}: all four tabs, images, links, keyboard, overflow", flush=True)
            page = browser.new_page(java_script_enabled=False, viewport={"width":390,"height":844})
            page.goto(base + "/index.html")
            expect(page.locator("#audience-hybrid [data-audience-panel]:visible")).to_have_count(4)
            expect(page.locator("#audience-hybrid [role=tablist]")).to_be_hidden()
            page.close()
            browser.close()
finally:
    server.shutdown()
