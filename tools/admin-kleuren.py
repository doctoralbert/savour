"""Maakt css/admin-kleuren.css: de vaste kleuren van het oude, donkere beheer omgezet naar de kleurvariabelen van
het beheer (--a-ink, --a-card, ...), zodat alles in het lichte én het donkere thema leesbaar is (css/admin-licht.css).

Draaien na een wijziging in de CSS van het beheer:  py -3 tools/admin-kleuren.py   (of python3)

Werkwijze: elke regel in base/components/pro/app-style/app-nav.css waarvan de selector een klasse uit het beheer
bevat, krijgt een kopie onder .admin-shell met alleen kleur, achtergrond, rand, fill en stroke, vertaald naar een
variabele op grond van de helderheid (en goud, rood of groen). css/admin-licht.css laadt daarna en wint waar nodig.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ['base.css', 'components.css', 'pro.css', 'app-style.css', 'app-nav.css']
# Klassen die alleen in het beheer voorkomen (voorvoegsels). Algemene klassen (btn, field, ...) niet: die horen bij de app.
PREFIXES = (
    'admin-', 'kpi', 'fin-', 'adsense-', 'news-', 'home-', 'inbox', 'funnel', 'chart-', 'traffic-', 'search-',
    'reminder-', 'allergen-pick', 'growth-', 'online-top'
)
SKIP = ('body.savour-light', 'html.site-light', '.site-light', 'savour-light')

COLOR = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b')


def rgba(c):
    c = c.strip()
    if c == 'white':
        return 255, 255, 255, 1
    if c == 'black':
        return 0, 0, 0, 1
    if c.startswith('#'):
        h = c[1:]
        if len(h) in (3, 4):
            h = ''.join(x * 2 for x in h)
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1
        return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a
    n = [float(x) for x in re.findall(r'[\d.]+', c)]
    return n[0], n[1], n[2], (n[3] if len(n) > 3 else 1)


def lum(r, g, b):
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255


def kind(r, g, b):
    if r > 150 and g > 110 and b < 160 and r - b > 50 and r >= g:
        return 'gold'
    if r > 150 and r - g > 50 and r - b > 40:
        return 'red'
    if g > 120 and g - r > 25 and g - b > 10:
        return 'green'
    return 'grey'


def text_var(c):
    r, g, b, a = rgba(c)
    k = kind(r, g, b)
    if k == 'gold':
        return 'var(--a-gold-text)'
    if k == 'red':
        return 'var(--a-bad)'
    if k == 'green':
        return 'var(--a-good)'
    L = lum(r, g, b)
    if a < 0.5:
        return 'var(--a-ink-3)'
    if L > 0.82:
        return 'var(--a-ink)'
    if L > 0.6:
        return 'var(--a-ink-2)'
    if L > 0.25:
        return 'var(--a-ink-3)'
    return 'var(--a-ink)'


def bg_var(c):
    r, g, b, a = rgba(c)
    k = kind(r, g, b)
    if a == 0:
        return 'transparent'
    if k == 'gold':
        return 'var(--a-gold-soft)' if a < 0.5 else 'var(--a-gold-brand)'
    if k == 'red':
        return 'var(--a-bad-bg)' if a < 0.5 else 'var(--a-bad)'
    if k == 'green':
        return 'var(--a-good-bg)' if a < 0.5 else 'var(--a-good)'
    L = lum(r, g, b)
    if L > 0.6 and a < 0.3:
        return 'var(--a-tint)'
    if L > 0.6:
        return 'var(--a-card)'
    return 'var(--a-card)' if a > 0.5 else 'var(--a-tint)'


def line_var(c):
    r, g, b, a = rgba(c)
    k = kind(r, g, b)
    if k == 'gold':
        return 'var(--a-gold)'
    if k == 'red':
        return 'var(--a-bad)'
    if k == 'green':
        return 'var(--a-good)'
    return 'var(--a-line)'


def convert(prop, value):
    if 'var(' in value and not COLOR.search(value):
        return None
    if 'gradient' in value:
        return 'none' if prop in ('background', 'background-image') else None
    if prop in ('color', 'fill', 'caret-color'):
        return COLOR.sub(lambda m: text_var(m.group(0)), value) if COLOR.search(value) else None
    if prop in ('background', 'background-color'):
        return COLOR.sub(lambda m: bg_var(m.group(0)), value) if COLOR.search(value) else None
    if prop.startswith('border') or prop in ('outline', 'outline-color', 'stroke', 'box-shadow'):
        if prop == 'box-shadow':
            return 'var(--a-shadow)' if COLOR.search(value) and 'inset' not in value else None
        if prop == 'stroke':
            return COLOR.sub(lambda m: line_var(m.group(0)) if lum(*rgba(m.group(0))[:3]) < 0.6 or kind(*rgba(m.group(0))[:3]) != 'grey' else 'var(--a-ink-3)', value) if COLOR.search(value) else None
        return COLOR.sub(lambda m: line_var(m.group(0)), value) if COLOR.search(value) else None
    return None


PROPS = (
    'color', 'background', 'background-color', 'border', 'border-top', 'border-bottom', 'border-left', 'border-right',
    'border-color', 'border-top-color', 'border-bottom-color', 'outline', 'outline-color', 'fill', 'stroke',
    'box-shadow', 'caret-color'
)


def strip_comments(css):
    return re.sub(r'/\*.*?\*/', '', css, flags=re.S)


def rules(css):
    """Geeft (media, selector, body) voor elke regel; één niveau @media."""
    out = []
    i = 0
    media = None
    depth_media_end = None
    while i < len(css):
        if depth_media_end is not None and i >= depth_media_end:
            media = None
            depth_media_end = None
        m = re.compile(r'\s*([^{}]+)\{').match(css, i)
        if not m:
            j = css.find('}', i)
            if j < 0:
                break
            i = j + 1
            continue
        head = m.group(1).strip()
        if head.startswith('@media') or head.startswith('@supports'):
            # zoek het einde van dit blok
            depth, k = 1, m.end()
            while depth and k < len(css):
                if css[k] == '{':
                    depth += 1
                elif css[k] == '}':
                    depth -= 1
                k += 1
            media = head if head.startswith('@media') else None
            depth_media_end = k
            i = m.end()
            continue
        if head.startswith('@'):
            depth, k = 1, m.end()
            while depth and k < len(css):
                if css[k] == '{':
                    depth += 1
                elif css[k] == '}':
                    depth -= 1
                k += 1
            i = k
            continue
        end = css.find('}', m.end())
        out.append((media, head, css[m.end():end]))
        i = end + 1
    return out


def wanted(selector):
    classes = re.findall(r'\.([a-zA-Z][\w-]*)', selector)
    return any(c.startswith(PREFIXES) for c in classes) and not any(s in selector for s in SKIP)


def split_top(selector):
    out, depth, cur = [], 0, ''
    for ch in selector:
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        if ch == ',' and depth == 0:
            out.append(cur)
            cur = ''
        else:
            cur += ch
    return out + [cur]


def scoped(selector):
    parts = []
    for s in split_top(selector):
        s = s.strip()
        if not s:
            continue
        if s.startswith('.admin-shell'):
            parts.append(s)
        else:
            parts.append('.admin-shell ' + s)
    return ',\n'.join(parts)


def main():
    blocks = []
    for name in FILES:
        css = strip_comments((ROOT / 'css' / name).read_text(encoding='utf8'))
        for media, sel, body in rules(css):
            if not wanted(sel):
                continue
            decls = []
            for d in body.split(';'):
                if ':' not in d:
                    continue
                prop, value = d.split(':', 1)
                prop, value = prop.strip().lower(), value.strip()
                important = '!important' in value
                value = value.replace('!important', '').strip()
                if prop not in PROPS:
                    continue
                new = convert(prop, value)
                if new and new != value:
                    decls.append(f'  {prop}: {new}{" !important" if important else ""};')
            if decls:
                rule = scoped(sel) + ' {\n' + '\n'.join(decls) + '\n}'
                blocks.append(f'{media} {{\n{rule}\n}}' if media else rule)
    head = (
        '/* Gemaakt door tools/admin-kleuren.py: niet met de hand aanpassen. De oude vaste kleuren van het beheer als\n'
        '   kleurvariabelen (licht en donker staan in css/admin-licht.css). */\n'
    )
    (ROOT / 'css' / 'admin-kleuren.css').write_text(head + '\n'.join(blocks) + '\n', encoding='utf8')
    print(f'{len(blocks)} regels geschreven naar css/admin-kleuren.css')


if __name__ == '__main__':
    main()
