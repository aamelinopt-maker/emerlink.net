"""Guard against control-only slides and duplicate product-carousel navigation."""
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from check_design import QuietHandler, ROOT


def run():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width in [1280, 1900]:
            page = browser.new_page(viewport={'width': width, 'height': 1000}, reduced_motion='no-preference')
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.route('https://**/*', lambda route: route.abort())
            page.goto(f'http://127.0.0.1:{server.server_port}/emerlink.net/', wait_until='domcontentloaded')
            root = page.locator('#slider-1304382380')
            root.scroll_into_view_if_needed()
            page.wait_for_selector('#slider-1304382380 .flickity-enabled')
            page.evaluate('document.fonts.ready')
            assert root.locator('.flickity-slider > .row').count() == 3
            assert root.locator('button').count() == 2
            assert page.locator('.tz2-product-controls').count() == 0
            assert root.locator('img').count() == 12
            root.locator('.flickity-enabled').evaluate("el => jQuery(el).flickity('stopPlayer')")
            seen = set()
            for _ in range(3):
                active = root.locator('.flickity-slider > .is-selected')
                assert active.count() == 1
                assert active.locator('img').count() == 4
                assert active.bounding_box()['height'] > 200
                seen.add(active.get_attribute('id'))
                root.locator('button.next').evaluate('el => el.click()')
                page.wait_for_timeout(150)
            assert len(seen) == 3, (width, seen)
            before = root.locator('.flickity-slider > .is-selected').get_attribute('id')
            root.locator('.flickity-enabled').evaluate("el => jQuery(el).flickity('playPlayer')")
            page.wait_for_function("before => document.querySelector('#slider-1304382380 .flickity-slider > .is-selected').id !== before", arg=before, timeout=6500)
            active = root.locator('.flickity-slider > .is-selected')
            assert active.get_attribute('id') != before
            assert active.locator('img').count() == 4
            assert root.bounding_box()['height'] > 200
            page.emulate_media(reduced_motion='reduce')
            assert root.locator('.flickity-enabled').evaluate("el => jQuery.data(el, 'flickity').player.state") == 'stopped'
            assert page.locator('video').evaluate_all('videos => videos.every(v => v.paused && !v.autoplay)')
            assert not errors, errors
            print(f'PASS {width}px: 3 product slides, 12 images, 2 arrows; manual/autoplay + reduced motion', flush=True)
            page.close()
        page = browser.new_page(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
        page.goto(f'http://127.0.0.1:{server.server_port}/emerlink.net/', wait_until='domcontentloaded')
        page.locator('#slider-1304382380').scroll_into_view_if_needed()
        page.wait_for_selector('#slider-1304382380 .flickity-enabled')
        assert page.locator('#slider-1304382380 .flickity-enabled').evaluate("el => !jQuery.data(el, 'flickity').options.autoPlay")
        assert page.locator('video').evaluate_all('videos => videos.every(v => v.paused && !v.autoplay)')
        print('PASS initial reduced motion: autoplay disabled before carousel initialization', flush=True)
        page.close()
        browser.close()
    server.shutdown()


if __name__ == '__main__':
    run()
