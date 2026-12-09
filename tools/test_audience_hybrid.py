"""Independent acceptance for the approved homepage audience gallery.

The earlier full-screen chapter/snap design has been superseded by ordinary
scrolling. This gate owns the four audience journeys and adjacent homepage
sections; site-quality owns the wider site matrix.
"""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import traceback

from playwright.sync_api import expect, sync_playwright
from test_cross_engine import Handler

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "audience-captures"
AUDIENCES = [
    ("occupier", "tenants", "Occupiers", "/assets/r3/materials.webp",
     "weigh up space, cost and consider all available options before committing"),
    ("landlord", "landlords", "Landlords", "/assets/r3/cata.webp",
     "collaborative planning for refurbishments, strip-outs, new Cat A or Cat A+ tenant-ready requirements"),
    ("operator", "operators", "Workspace Operators", "/assets/r3/furniture.webp",
     "capacity, amenities and fit-out costs against the operating model"),
    ("agent", "agents", "Agents", "/assets/visuals/cult-audience/landlord-lounge.webp",
     "use the space and collaborate on marketing for disposal"),
]


def ready(page, base):
    response = page.goto(base + "/", wait_until="load")
    assert response and response.ok
    page.wait_for_function("document.documentElement.dataset.editorialMounted==='true'")
    expect(page.locator("#audience-hybrid")).to_have_attribute("data-paper-enhanced", "true")
    page.evaluate("document.fonts.ready")


def no_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2"), "Page overflows horizontally"


def decoded(image):
    assert image.evaluate("""async e=>{
      e.loading='eager';await e.decode();
      const w=Number(e.getAttribute('width')),h=Number(e.getAttribute('height'));
      return e.naturalWidth>0&&w>0&&h>0&&Math.abs(w/h-e.naturalWidth/e.naturalHeight)<.005;
    }"""), image.get_attribute("src")


def selected(root, index):
    tabs = root.get_by_role("tab")
    role = AUDIENCES[index][0]
    expect(tabs.nth(index)).to_have_attribute("aria-selected", "true")
    assert tabs.evaluate_all("els=>els.filter(e=>e.tabIndex===0).length===1")
    expect(root.locator("[data-audience-panel]:visible")).to_have_count(1)
    expect(root.locator("[data-audience-photo]:visible")).to_have_count(1)
    panel = root.locator(f'[data-audience-panel="{role}"]')
    photo = root.locator(f'[data-audience-photo="{role}"]')
    expect(panel).to_be_visible(); expect(photo).to_be_visible()
    assert panel.get_attribute("id") == tabs.nth(index).get_attribute("aria-controls")
    assert panel.get_attribute("aria-labelledby") == tabs.nth(index).get_attribute("id")
    assert panel.evaluate("e=>!e.inert")
    assert root.locator("[data-audience-panel][hidden]").evaluate_all("els=>els.every(e=>e.inert)")
    return panel, photo


def check_audiences(page, base, engine, width):
    root = page.locator("#audience-hybrid")
    root.scroll_into_view_if_needed()
    tabs = root.get_by_role("tab")
    expect(tabs).to_have_count(4)
    expect(tabs).to_have_text(["Occupiers", "Landlords", "Operators", "Agents"])
    expect(root.locator("#audiences-heading")).to_have_text("Who we work with")
    expect(root.locator("[data-audience-photo]")).to_have_count(4)
    assert len(set(root.locator("[data-audience-photo]").evaluate_all("els=>els.map(e=>e.src)"))) == 4
    selected(root, 0)
    for index, (role, path, heading, image, wording) in enumerate(AUDIENCES):
        tabs.nth(index).click()
        panel, photo = selected(root, index)
        expect(panel.locator("h3")).to_have_text(heading)
        expect(panel.locator("p:not(.kicker)")).to_contain_text(wording)
        assert panel.locator(".kicker").inner_text().strip()
        detail = panel.locator(".paper-detail")
        brief = panel.locator(".paper-brief")
        expect(detail).to_have_attribute("href", "/" + path)
        expect(brief).to_have_attribute("href", "/contact?role=" + role + "#project-brief")
        expect(photo).to_have_attribute("src", image)
        decoded(photo)
        assert photo.evaluate("e=>getComputedStyle(e).objectFit==='cover'&&Number(getComputedStyle(e).opacity)===1")
        assert tabs.nth(index).evaluate("e=>e.getBoundingClientRect().height>=44")
        # Preserve readable text and photos in the stacked phone composition
        # and the desktop columns, without imposing obsolete fixed coordinates.
        assert panel.evaluate("e=>e.scrollWidth<=e.clientWidth+2&&e.scrollHeight<=e.clientHeight+2")
        assert root.evaluate("""e=>{
          const a=e.querySelector('.paper-audience-photos').getBoundingClientRect();
          const b=e.querySelector('[data-audience-panel]:not([hidden])').getBoundingClientRect();
          return a.bottom<=b.top+2||b.bottom<=a.top+2||a.right<=b.left+2||b.right<=a.left+2;
        }""")
        for link in (detail, brief):
            link.scroll_into_view_if_needed()
            assert link.evaluate("e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.left>=-2&&r.right<=innerWidth+2}")
        no_overflow(page)
        if width in (390, 1440):
            root.screenshot(path=str(OUT / f"{engine}-{width}-{role}.png"), animations="disabled")
        # Actual navigation once per engine. Every width checks the visible
        # link's pairing; back navigation must restore the selected audience.
        if width == 390:
            detail.click()
            page.wait_for_url("**/" + path)
            expect(page.locator("main h1")).to_be_visible()
            page.go_back(wait_until="load")
            expect(root).to_have_attribute("data-paper-enhanced", "true")
            selected(root, index)
            root.locator(f'[data-audience-panel="{role}"] .paper-brief').click()
            page.wait_for_url("**/contact?role=" + role + "#project-brief")
            expect(page.locator(f'#project-brief-builder [name="private-role"][value="{role}"]')).to_be_checked()
            expect(page.locator('#project-brief-builder [data-brief-step="decision"]')).to_be_visible()
            page.go_back(wait_until="load")
            expect(root).to_have_attribute("data-paper-enhanced", "true")
            selected(root, index)
    # Roving focus, direct endpoints, both arrow directions and wrapping.
    tabs.last.focus()
    for key, index in (("Home", 0), ("ArrowRight", 1), ("End", 3), ("ArrowRight", 0), ("ArrowLeft", 3)):
        page.keyboard.press(key)
        expect(tabs.nth(index)).to_be_focused()
        selected(root, index)
    page.keyboard.press("Home")
    no_overflow(page)


def check_homepage(page, engine, width):
    assert page.evaluate("getComputedStyle(document.documentElement).scrollSnapType==='none'")
    why = page.locator("section.why-drawing")
    expect(why).to_be_visible()
    expect(why.locator(".why-drawing-reason")).to_have_count(3)
    expect(why.locator(".why-drawing-reason h3")).to_have_text([
        "Experience that informs decisions.", "Commercial clarity from the outset.", "Directors who stay involved."])
    expect(why.locator(".bambu-experience-years")).to_have_text("30 years")
    decoded(why.locator(".why-drawing-art img"))
    gallery = page.locator("#home-experience [data-project-gallery]")
    expect(gallery.locator("[data-project-tab]")).to_have_count(3)
    expect(gallery.locator(".bambu-project-photo")).to_have_count(10)
    for index, name in enumerate(("Havas Media", "SAGA", "MSCI")):
        gallery.locator("[data-project-tab]").nth(index).click()
        panel = gallery.locator("[data-project-panel]:visible")
        expect(panel).to_have_count(1)
        expect(panel.locator("h3")).to_have_text(name)
        expect(panel.locator(".bambu-project-description")).to_have_count(3)
        assert panel.locator(".bambu-project-copy").evaluate("e=>e.scrollHeight<=e.clientHeight+2&&e.scrollWidth<=e.clientWidth+2")
        no_overflow(page)
    process = page.locator("#home-process-entry")
    expect(process.locator(".paper-process-step:visible")).to_have_count(5)
    expect(process.locator(".paper-process-step h3").last).to_have_text("Handover & completion")
    expect(process.locator("a.paper-link")).to_have_attribute("href", "/approach")
    decoded(process.locator(".paper-process-art img"))
    # Check forward and reverse reachability without requiring retired chapter
    # heights, fixed tab coordinates or wheel-capture behaviour.
    for selector in (".paper-welcome", ".why-drawing", "#audience-hybrid", "#home-experience", "#home-process-entry", ".relaunch-utility", "#audience-hybrid"):
        section = page.locator(selector)
        section.scroll_into_view_if_needed()
        assert section.evaluate("e=>{const r=e.getBoundingClientRect();return r.height>0&&r.bottom>0&&r.top<innerHeight}")
        no_overflow(page)
    footer = page.locator("footer.bambu-photo-footer")
    expect(footer.locator(".bambu-photo-contact")).to_have_attribute("href", "/contact")
    expect(footer.locator(".bambu-footer-wordmark")).to_have_count(1)
    assert footer.locator(".bambu-photo-invitation").evaluate("e=>getComputedStyle(e).backgroundImage.includes('landlord-lounge.webp')")
    privacy = footer.locator("a[href='/privacy#cookie-choices']")
    privacy.scroll_into_view_if_needed(); expect(privacy).to_be_visible()
    if width in (390, 1440):
        footer.screenshot(path=str(OUT / f"{engine}-{width}-footer.png"), animations="disabled")
    footer.locator(".bambu-photo-back").click()
    page.wait_for_function("scrollY<=3")
    # This emulates changed viewport height, not physical Safari chrome.
    if width == 390:
        for height in (944, 844):
            page.set_viewport_size({"width": width, "height": height})
            expect(page.locator(".paper-welcome h1")).to_be_visible()
            no_overflow(page)


def check_no_script(browser, base):
    context = browser.new_context(java_script_enabled=False, viewport={"width": 390, "height": 844})
    context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
    page = context.new_page()
    try:
        response = page.goto(base + "/", wait_until="load")
        assert response and response.ok
        root = page.locator("#audience-hybrid")
        expect(root.locator("[data-audience-panel]:visible")).to_have_count(4)
        expect(root.locator("[role=tablist]")).to_be_hidden()
        for role, path, heading, image, wording in AUDIENCES:
            panel = root.locator(f'[data-audience-panel="{role}"]')
            panel.scroll_into_view_if_needed()
            expect(panel.locator("h3")).to_have_text(heading)
            expect(panel.locator("p:not(.kicker)")).to_contain_text(wording)
            expect(panel.locator(".paper-detail")).to_have_attribute("href", "/" + path)
            expect(panel.locator(".paper-brief")).to_have_attribute("href", "/contact?role=" + role + "#project-brief")
        expect(page.locator("#home-experience [data-project-panel]:visible")).to_have_count(3)
        expect(page.locator("#home-process-entry .paper-process-step:visible")).to_have_count(5)
        no_overflow(page)
    finally:
        context.close()


def main():
    OUT.mkdir(exist_ok=True)
    failures = []
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as pw:
                for name in ("chromium", "webkit"):
                    browser = getattr(pw, name).launch()
                    for width, height in ((320, 844), (390, 844), (430, 844), (768, 1024), (1440, 900)):
                        context = browser.new_context(viewport={"width": width, "height": height}, is_mobile=width<=768, has_touch=width<=768, reduced_motion="reduce")
                        context.route("**/*", lambda route: route.continue_() if route.request.method in ("GET", "HEAD") and route.request.url.startswith(base + "/") else route.abort())
                        page = context.new_page(); errors = []
                        page.on("pageerror", lambda error: errors.append(str(error)))
                        try:
                            ready(page, base)
                            check_audiences(page, base, name, width)
                            check_homepage(page, name, width)
                            assert not errors, errors
                            print(f"PASS {name} {width}: four audiences, images, journeys, keyboard and current homepage", flush=True)
                        except Exception as error:
                            failures.append({"engine": name, "width": width, "error": str(error), "trace": traceback.format_exc()})
                            page.screenshot(path=str(OUT / f"{name}-{width}-failure.png"), animations="disabled")
                        finally:
                            context.close()
                    try:
                        check_no_script(browser, base)
                        print(f"PASS {name}: readable no-JavaScript content and links", flush=True)
                    except Exception as error:
                        failures.append({"engine": name, "javascript": False, "error": str(error), "trace": traceback.format_exc()})
                    finally:
                        browser.close()
        finally:
            server.shutdown()
    (OUT / "audience-results.json").write_text(json.dumps({"failures": failures, "physical_devices": False}, indent=2))
    assert not failures, failures


if __name__ == "__main__":
    main()
