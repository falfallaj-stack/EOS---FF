#!/usr/bin/env python3
"""Render the approved bilingual legal copy into offline PDF page assets."""

from __future__ import annotations

import base64
import html
import json
from pathlib import Path

import fitz


ROOT = Path(__file__).resolve().parents[1]
LEGAL = ROOT / "assets" / "legal"
BRAND = ROOT / "assets" / "brand"
PAGE = fitz.paper_rect("a4")
DEEP = (0 / 255, 61 / 255, 48 / 255)
GREEN = (0 / 255, 152 / 255, 119 / 255)
MINT = (226 / 255, 245 / 255, 241 / 255)
INK = (20 / 255, 42 / 255, 36 / 255)
MUTED = (75 / 255, 98 / 255, 90 / 255)


def css(font_size: float, direction: str) -> str:
    return f"""
      @font-face {{ font-family: Tajawal; src: url(Tajawal-Regular.ttf); }}
      @font-face {{ font-family: Tajawal; src: url(Tajawal-Bold.ttf); font-weight: 700; }}
      * {{ box-sizing: border-box; }}
      body {{ margin: 0; font-family: Tajawal; color: #142a24; font-size: {font_size}pt;
              line-height: 1.52; direction: {direction}; text-align: {'right' if direction == 'rtl' else 'left'}; }}
      h1 {{ margin: 0 0 14pt; color: #003d30; font-size: {font_size + 3.2}pt; line-height: 1.25; font-weight: 700; }}
      p {{ margin: 0; white-space: pre-wrap; }}
    """


def add_brand(page: fitz.Page, number: int, total: int) -> None:
    page.draw_rect(fitz.Rect(0, 0, PAGE.width, 84), color=DEEP, fill=DEEP)
    page.draw_rect(fitz.Rect(0, 84, PAGE.width, 89), color=GREEN, fill=GREEN)
    page.insert_text((40, 52), "HALA", fontsize=23, color=(1, 1, 1))
    page.insert_text((40, 74), "EMPLOYEE SERVICES", fontsize=7.5, color=(189 / 255, 232 / 255, 223 / 255))
    page.draw_line((40, 806), (555, 806), color=(200 / 255, 218 / 255, 213 / 255), width=0.6)
    page.insert_text((40, 826), "Confidential employee settlement document", fontsize=7.5, color=MUTED)
    page.insert_text((520, 826), f"{number:02d} / {total:02d}", fontsize=7.5, color=DEEP)


def add_section_page(doc: fitz.Document, section: dict[str, str], number: int, total: int) -> None:
    page = doc.new_page(width=PAGE.width, height=PAGE.height)
    add_brand(page, number, total)
    page.draw_rect(fitz.Rect(40, 111, 287, 136), color=MINT, fill=MINT)
    page.draw_rect(fitz.Rect(308, 111, 555, 136), color=MINT, fill=MINT)
    archive = fitz.Archive(str(BRAND))
    long_section = max(len(section["en"]), len(section["ar"])) > 1100
    font_size = 7.35 if long_section else (9.2 if number != 6 else 10.2)
    en = f"<h1>{html.escape(section['en_title'])}</h1><p>{html.escape(section['en'])}</p>"
    ar = f"<h1>{html.escape(section['ar_title'])}</h1><p>{html.escape(section['ar'])}</p>"
    page.insert_htmlbox(fitz.Rect(50, 117, 277, 786), en, css=css(font_size, "ltr"), archive=archive, scale_low=0.62)
    page.insert_htmlbox(fitz.Rect(318, 117, 545, 786), ar, css=css(font_size, "rtl"), archive=archive, scale_low=0.62)
    page.draw_line((297.5, 111), (297.5, 786), color=(200 / 255, 218 / 255, 213 / 255), width=0.6)


def add_signature_page(doc: fitz.Document, number: int, total: int) -> None:
    page = doc.new_page(width=PAGE.width, height=PAGE.height)
    add_brand(page, number, total)
    archive = fitz.Archive(str(BRAND))
    heading = """
      <h1>Employee acknowledgement &amp; signature</h1>
      <p>By signing below, the employee acknowledges reviewing this settlement statement and the declarations included in this document.</p>
    """
    heading_ar = """
      <h1>إقرار وتوقيع الموظف</h1>
      <p>بالتوقيع أدناه، يقر الموظف بمراجعة بيان التسوية والإقرارات الواردة في هذا المستند.</p>
    """
    page.insert_htmlbox(fitz.Rect(50, 125, 277, 245), heading, css=css(9.5, "ltr"), archive=archive)
    page.insert_htmlbox(fitz.Rect(318, 125, 545, 245), heading_ar, css=css(9.5, "rtl"), archive=archive)
    fields = [
        ("Employee name", "اسم الموظف", 306, 355),
        ("Employee signature", "توقيع الموظف", 430, 565),
        ("Date", "التاريخ", 616, 666),
    ]
    for en_label, ar_label, label_y, line_y in fields:
        page.insert_text((50, label_y), en_label, fontsize=9, fontname="hebo", color=DEEP)
        page.insert_htmlbox(fitz.Rect(318, label_y - 15, 545, label_y + 12), f"<p>{ar_label}</p>", css=css(9, "rtl"), archive=archive)
        page.draw_line((50, line_y), (545, line_y), color=(142 / 255, 170 / 255, 162 / 255), width=0.8)
    page.draw_rect(fitz.Rect(50, 455, 545, 555), color=(200 / 255, 218 / 255, 213 / 255), width=0.8)


def main() -> None:
    sections = json.loads((LEGAL / "disclaimers.json").read_text(encoding="utf-8"))
    total = len(sections) + 3  # two statement pages, four declarations, signature
    doc = fitz.open()
    for index, section in enumerate(sections, start=3):
        add_section_page(doc, section, index, total)
    add_signature_page(doc, total, total)

    images: list[str] = []
    for page in doc:
        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        images.append(base64.b64encode(pix.tobytes("png")).decode("ascii"))

    target = LEGAL / "legal-pages.js"
    payload = "'use strict';\nconst HALA_LEGAL_PAGES = Object.freeze(" + json.dumps(images, separators=(",", ":")) + ");\n"
    target.write_text(payload, encoding="utf-8")
    print(f"Rendered {len(images)} legal/signature pages to {target.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
