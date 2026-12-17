"""Render shared site components into both portable HTML pages."""
from hashlib import sha256
from pathlib import Path
import os
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    'home': ROOT / 'emerlink.net/index.html',
    'product': ROOT / 'карточка товара/products/emerlink-encoder-mini/index.html',
}


def relative(target, page):
    return Path(os.path.relpath(target, page.parent)).as_posix()


def versioned(target, page):
    version = sha256(target.read_bytes()).hexdigest()[:10]
    return f'{relative(target, page)}?v={version}'


def render(name, page, kind):
    text = (ROOT / 'templates' / f'{name}.html.in').read_text()
    paths = {
        'home': relative(PAGES['home'], page),
        'product': relative(PAGES['product'], page),
        'assets': relative(ROOT / 'assets', page),
        'privacy': relative(ROOT / 'emerlink.net/wp-content/uploads/2025/11/Soglasie.pdf', page),
    }
    for key, path in paths.items():
        text = text.replace('{{' + key + '}}', path)
    if kind == 'product' and name in ('header', 'mobile-menu'):
        text = re.sub(
            r'(<a\b[^>]*href="' + re.escape(paths['product']) + r'")',
            r'\1 aria-current="page"', text,
        )
        for item, active in [('mega-menu-item-3481', 'mega-current-page-ancestor'),
                             ('menu-item-3440', 'current-menu-ancestor'),
                             ('menu-item-3443', 'current-menu-item')]:
            text = re.sub(r'(<li\b[^>]*class=")([^\"]+)("[^>]*id="' + item + '")',
                          lambda m: m[1] + m[2] + ' ' + active + m[3], text)
    return text.rstrip()


def build(check=False):
    changed = []
    for kind, page in PAGES.items():
        original = page.read_text()
        text = original
        for name in ('header', 'footer'):
            text = re.sub(r'<' + name + r'\b.*?</' + name + '>',
                          lambda _: render(name, page, kind), text, flags=re.S)
        text = re.sub(r'<!-- site:mobile-menu:start -->.*?<!-- site:mobile-menu:end -->',
                      lambda _: '<!-- site:mobile-menu:start -->\n' + render('mobile-menu', page, kind) + '\n<!-- site:mobile-menu:end -->',
                      text, flags=re.S)
        text = re.sub(r'<!-- site:quiz:start -->.*?<!-- site:quiz:end -->', '', text, flags=re.S)
        text = re.sub(r'<script\b[^>]*src="[^\"]*/quiz\.js[^\"]*"[^>]*></script>', '', text)
        quiz = '<!-- site:quiz:start -->\n' + render('quiz', page, kind) + '\n<!-- site:quiz:end -->\n'
        text = text.replace('</body>', quiz + '<script src="' + versioned(ROOT / 'assets/quiz.js', page) + '"></script>\n</body>')
        text = re.sub(r'<!-- site:critical-assets:start -->.*?<!-- site:critical-assets:end -->', '', text, flags=re.S)
        text = re.sub(r'<link\b[^>]*rel="stylesheet"[^>]*>', '', text)
        styles = '\n'.join('<link href="' + versioned(ROOT / 'assets' / css, page) + '" rel="stylesheet"/>'
                           for css in ['base.css', f'{kind}.css', 'theme-settings.css', 'site.css'])
        fonts = ['montserrat-theme.woff2', '3322a44f0f475145a763.woff2', '137b6f8757d7ffb1769d.woff2', 'fl-icons.woff2', 'dashicons.woff']
        preloads = '\n'.join('<link rel="preload" as="font" type="font/' + ('woff2' if name.endswith('.woff2') else 'woff') + '" crossorigin="anonymous" href="' + relative(ROOT / 'assets' / name, page) + '"/>' for name in fonts)
        critical = '<!-- site:critical-assets:start -->\n' + preloads + '\n' + styles + '\n<!-- site:critical-assets:end -->\n'
        charset = re.search(r'<meta\b[^>]*charset[^>]*>', text)
        assert charset, 'A UTF-8 charset declaration must precede critical assets.'
        text = text[:charset.end()] + '\n' + critical + text[charset.end():]
        # Share the actual menu library and lazy-loaded theme chunks as well.
        text = re.sub(r'<script\b[^>]*src="[^\"]*/3f6c13fecc76eb097788\.js[^\"]*"[^>]*></script>', '', text)
        chunk_base = relative(ROOT / 'emerlink.net/wp-content/themes/flatsome/assets', page) + '/'
        text = re.sub(r"flatsomeVars\.assets_url='[^']+'", "flatsomeVars.assets_url='" + chunk_base + "'", text)
        for path in [ROOT / 'assets/demo.js', ROOT / 'emerlink.net/tz2-local.js', ROOT / 'карточка товара/product-card.js']:
            rel = relative(path, page)
            text = re.sub(r'src="' + re.escape(rel) + r'(?:\?[^\"]*)?"', 'src="' + versioned(path, page) + '"', text)
        text = re.sub(r'\n[\t ]*\n+', '\n', text).rstrip() + '\n'
        if text != original:
            changed.append(str(page.relative_to(ROOT)))
            if not check:
                page.write_text(text)
    return changed


if __name__ == '__main__':
    import sys
    check = '--check' in sys.argv
    changed = build(check=check)
    if check and changed:
        raise SystemExit('Shared templates need rebuilding: ' + ', '.join(changed))
    print('Shared pages are current.' if check else 'Rendered: ' + ', '.join(PAGES))
