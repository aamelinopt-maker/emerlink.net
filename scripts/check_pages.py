from playwright.sync_api import sync_playwright
from urllib.parse import quote
import json
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread

ROOT = Path(__file__).resolve().parents[1]
class QuietHandler(SimpleHTTPRequestHandler):
 def log_message(self, *_): pass
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base_url = f'http://127.0.0.1:{server.server_port}/'
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch()
 for name,path in [('home','emerlink.net/'),('product','карточка товара/products/emerlink-encoder-mini/')]:
  for w in [390,1024,1440]:
   page=browser.new_page(viewport={'width':w,'height':1000});errors=[];failed=[];external=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('response',lambda r:failed.append([r.status,r.url]) if r.status>=400 else None)
   page.route('https://**/*',lambda route:(external.append(route.request.url),route.abort())[1])
   page.goto(base_url+quote(path),wait_until='networkidle')
   page.evaluate('document.querySelectorAll("img").forEach(i=>i.loading="eager")');page.wait_for_timeout(800)
   # Check the restored theme settings and locally loaded icon fonts.
   header = page.locator('#header').bounding_box()
   assert abs(header['height'] - (125 if w == 390 else 104)) < 1
   assert abs(header['width'] - w) < 1
   assert page.locator('#logo .header-logo').is_visible()
   assert page.locator('.footer-1').evaluate("el => getComputedStyle(el).backgroundColor") == 'rgb(43, 43, 43)'
   page.evaluate("document.fonts.load('16px dashicons')")
   assert page.evaluate("document.fonts.check('16px fl-icons') && document.fonts.check('16px dashicons')")
   if w == 390:
    page.locator('a[data-open="#main-menu"]').click()
    page.wait_for_selector('.mfp-ready #main-menu')
    assert page.locator('.mfp-ready #main-menu').is_visible()
    if name == 'product':
     assert not page.locator('.product-sticky-bar').is_visible()
    page.keyboard.press('Escape')
    page.wait_for_selector('.mfp-wrap', state='detached')
   elif w == 1440:
    page.locator('#mega-menu-item-3481 > a').hover()
    page.wait_for_selector('#mega-sub-menu-3481', state='visible')
    page.mouse.move(10, 200)
   page.evaluate('window.scrollTo(0, 700)')
   page.locator('#wpfront-scroll-top-container').click()
   page.wait_for_function('() => window.scrollY === 0')
   assert page.locator('h1').count()==1
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth')
   if name=='product':
    page.locator('[data-gallery-next]').click();assert page.locator('[data-gallery-thumb]').nth(1).get_attribute('aria-selected')=='true'
    page.locator('.product-price-info').click();assert page.locator('.product-price-info').get_attribute('aria-expanded')=='true';page.keyboard.press('Escape')
   if name == 'home':
    assert page.locator('#tz2-hero-cta').evaluate("el => getComputedStyle(el).backgroundColor") == 'rgb(254, 80, 0)'
   page.locator('#tz2-hero-cta').click();assert page.locator('#tz2-quiz-modal').get_attribute('aria-hidden')=='false'
   page.locator('.tz2-quiz__next').click();assert page.locator('.tz2-quiz__validation').is_visible()
   page.locator('[data-choice="live"]').click()
   for _ in range(3):page.locator('.tz2-quiz__next').click()
   page.locator('input[name="email"]').fill('invalid@')
   page.locator('.tz2-quiz__submit').click()
   assert page.locator('.tz2-quiz__validation').is_visible()
   page.locator('input[name="email"]').fill('demo@example.com');page.locator('input[name="consent"]').check();page.locator('.tz2-quiz__submit').click()
   assert page.locator('[data-step="5"]').is_visible();page.keyboard.press('Escape');assert page.locator('#tz2-quiz-modal').get_attribute('aria-hidden')=='true'
   if name=='product':
    page.evaluate('window.scrollTo(0, 700)');page.wait_for_timeout(400)
    page.locator('.product-sticky-bar a').click();assert page.locator('#tz2-quiz-modal').get_attribute('aria-hidden')=='false';page.keyboard.press('Escape')
   broken=page.evaluate('Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)')
   result={'page':name,'width':w,'errors':errors,'failed':failed,'external_requests':external,'broken_images':broken};print(json.dumps(result,ensure_ascii=False),flush=True);results.append(result)
   assert not(errors or failed or broken or external),result
   page.close()
 browser.close()
server.shutdown()
print("Все проверки пройдены: 2 страницы × 3 размера экрана.")
