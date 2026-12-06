"""Independent acceptance for the homepage audience selector."""
from pathlib import Path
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
                expect(why.locator("svg, button")).to_have_count(0)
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
                else:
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
                expect(root.locator(".r2-num, .audience-vignette, .panel-icon, svg")).to_have_count(0)
                photos = root.locator("[data-audience-photo]")
                expect(photos).to_have_count(4)
                assert len(set(photos.evaluate_all("imgs => imgs.map(i => i.src)"))) == 4
                assert root.evaluate("el => Math.abs(el.getBoundingClientRect().width - innerWidth) < 3"), (name, width, "full bleed")
                assert root.locator("#audiences-heading").evaluate("el => getComputedStyle(el).textTransform === 'none'")
                assert tabs.first.evaluate("el => getComputedStyle(el).textTransform === 'uppercase'")
                assert root.locator(".audience-hybrid-tabs").evaluate("el => getComputedStyle(el).borderTopRightRadius === '5px'")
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
                    expect(img).to_have_class("audience-hybrid-photo is-active")
                    expected_photos = {"occupier": "/assets/projects/havas-user-10-02.jpg", "landlord": "/assets/projects/havas-user-glazed-corridor.jpg", "operator": "/assets/visuals/cult-audience/operator-cafe.webp", "agent": "/assets/visuals/cult-audience/landlord-lounge.webp"}
                    expect(img).to_have_attribute("src", expected_photos[role])
                    expect(panel.locator(".audience-hybrid-source-note")).to_have_count(0)
                    assert tabs.nth(i).evaluate("el => getComputedStyle(el).backgroundColor === 'rgb(184, 155, 104)'"), (name, width, role, "bronze active")
                    assert tabs.nth(i).evaluate("el => getComputedStyle(el).color === 'rgb(31, 31, 33)'"), (name, width, role, "charcoal active text")
                    assert panel.locator(".audience-hybrid-kicker").evaluate("el => getComputedStyle(el).color === 'rgb(184, 155, 104)'")
                    if width <= 700:
                        assert root.evaluate("el => el.getBoundingClientRect().height >= innerHeight - 2"), (name, width, role, "full mobile screen")
                        assert root.locator(".audience-hybrid-inner").evaluate("el => parseFloat(getComputedStyle(el).paddingTop) >= 64")
                        assert root.locator(".audience-hybrid-intro").evaluate("el => parseFloat(getComputedStyle(el).paddingBottom) >= 115")
                    img.scroll_into_view_if_needed()
                    assert img.evaluate("(img) => img.decode().then(() => img.naturalWidth > 0)"), role
                    assert root.evaluate("el => el.scrollWidth <= el.clientWidth + 2"), (name, width, role)
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), (name, width, role)
                    assert tabs.nth(i).evaluate("el => el.getBoundingClientRect().height >= 44")
                    assert panel.evaluate("el => el.getBoundingClientRect().top >= document.querySelector(\'.audience-hybrid-tabs\').getBoundingClientRect().bottom - 1")
                    # Compare coordinates relative to the section, not scroll position.
                    positions.append(root.evaluate("""el => {
                        const r = el.getBoundingClientRect();
                        const panel = el.querySelector('[data-audience-panel]:not([hidden])');
                        const top = selector => panel.querySelector(selector).getBoundingClientRect().top - r.top;
                        return [r.height,el.querySelector('.audience-hybrid-tabs').getBoundingClientRect().top-r.top,top('h3'),top('.audience-hybrid-kicker'),top('.audience-hybrid-description'),top('.audience-hybrid-actions')];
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
