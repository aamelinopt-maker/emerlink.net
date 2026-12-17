"""Verify that the current homepage does not depend on JS to replace legacy markup."""
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from check_design import QuietHandler, ROOT

class FirstPaintHandler(QuietHandler):
    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            # Closing a cold-load context cancels the background video download.
            pass


EXPECTED = 'Эмерлинк — лучшие экспертные решения для профессионалов в области обработки и доставки видео для цифрового телерадиовещания'


def run():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(FirstPaintHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/emerlink.net/'
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width in [390, 1440]:
            # With JS completely disabled the final content and structure must already exist.
            context = browser.new_context(java_script_enabled=False, viewport={'width': width, 'height': 900})
            page = context.new_page()
            page.route('https://**/*', lambda route: route.abort())
            page.goto(url, wait_until='domcontentloaded')
            assert page.locator('h1').inner_text() == EXPECTED
            assert page.locator('.tz2-hero-points li').count() == 4
            assert page.locator('#tz2-hero-cta').count() == 1
            for section in ['tz2-native-about', 'tz2-native-proof', 'tz2-native-news', 'tz2-feedback', 'tz2-subscribe']:
                assert page.locator('#' + section).count() == 1
            assert page.locator('#text-2497614942').count() == 0
            context.close()

            # Cold cache, latency and slower CPU reproduce the first-load conditions.
            context = browser.new_context(viewport={'width': width, 'height': 900})
            page = context.new_page()
            session = context.new_cdp_session(page)
            session.send('Network.enable')
            session.send('Network.setCacheDisabled', {'cacheDisabled': True})
            session.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 100, 'downloadThroughput': 500000, 'uploadThroughput': 100000})
            session.send('Emulation.setCPUThrottlingRate', {'rate': 4})
            page.route('https://**/*', lambda route: route.abort())
            page.add_init_script('''
                window.heroFrames = [];
                const capture = () => {
                    const h = document.querySelector('#text-2129832142');
                    const title = document.querySelector('h1');
                    if (h && title) window.heroFrames.push({text: title.textContent,
                        size: getComputedStyle(title).fontSize,
                        points: document.querySelectorAll('.tz2-hero-points li').length});
                    if (performance.now() < 15000) requestAnimationFrame(capture);
                };
                requestAnimationFrame(capture);
            ''')
            page.goto(url, wait_until='domcontentloaded')
            page.evaluate('document.fonts.ready')
            page.wait_for_timeout(500)
            frames = page.evaluate('window.heroFrames')
            assert frames and all(f['text'] == EXPECTED and f['points'] == 4 for f in frames)
            assert len({f['size'] for f in frames}) == 1, 'Hero typography changes during startup.'
            assert page.locator('#tz2-hero-cta').evaluate('el => getComputedStyle(el).backgroundColor') == 'rgb(254, 80, 0)'
            assert page.evaluate('document.fonts.check("700 30px montserrat_bold")')
            head_order = page.evaluate('''() => {
                const nodes = [...document.head.children];
                const lastStyle = Math.max(...nodes.map((el, i) => el.matches('link[rel="stylesheet"]') ? i : -1));
                const firstScript = nodes.findIndex(el => el.matches('script'));
                return lastStyle < firstScript;
            }''')
            assert head_order, 'Render styles must precede parser-blocking scripts.'
            print(f'PASS first load {width}px: no-JS markup, cold cache, 100 ms latency, 4× CPU slowdown', flush=True)
            context.close()
        browser.close()
    server.shutdown()


if __name__ == '__main__':
    run()
