"""Compare shared UI and exercise responsive layouts on both generated pages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import quote
import argparse
import json
from playwright.sync_api import sync_playwright
from build_pages import PAGES, ROOT, build

WIDTHS = [320, 360, 390, 549, 550, 700, 701, 768, 820, 849, 850, 1024, 1280, 1400, 1401, 1440, 1920]
SELECTORS = ['#header', '#masthead', '#logo .header-logo', '.header-button-1 .button',
             '.header-button-2 .button', '.header-bg-color', '#mega-menu-primary',
             '#footer', '.footer-1', '.copyright-footer', '.tz2-quiz__window',
             '.tz2-quiz__head h2', '.tz2-quiz__step h3', '.tz2-quiz__next',
             '.tz2-quiz__options button', '.tz2-quiz__free textarea']
SNAPSHOT = '''selectors => Object.fromEntries(selectors.map(selector => {
 const el=document.querySelector(selector), s=getComputedStyle(el), r=el.getBoundingClientRect();
 return [selector,{width:r.width,height:r.height,display:s.display,font:s.fontFamily,size:s.fontSize,
 weight:s.fontWeight,line:s.lineHeight,color:s.color,background:s.backgroundColor,radius:s.borderRadius,
 padding:s.padding,position:s.position}];
}))'''


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def compare(a, b, label):
    for selector, values in a.items():
        for prop, expected in values.items():
            actual = b[selector][prop]
            same = abs(actual - expected) < 1 if isinstance(expected, (float, int)) else actual == expected
            assert same, (label, selector, prop, expected, actual)


def run(screenshots=None):
    assert not build(check=True), 'Run python3 scripts/build_pages.py first.'
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    data = {}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for name, path in PAGES.items():
            page = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
            errors, failed, external = [], [], []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('response', lambda response: failed.append(response.url) if response.status >= 400 else None)
            page.route('https://**/*', lambda route: (external.append(route.request.url), route.abort())[1])
            page.goto(base + quote(path.relative_to(ROOT).as_posix()), wait_until='networkidle')
            page.evaluate('document.fonts.ready')
            data[name] = {}
            for width in WIDTHS:
                page.set_viewport_size({'width': width, 'height': 900})
                page.evaluate('window.scrollTo(0, 0)')
                page.wait_for_timeout(150)
                assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (name, width, 'overflow')
                if width == 1024:
                    page.locator('#mega-menu-wrap-primary .mega-menu-toggle button').click()
                    page.wait_for_selector('#mega-menu-wrap-primary .mega-menu-toggle.mega-menu-open')
                    assert page.locator('#mega-menu-primary').is_visible()
                    page.locator('#mega-menu-wrap-primary button.mega-close').click()
                    page.wait_for_selector('#mega-menu-wrap-primary .mega-menu-toggle.mega-menu-open', state='detached')
                states = {'normal': page.evaluate(SNAPSHOT, SELECTORS)}
                page.evaluate("document.getElementById('tz2-hero-cta').click()")
                states['quiz'] = page.evaluate(SNAPSHOT, SELECTORS)
                window = page.locator('.tz2-quiz__window').bounding_box()
                step = page.locator('.tz2-quiz__step.is-active').bounding_box()
                next_button = page.locator('.tz2-quiz__next').bounding_box()
                assert next_button['y'] >= step['y'] + step['height'] - 1, (name, width, 'actions cover step')
                assert next_button['y'] + next_button['height'] <= window['y'] + window['height'], (name, width, 'actions clipped')
                assert window['y'] >= 0 and window['y'] + window['height'] <= 901
                page.locator('.tz2-quiz__close').focus()
                page.keyboard.press('Shift+Tab')
                assert page.locator('.tz2-quiz__next').evaluate('el => el === document.activeElement')
                page.keyboard.press('Tab')
                assert page.locator('.tz2-quiz__close').evaluate('el => el === document.activeElement')
                if screenshots and width in [320, 390, 768, 1440]:
                    page.screenshot(path=str(screenshots / f'{name}-{width}-quiz.png'))
                page.keyboard.press('Escape')
                assert page.locator('#tz2-hero-cta').evaluate('el => el === document.activeElement')
                page.evaluate('window.scrollTo(0, 700)')
                page.wait_for_timeout(200)
                states['scrolled'] = page.evaluate(SNAPSHOT, SELECTORS)
                if name == 'product':
                    bar = page.locator('.product-sticky-bar').bounding_box()
                    if width > 700:
                        header = page.locator('#header .header-wrapper').bounding_box()
                        assert bar['y'] >= header['y'] + header['height'] - 1, (width, 'order bar covers header')
                    else:
                        page.evaluate('window.scrollTo(0, document.documentElement.scrollHeight)')
                        page.wait_for_timeout(100)
                        copyright = page.locator('.copyright-footer').bounding_box()
                        assert copyright['y'] + copyright['height'] <= bar['y'], (width, 'order bar covers footer')
                if screenshots and width in [320, 390, 768, 1440]:
                    page.evaluate('window.scrollTo(0, 0)')
                    page.screenshot(path=str(screenshots / f'{name}-{width}-top.png'))
                data[name][width] = states
                if name == 'product':
                    for state in states:
                        compare(data['home'][width][state], states[state], f'{width}/{state}')
            # Short landscape screens keep the modal actions inside the viewport too.
            for width, height in [(667, 375), (844, 390)]:
                page.set_viewport_size({'width': width, 'height': height})
                page.evaluate("document.getElementById('tz2-hero-cta').click()")
                box = page.locator('.tz2-quiz__next').bounding_box()
                assert box['y'] >= 0 and box['y'] + box['height'] <= height
                page.keyboard.press('Escape')
            assert not (errors or failed or external), (name, errors, failed, external)
            print(f'PASS {name}: {len(WIDTHS)} widths + 2 landscape layouts', flush=True)
            page.close()
        # Follow the same-site mobile navigation rather than jumping to the live site.
        page = browser.new_page(viewport={'width': 390, 'height': 900})
        page.goto(base + 'emerlink.net/', wait_until='networkidle')
        page.locator('a[data-open="#main-menu"]').click()
        page.locator('#menu-item-3440 > button.toggle').click()
        link = page.locator('#menu-item-3443 > a')
        product_url = link.get_attribute('href')
        assert 'emerlink-encoder-mini' in product_url and not product_url.startswith('https://')
        link.click()
        page.wait_for_url('**/emerlink-encoder-mini/index.html')
        page.locator('#logo a').click()
        page.wait_for_url('**/emerlink.net/index.html')
        print('PASS mobile navigation: homepage → product → homepage', flush=True)
        page.wait_for_load_state('networkidle')
        page.close()
        browser.close()
    server.shutdown()
    print('PASS shared UI: identical styles and geometry at all 17 widths in 3 states.')
    return {'widths': WIDTHS, 'landscape': [[667, 375], [844, 390]], 'pages': 2, 'shared_states': 3, 'result': 'pass'}


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--screenshots', type=Path)
    parser.add_argument('--report', type=Path)
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    report = run(args.screenshots)
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
