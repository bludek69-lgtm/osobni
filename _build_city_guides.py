"""Insert researched city guides into the Italian place pages (CS/EN/IT).

Source texts: _data/places/city-guides-part*.json  ->  {slug: {cs, en, it}}.
Each guide is placed after the page's second content section, between
<!-- CITY_GUIDE_START --> / <!-- CITY_GUIDE_END --> markers, so re-running is
idempotent. Run it again after any generator that rewrites these pages
(e.g. _build_editorial_site.py). Never commits or publishes anything.

Usage: python _build_city_guides.py [--check]
"""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent
START, END = '<!-- CITY_GUIDE_START -->', '<!-- CITY_GUIDE_END -->'
BLOCK = re.compile(re.escape(START) + r'.*?' + re.escape(END), re.S)
# Two page layouts exist: short `place-block` cards and `detail-article` articles
# (Co vidět / Příběh místa / Výlety). The guide follows the second section and
# takes the layout's own section class.
SECTION = re.compile(r'<section class="(place-block|detail-article)"[^>]*>.*?</section>', re.S)


def load():
    guides = {}
    for part in sorted((ROOT / '_data/places').glob('city-guides-part*.json')):
        guides.update(json.loads(part.read_text(encoding='utf-8')))
    return guides


def page(slug, lang):
    prefix = '' if lang == 'cs' else f'{lang}/'
    return ROOT / f'{prefix}cestovani/italie/mista/{slug}/index.html'


def apply(text, html):
    text = BLOCK.sub('', text)
    sections = list(SECTION.finditer(text))
    if len(sections) < 2:
        raise ValueError('expected at least two place-block or detail-article sections')
    layout = sections[1].group(1)
    html = html.replace('class="place-block"', f'class="{layout}"')
    at = sections[1].end()
    return text[:at] + START + html + END + text[at:]


def main():
    check = '--check' in sys.argv
    guides, changed, problems = load(), [], []
    for slug, langs in sorted(guides.items()):
        for lang in ('cs', 'en', 'it'):
            file = page(slug, lang)
            if not file.is_file() or not langs.get(lang):
                problems.append(f'{file.relative_to(ROOT)}: missing page or text')
                continue
            with file.open(encoding='utf-8', newline='') as f:
                old = f.read()
            try:
                new = apply(old, langs[lang])
            except ValueError as error:
                problems.append(f'{file.relative_to(ROOT)}: {error}')
                continue
            if new != old:
                changed.append(file.relative_to(ROOT).as_posix())
                if not check:
                    with file.open('w', encoding='utf-8', newline='') as f:
                        f.write(new)
    print(f'{len(guides)} guides, {len(changed)} pages {"would change" if check else "updated"}, {len(problems)} problems')
    for problem in problems:
        print('  ', problem)
    sys.exit(bool(problems) or (check and bool(changed)))


if __name__ == '__main__':
    main()
