"""Verify the shared masthead, Team disclosures and editorial links across engines."""
import os
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from test_cross_engine import Handler

ROOT = Path(__file__).resolve().parents[1]
MENU = [
    'About us', 'Our experience', 'Our services', 'How we work',
    'Who we work with', 'Journal', 'Get in touch',
]
CORE_ROUTES = ['/', '/about', '/team', '/contact', '/journal', '/journal-introducing-bambu',
               '/journal-higher-risk-buildings', '/case-studies', '/services', '/approach',
               '/tenants', '/landlords', '/operators']
PROFILES = {
    'chromium': [(360, 800, True), (412, 915, True), (950, 800, False),
                 (951, 800, False), (1280, 800, False), (1920, 1080, False)],
    'webkit': [(375, 667, True), (390, 844, True), (768, 1024, True),
               (1024, 768, True), (1440, 900, False)],
    'firefox': [(390, 844, True), (1366, 768, False), (1920, 1080, False)],
}


def masthead(page, mobile_menu):
    expect(page.locator('header .logo')).to_have_attribute('href', '/')
    logo = page.locator('header img.unified-wordmark')
    expect(logo).to_be_visible()
    geometry = logo.evaluate("""async image => {
        await image.decode();
        const { x, width, height } = image.getBoundingClientRect();
        return { x, width, height, natural: image.naturalWidth };
    }""")
    assert geometry['natural'] > 500 and 0 <= geometry['x'] <= 102, geometry
    assert geometry['width'] > 115 and abs(geometry['width'] / geometry['height'] - 540 / 155) < .06, geometry
    expect(page.locator('head link[rel=icon][type="image/png"]')).to_have_count(1)
    expect(page.locator('head link[rel=icon][type="image/svg+xml"]')).to_have_count(1)
    expect(page.locator('header .mobile-nav' if mobile_menu else 'header .desktop-nav')).to_be_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 2')


def menu_order(page, mobile_menu, touch):
    if mobile_menu:
        menu = page.locator('header .mobile-nav')
        menu.locator(':scope > summary').click()
        items = menu.locator('nav > a, nav > details > summary')
        about = menu.locator('[data-nav-group=about] > summary')
    else:
        menu = page.locator('header .desktop-nav')
        items = menu.locator(':scope > a, :scope > div > button')
        about = menu.locator('[data-nav-group=about] > button')
    assert [label.strip(' ⌄+−↗') for label in items.all_text_contents()] == MENU
    (about.tap if touch else about.click)()
    expect(menu.get_by_role('link', name='Our Story')).to_be_visible()
    expect(menu.get_by_role('link', name='Meet the Team')).to_be_visible()
    menu.get_by_role('link', name='Meet the Team').click()
    expect(page.locator('main h1')).to_have_text('Meet the Team.')


def team_details(page, touch):
    first = page.locator('.team-card').first
    details = first.locator('details')
    summary = details.locator('summary')
    title = first.locator('.team-card-title')
    expect(title).to_contain_text('Founder · Managing Director')
    expect(page.locator('.team-card--nico .team-card-title')).to_contain_text('Nico Viza-Goghiu')
    expect(page.locator('.team-card--roberto .team-card-title')).to_contain_text('Roberto')
    expect(page.locator('.team-card')).to_have_count(7)
    expect(details).not_to_have_attribute('open', '')
    if not touch:
        summary.hover()
        expect(details).to_have_attribute('open', '')
        expect(title).to_contain_text('Founder')
        page.mouse.move(0, 0)
        expect(details).not_to_have_attribute('open', '')
        summary.focus()
        page.keyboard.press('Enter')
    else:
        summary.tap()
    expect(details).to_have_attribute('open', '')
    expect(details.locator('p')).to_be_visible()
    expect(title).to_contain_text('Founder')
    if touch:
        summary.tap()
    else:
        page.keyboard.press('Escape')
    expect(details).not_to_have_attribute('open', '')


def test_profile(browser, base, width, height, touch, screenshots, engine):
    mobile_menu = width <= 950
    context = browser.new_context(viewport={'width': width, 'height': height}, has_touch=touch,
                                  is_mobile=touch and engine != 'firefox',
                                  device_scale_factor=2 if touch else 1, reduced_motion='reduce')
    context.add_init_script("localStorage.setItem('bambu-analytics-consent-v1','rejected')")
    context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
    page = context.new_page()
    all_routes = sorted({'/' + p.stem for p in ROOT.glob('*.html')
                         if '<nav class="desktop-nav"' in p.read_text()} | set(CORE_ROUTES))
    routes = all_routes if width in (390, 412, 1280, 1366, 1440) else CORE_ROUTES
    for route in routes:
        response = page.goto(base + route, wait_until='load')
        assert response and response.ok, (engine, width, route)
        try:
            masthead(page, mobile_menu)
        except (AssertionError, TimeoutError) as error:
            raise AssertionError(f'{engine} {width}px {route}: {error}') from error

    page.goto(base + '/')
    if screenshots and engine == 'chromium' and width in (412, 1280):
        page.screenshot(path=screenshots / f'homepage-{width}.png')
    menu_order(page, mobile_menu, touch)
    team_details(page, touch)
    page.goto(base + '/contact')
    expect(page.locator('.bambu-contact-office')).to_be_visible()
    expect(page.locator('footer .bambu-office-address')).to_contain_text('Unit 8 Tavis House Business Centre')
    page.goto(base + '/journal')
    expect(page.locator('#higher-risk-buildings .journal-read-link')).to_have_attribute(
        'href', '/journal-higher-risk-buildings')
    page.locator('#journal-start .journal-read-link').click()
    expect(page.locator('main h1')).to_have_text('Introducing the new BAMBU Interiors')
    if screenshots and engine == 'chromium' and width in (412, 1280):
        for route in ('about', 'team', 'journal-introducing-bambu', 'contact'):
            page.goto(base + '/' + route, wait_until='load')
            page.evaluate("""async () => {
                await Promise.allSettled([...document.images].map(image => {
                    image.loading = 'eager'; return image.decode();
                }));
            }""")
            page.screenshot(path=screenshots / f'{route}-{width}.png', full_page=True)
        page.goto(base + '/')
        if mobile_menu:
            page.locator('header .mobile-nav > summary').click()
            page.locator('header [data-nav-group=about] > summary').click()
        else:
            page.locator('header [data-nav-group=about] > button').click()
        page.screenshot(path=screenshots / f'menu-{width}.png')
        page.goto(base + '/team', wait_until='load')
        page.locator('.team-card').first.scroll_into_view_if_needed()
        summary = page.locator('.team-card summary').first
        (summary.tap if touch else summary.hover)()
        page.screenshot(path=screenshots / f'role-{width}.png')
    context.close()
    print(f'PASS {engine} {width} × {height}: {len(routes)} routes, logo, menu, Team, locations and Journal', flush=True)


def main():
    selected = os.getenv('BAMBU_REVIEW_ENGINES', 'chromium,webkit,firefox').split(',')
    destination = os.getenv('BAMBU_REVIEW_SCREENSHOTS')
    screenshots = Path(destination) if destination else None
    if screenshots:
        screenshots.mkdir(parents=True, exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{server.server_port}'
        with sync_playwright() as playwright:
            for engine in selected:
                executable = os.getenv('BAMBU_CHROMIUM') if engine == 'chromium' else None
                browser = getattr(playwright, engine).launch(executable_path=executable)
                for width, height, touch in PROFILES[engine]:
                    test_profile(browser, base, width, height, touch, screenshots, engine)
                browser.close()


if __name__ == '__main__':
    main()
