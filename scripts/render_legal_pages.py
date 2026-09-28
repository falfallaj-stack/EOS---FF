#!/usr/bin/env python3
"""Render complete bilingual declarations into two compact offline page assets.

Run with PyMuPDF installed. Headers and footers are shared with the statement
in assets/pdf.js; never edit or summarize the approved source copy here.
"""
import base64
import html
import json
from pathlib import Path
import fitz

ROOT = Path(__file__).resolve().parents[1]
LEGAL = ROOT / 'assets/legal'
BRAND = ROOT / 'assets/brand'
CSS = '''
@font-face { font-family: Tajawal; src: url(Tajawal-Regular.ttf); }
@font-face { font-family: Tajawal; src: url(Tajawal-Bold.ttf); font-weight: bold; }
body { margin:0; font-family:Tajawal; font-size:9pt; line-height:1.3; color:#142a24; }
h2 { font-size:11pt; line-height:1.25; color:#007a5f; margin:0 0 7pt; }
p { margin:0; }
'''


def block(page, section, top, bottom):
    archive = fitz.Archive(str(BRAND))
    for lang, left, right in [('en', 48, 287), ('ar', 308, 547)]:
        direction = 'rtl' if lang == 'ar' else 'ltr'
        # Collapse redundant line breaks only, preserving every word.
        paragraphs = [html.escape(p.strip()) for p in section[lang].split('\n') if p.strip()]
        content = '<h2>' + html.escape(section[lang + '_title']) + '</h2><p>' + '<br>'.join(paragraphs) + '</p>'
        spare, scale = page.insert_htmlbox(fitz.Rect(left, top, right, bottom), content,
            css=CSS + f'body {{ direction:{direction}; text-align:{"right" if lang == "ar" else "left"}; }}',
            archive=archive, scale_low=1)
        if spare < 0 or scale != 1:
            raise RuntimeError(f'Legal copy overflow: {section["en_title"]} ({lang})')
    page.draw_line((297.5, top), (297.5, bottom), color=(.86,.91,.89), width=.5)


def main():
    sections = json.loads((LEGAL / 'disclaimers.json').read_text())
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    block(page, sections[0], 180, 399)
    block(page, sections[1], 417, 778)
    page = doc.new_page(width=595, height=842)
    block(page, sections[2], 180, 526)
    block(page, sections[3], 541, 639)
    block(page, {
        'en_title':'Employee acknowledgement & signature',
        'ar_title':'إقرار وتوقيع الموظف',
        'en':'By signing below, the employee acknowledges reviewing this settlement statement and the declarations included in this document.',
        'ar':'بالتوقيع أدناه، يقر الموظف بمراجعة بيان التسوية والإقرارات الواردة في هذا المستند.'
    }, 655, 714)
    archive = fitz.Archive(str(BRAND))
    for left, right, en, ar in [(48,210,'Employee name','اسم الموظف'), (226,405,'Employee signature','توقيع الموظف'), (421,547,'Date','التاريخ')]:
        page.insert_htmlbox(fitz.Rect(left,723,right,748), f'<p>{en}<br>{ar}</p>', css=CSS.replace('9pt','8pt'), archive=archive, scale_low=1)
        page.draw_line((left,775),(right,775),color=(.48,.58,.54),width=.6)
    images = [base64.b64encode(p.get_pixmap(matrix=fitz.Matrix(3,3),alpha=False).tobytes('png')).decode() for p in doc]
    (LEGAL / 'legal-pages.js').write_text("'use strict';\nconst HALA_LEGAL_PAGES = Object.freeze(" + json.dumps(images,separators=(',',':')) + ');\n')
    print(f'Rendered {len(images)} declaration/signature pages; all copy fits at 9pt.')

if __name__ == '__main__':
    main()
