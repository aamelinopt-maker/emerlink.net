"""Check that native carousel arrows stay outside content and do not move."""
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from check_design import QuietHandler, ROOT


GEOMETRY = '''shell => {
 const slider=shell.querySelector('.slider'), f=jQuery.data(slider,'flickity');
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,width:r.width,height:r.height}};
 return {previous:rect(slider.querySelector('button.previous')),next:rect(slider.querySelector('button.next')),
 viewport:rect(slider.querySelector('.flickity-viewport')),adaptive:f.options.adaptiveHeight,
 slides:f.slides.length,overflow:document.documentElement.scrollWidth-innerWidth};
}'''


def run():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': 1280, 'height': 1000}, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route('https://**/*', lambda route: route.abort())
        page.goto(f'http://127.0.0.1:{server.server_port}/emerlink.net/', wait_until='domcontentloaded')
        page.evaluate('document.fonts.ready')
        page.evaluate('document.querySelectorAll("img").forEach(i => i.loading="eager")')
        for width in [320, 375, 768, 1280, 1920]:
            page.set_viewport_size({'width': width, 'height': 1000})
            for name, section in [
                ('products', '#section_256925425, #section_600968007'),
                ('clients', '#section_1781247055'),
                ('cases', '#section_1678339344'),
            ]:
                shell = page.locator(section).locator('.home-carousel:visible')
                if name == 'products' and 550 <= width <= 849:
                    # The existing tablet layout is a fixed registry grid.
                    assert shell.count() == 0
                    print(f'PASS {width}px products: fixed grid retains its layout', flush=True)
                    continue
                assert shell.count() == 1, (width, name, shell.count())
                shell.scroll_into_view_if_needed()
                slider = shell.locator('.slider')
                page.wait_for_function("el => el.classList.contains('flickity-enabled')", arg=slider.element_handle())
                page.wait_for_timeout(150)
                initial = shell.evaluate(GEOMETRY)
                assert initial['slides'] > 1
                assert slider.locator('button').count() == 2
                for index in range(initial['slides']):
                    slider.evaluate("(el, i) => jQuery.data(el, 'flickity').select(i, false, true)", index)
                    page.wait_for_timeout(30)
                    geometry = shell.evaluate(GEOMETRY)
                    assert geometry['overflow'] == 0, (width, name, 'page overflow')
                    viewport = geometry['viewport']
                    for direction in ['previous', 'next']:
                        button = geometry[direction]
                        assert button['width'] == button['height'] == 44
                        assert 0 <= button['x'] <= width - 44, (width, name, direction, button)
                        for prop in ['x', 'y']:
                            assert abs(button[prop] - initial[direction][prop]) <= 1, (width, name, index, direction, prop, initial, geometry)
                        if width <= 849:
                            assert button['y'] >= viewport['y'] + viewport['height'] + 12
                        elif direction == 'previous':
                            assert button['x'] + button['width'] <= viewport['x']
                        else:
                            assert button['x'] >= viewport['x'] + viewport['width']
                before = slider.evaluate("el => jQuery.data(el, 'flickity').selectedIndex")
                slider.locator('button.next').click()
                assert slider.evaluate("el => jQuery.data(el, 'flickity').selectedIndex") != before
                after_click = shell.evaluate(GEOMETRY)
                for direction in ['previous', 'next']:
                    for prop in ['x', 'y']:
                        assert abs(after_click[direction][prop] - initial[direction][prop]) <= 1
                print(f'PASS {width}px {name}: {initial["slides"]} slides, arrows outside content, <=1px movement', flush=True)
        assert not errors, errors
        browser.close()
    server.shutdown()


if __name__ == '__main__':
    run()
