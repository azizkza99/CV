"""Build the English and Arabic CVs from resume/CV_EN.md and resume/CV_AR.md.

Usage:  python scripts/build_cv.py
Needs:  npm ci (fonts), Chrome (set CHROME_PATH if it is not found), and python-docx.
Output: public/resumes/*.pdf (served by the site) and output-docx/*.docx (not committed)
"""
import html
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor

ROOT = Path(__file__).resolve().parents[1]
PLEX = ROOT / "node_modules/@fontsource/ibm-plex-sans-arabic/files"
PDF_OUT = ROOT / "public/resumes"
DOCX_OUT = ROOT / "output-docx"
NAME = "Abdelaziz-Abuthuraya-CV-{}"

# Every figure here also appears in the CV text.
FACTS = {
    "EN": [("4", "Industry internships"), ("0%", "Optimality gap, MIP model"), ("8", "Companies surveyed"), ("3", "Languages")],
    "AR": [("4", "تدريبات في القطاع"), ("0%", "فجوة الأمثلية لنموذج MIP"), ("8", "شركات شملها الاستبيان"), ("3", "لغات")],
}
LINK = re.compile(r"[\w.+-]+@[\w.-]+\.\w+|(?:linkedin\.com|github\.com)/[\w/-]+|[\w-]+\.vercel\.app")


def parse(path):
    """Return the header and a list of sections, each with entries of (title, date, meta, bullets)."""
    lines = [l.strip() for l in path.read_text(encoding="utf-8").splitlines() if l.strip()]
    cv = {"name": lines[0][2:], "title": lines[1], "contact": [], "sections": []}
    for line in lines[2:]:
        if line.startswith("## "):
            cv["sections"].append({"title": line[3:], "text": [], "entries": []})
        elif not cv["sections"]:
            cv["contact"] += line.split(" | ")
        elif line.startswith("### "):
            title, _, date = line[4:].partition(" | ")
            cv["sections"][-1]["entries"].append({"title": title, "date": date, "meta": "", "bullets": []})
        else:
            section = cv["sections"][-1]
            entry = section["entries"][-1] if section["entries"] else None
            if line.startswith("- "):
                (entry["bullets"] if entry else section["text"]).append(line[2:])
            elif entry:
                *meta, entry["date"] = line.split(" | ")
                entry["meta"] = " · ".join(meta)
            else:
                section["text"].append(line)
    return cv


def href(text):
    return ("mailto:" if "@" in text else "https://") + text


def rich(text):
    text = html.escape(text, quote=False).replace("،", "\u200f،\u200f")  # keeps Latin items in right-to-left order
    text = re.sub(r"Six Sigma|Lean Manufacturing|entry-level|0\.5–1\.5%", r"<span class='keep'>\g<0></span>", text)
    return LINK.sub(lambda m: f'<a href="{href(m[0])}">{m[0]}</a>', text)


def labelled(text):
    """Split 'Label: value' so the label can be bold."""
    label, sep, value = text.partition(": ")
    return (label + ":", value) if sep else ("", text)


def section_html(section):
    parts = []
    for text in section["text"]:
        label, value = labelled(text)
        parts.append(f"<p class='row'><b>{rich(label)}</b> {rich(value)}</p>" if label else f"<p class='summary'>{rich(value)}</p>")
    for e in section["entries"]:
        bullets = "".join(f"<li>{rich(b)}</li>" for b in e["bullets"])
        # The date stays in the same line as the employer so that text extraction cannot separate them.
        meta = " · ".join(filter(None, [rich(e["meta"]), e["date"] and f"<time>{e['date']}</time>"]))
        meta = meta and f"<p class='meta'>{meta}</p>"
        parts.append(f"<article><h3>{rich(e['title'])}</h3>{meta}<ul>{bullets}</ul></article>")
    classes = "timeline" if any(e["meta"] for e in section["entries"]) else ""
    return f"<section class='{classes}'><h2>{rich(section['title'])}</h2>{''.join(parts)}</section>"


def render(cv, lang):
    rtl = lang == "AR"
    # Static font files only: Chrome turns variable fonts into Type 3 glyphs, which some CV parsers cannot read.
    # Plex has no Ş or ş, so those two letters use Arial.
    ranges = {"arabic": "U+0600-06FF, U+200C-200F", "latin-ext": "U+0100-024F, U+1E00-1EFF", "latin": "U+0000-00FF, U+2010-2027"}
    faces = "".join(
        f"@font-face {{ font-family: Plex; font-weight: {w}; unicode-range: {r}; src: url('{(PLEX / f'ibm-plex-sans-arabic-{s}-{w}-normal.woff2').as_uri()}'); }}\n"
        for w in (400, 600, 700) for s, r in ranges.items()
    )
    contact = [f"<bdi>{rich(c)}</bdi>" for c in cv["contact"]]
    contact = "<br>".join(" &nbsp;|&nbsp; ".join(row) for row in (contact[:3], contact[3:]))
    facts = "".join(f"<div><strong>{n}</strong><span>{t}</span></div>" for n, t in FACTS[lang])
    return f"""<!doctype html><html lang="{lang.lower()}" dir="{'rtl' if rtl else 'ltr'}"><head><meta charset="utf-8">
<title>{cv['name']} - CV</title><style>
{faces}
@page {{ size: A4; margin: 13mm 0 7mm; }}
@page :first {{ margin-top: 0; }}
* {{ box-sizing: border-box; margin: 0; }}
body {{ font: 9pt/{'1.5' if rtl else '1.42'} Plex, Arial, sans-serif; color: #22313f; font-kerning: none; -webkit-print-color-adjust: exact; }}
a {{ color: inherit; text-decoration: none; unicode-bidi: isolate; direction: ltr; }}
.top {{ padding: 9mm 15mm 5mm; color: #fff; background: linear-gradient(120deg, #071a2e, #0d3b61); }}
h1 {{ font-size: 26pt; line-height: 1.15; letter-spacing: {'0' if rtl else '-.02em'}; }}
.title {{ margin: 1.5mm 0 3.5mm; color: #8fd1f0; font-size: 10.6pt; font-weight: 600; }}
.contact {{ line-height: 1.7; color: #d3e0ea; font-size: 8.3pt; }}
.facts {{ display: grid; grid-template-columns: repeat(4, 1fr); padding: 2.2mm 15mm; background: #f1f6fa; border-top: 1mm solid #d6a05b; }}
.facts div + div {{ padding-inline-start: 4mm; border-inline-start: .3mm solid #cfdde7; }}
.facts strong {{ display: block; color: #075b8f; font-size: 15pt; line-height: 1.2; }}
.facts span {{ color: #56687a; font-size: 7.8pt; }}
section {{ padding: 0 15mm; margin-top: 3.2mm; }}
/* Page 1 ends with work experience; page 2 has room for wider spacing. */
section:nth-of-type(4) {{ break-before: page; margin-top: 0; }}
section:nth-of-type(n+5) {{ margin-top: 7mm; }}
section:nth-of-type(n+4) :is(article, .row) {{ margin-top: 3mm; }}
h2 {{ margin-bottom: 1.6mm; padding-bottom: .7mm; color: #075b8f; border-bottom: .35mm solid #cfdde7; font-size: 11pt; line-height: 1.3; break-after: avoid; }}
.row {{ margin-top: .9mm; }}
p, li {{ text-wrap: pretty; }}
.keep {{ white-space: nowrap; }}
.row b {{ color: #14283b; }}
article {{ position: relative; margin-top: 1.7mm; break-inside: avoid; }}
h3 {{ color: #14283b; font-size: 10pt; line-height: 1.4; }}
time {{ color: #14283b; font-weight: 700; white-space: nowrap; }}
.meta {{ color: #0a6ea8; font-size: 8.8pt; font-weight: 600; }}
ul {{ padding-inline-start: 4mm; margin-top: .5mm; }}
li::marker {{ color: #1684bd; }}
.timeline article {{ padding-inline-start: 5mm; border-inline-start: .4mm solid #cfdde7; }}
.timeline article::before {{ content: ''; position: absolute; inset-inline-start: -1.35mm; top: 1.4mm; width: 2.3mm; height: 2.3mm; background: #1684bd; border-radius: 50%; }}
</style></head><body>
<div class="top"><h1>{cv['name']}</h1><p class="title">{cv['title'].replace(' | ', ' · ')}</p><div class="contact">{contact}</div></div>
<div class="facts">{facts}</div>
{''.join(section_html(s) for s in cv['sections'])}
</body></html>"""


def find_chrome():
    paths = [os.environ.get("CHROME_PATH"), shutil.which("google-chrome"), shutil.which("chromium"),
             "C:/Program Files/Google/Chrome/Application/chrome.exe",
             "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
    for path in paths:
        if path and Path(path).exists():
            return path
    raise SystemExit("Chrome not found. Set CHROME_PATH.")


def build_pdf(cv, lang):
    out = PDF_OUT / f"{NAME.format(lang)}.pdf"
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        page, pdf = Path(tmp, "cv.html"), Path(tmp, "cv.pdf")
        page.write_text(render(cv, lang), encoding="utf-8")
        subprocess.run([find_chrome(), "--headless", "--disable-gpu", "--allow-file-access-from-files", f"--user-data-dir={tmp}/profile",
                        "--no-pdf-header-footer", f"--print-to-pdf={pdf}", page.as_uri()], check=True, capture_output=True, timeout=60)
        shutil.copyfile(pdf, out)
    return out


def build_docx(cv, lang):
    rtl = lang == "AR"
    doc = Document()
    page = doc.sections[0]
    page.page_width, page.page_height = Mm(210), Mm(297)
    page.left_margin = page.right_margin = Mm(18)
    page.top_margin = page.bottom_margin = Mm(15)
    doc.core_properties.author = cv["name"]
    doc.core_properties.title = f"{cv['name']} - CV"

    def write(chunks, style="Normal", after=2):
        p = doc.add_paragraph(style=style)
        p.paragraph_format.space_after = Pt(after)
        if rtl:
            p._p.get_or_add_pPr().insert_element_before(OxmlElement("w:bidi"), "w:spacing", "w:ind", "w:jc", "w:rPr")
        for text, size, bold, color in chunks:
            # Arabic runs need the complex-script flag, Latin runs must not have it.
            for part in re.findall(r"[\u0600-\u06ff][\u0600-\u06ff\s،؛]*|[^\u0600-\u06ff]+", text) if rtl else [text]:
                run = p.add_run(part)
                run.font.name, run.font.size, run.font.bold = "Arial", Pt(size), bold
                run.font.color.rgb = RGBColor.from_string(color)
                r_pr = run._r.get_or_add_rPr()
                r_pr.rFonts.set(qn("w:cs"), "Arial")
                if re.search(r"[\u0600-\u06ff]", part):
                    run.font.cs_bold, run.font.rtl = bold, True
                    size_cs = OxmlElement("w:szCs")
                    size_cs.set(qn("w:val"), str(int(size * 2)))
                    r_pr.find(qn("w:sz")).addnext(size_cs)
        return p

    dark, blue = "14283B", "075B8F"
    write([(cv["name"], 22, True, dark)], "Title", 0)
    write([(cv["title"], 11, True, blue)])
    write([(" | ".join(cv["contact"][:3]), 9.5, False, dark)], after=0)
    write([(" | ".join(cv["contact"][3:]), 9.5, False, dark)])
    for section in cv["sections"]:
        write([(section["title"], 12.5, True, blue)], "Heading 1", 3)
        for text in section["text"]:
            label, value = labelled(text)
            write(([(label + " ", 10, True, dark)] if label else []) + [(value, 10, False, dark)])
        for e in section["entries"]:
            write([(e["title"], 10.5, True, dark)], "Heading 2", 0)
            meta = " · ".join(filter(None, [e["meta"], e["date"]]))
            if meta:
                write([(meta, 10, True, blue)], after=1)
            for b in e["bullets"]:
                write([(b, 10, False, dark)], "List Bullet", 1)
    out = DOCX_OUT / f"{NAME.format(lang)}.docx"
    doc.save(out)
    return out


if __name__ == "__main__":
    DOCX_OUT.mkdir(exist_ok=True)
    cvs = {lang: parse(ROOT / f"resume/CV_{lang}.md") for lang in ("EN", "AR")}
    shape = [[(len(s["text"]), [len(e["bullets"]) for e in s["entries"]]) for s in cv["sections"]] for cv in cvs.values()]
    assert shape[0] == shape[1], "English and Arabic CVs have different sections or bullets"
    for lang, cv in cvs.items():
        print(build_pdf(cv, lang), build_docx(cv, lang), sep="\n")
