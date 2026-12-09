#!/usr/bin/env python3
"""Replace the workbook's retired raster logo with the approved vector logo.

Preserves the original six-page PDF, wording, workbook artwork and layout.
Reflows the introductory sentences within their existing two-line space;
the original PDF allowed those sentences to overrun the right page edge.
Requires PyMuPDF (fitz) and pypdf. Paths are repository-relative.
"""
from pathlib import Path
import re

import fitz
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
GUIDES = ROOT / "assets/guides"
SOURCE = GUIDES / "office-move-and-refurbishment-workbook-original-20261120.pdf"
DESTINATION = GUIDES / "office-move-and-refurbishment-workbook.pdf"
LOGO = ROOT / "assets/brand/bambu-a1-primary.svg"


def normalised_text(reader):
    return [" ".join(page.extract_text().split()) for page in reader.pages]


def reflow_intro(workbook, page, font):
    """Keep the original font/tracking, wrapping by embedded PDF font widths."""
    source = page.read_contents().decode("latin1")
    pattern = re.compile(
        r"BT 1 0 0 1 38 6(?:50|35)\.89 Tm /F4\+0 10\.5 Tf 12\.6 TL "
        r"\(([^()]*)\) Tj T\* ET"
    )
    matches = list(pattern.finditer(source))
    assert 1 <= len(matches) <= 2, "Review unexpected introductory text layout"
    wording = " ".join(match.group(1) for match in matches)
    first = int(font["/FirstChar"])
    widths = font["/Widths"]

    def length(text):
        return sum(float(widths[ord(c) - first]) for c in text) * .0105 + .6 * (len(text) - 1)

    lines = []
    for word in wording.split():
        if lines and length(lines[-1] + " " + word) <= 519.28:
            lines[-1] += " " + word
        else:
            lines.append(word)
    assert len(lines) <= 2, "Do not alter the workbook's existing text area"
    assert " ".join(lines) == wording
    replacement = "\n".join(
        f"BT 1 0 0 1 38 {650.89 - 15 * number:.2f} Tm .6 Tc "
        f"/F4+0 10.5 Tf 12.6 TL ({line}) Tj T* ET"
        for number, line in enumerate(lines)
    )
    amended = source[:matches[0].start()] + replacement + source[matches[-1].end():]
    streams = page.get_contents()
    assert len(streams) == 1, "Review unexpected source content streams"
    workbook.update_stream(streams[0], amended.encode("latin1"))


def main():
    reader = PdfReader(SOURCE)
    original_text = normalised_text(reader)
    with fitz.open(SOURCE) as workbook, fitz.open(LOGO) as svg:
        assert len(workbook) == 6, "Review unexpected source pagination first"
        for number in range(1, len(workbook)):
            reflow_intro(workbook, workbook[number], reader.pages[number]["/Resources"]["/Font"]["/F4+0"])
        # Every original page reuses the same retired raster wordmark.
        logo_xrefs = {item[0] for page in workbook for item in page.get_images()}
        assert len(logo_xrefs) == 1, "Review unexpected source artwork first"
        workbook[0].delete_image(logo_xrefs.pop())
        with fitz.open(stream=svg.convert_to_pdf(), filetype="pdf") as vector:
            assert not vector[0].get_images(), "Approved logo must remain vector"
            ratio = vector[0].rect.height / vector[0].rect.width
            for number, page in enumerate(workbook):
                x, y, width = (44, 46, 220) if number == 0 else (38, 22, 155)
                rect = fitz.Rect(x, y, x + width, y + width * ratio)
                page.show_pdf_page(rect, vector, keep_proportion=True)
        workbook.save(DESTINATION, garbage=4, deflate=True)
    with fitz.open(DESTINATION) as verified:
        assert len(verified) == 6
    assert original_text == normalised_text(PdfReader(DESTINATION))
    print(f"Updated all six workbook logos: {DESTINATION}")


if __name__ == "__main__":
    main()
