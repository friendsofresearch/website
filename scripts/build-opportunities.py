"""
Build src/data/opportunities.json from the static MBBS Opportunities site.
  python scripts/build-opportunities.py "../MBBS Opportunities India"
Reads every <article class="op"> listing, the section intros and the "How this was checked"
page (trust table, gaps, excluded rows). Text is kept exactly as written; nothing is added.
"""
import html, json, re, sys
from pathlib import Path

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "../MBBS Opportunities India")
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "opportunities.json"

SECTIONS = [
    ("conferences", "Conferences"),
    ("research", "Research"),
    ("scholarships", "Scholarships"),
    ("internships", "Internships and electives"),
    ("medtech", "MedTech and innovation"),
    ("competitions", "Competitions and journals"),
    ("learn", "Student bodies and courses"),
]


def txt(s: str) -> str:
    s = re.sub(r"<br\s*/?>", "\n", s or "")
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("\ufffd", "·")
    return re.sub(r"[ \t]+", " ", s).strip()


def attr(tag: str, name: str) -> str:
    m = re.search(rf'{name}="([^"]*)"', tag)
    return html.unescape(m.group(1)) if m else ""


sections, items = [], []
for slug, title in SECTIONS:
    page = (SRC / f"{slug}.html").read_text(encoding="utf8")
    intro = txt(re.search(r'<header class="hero">.*?<p>(.*?)</p>', page, re.S).group(1))
    arts = re.findall(r'(<article class="op"[^>]*>)(.*?)</article>', page, re.S)
    sections.append({"slug": slug, "title": title, "intro": intro, "count": len(arts)})
    for open_tag, body in arts:
        facts = {txt(dt): txt(dd) for dt, dd in re.findall(r"<dt>(.*?)</dt><dd>(.*?)</dd>", body, re.S)}
        meta = txt((re.search(r'<div class="meta">(.*?)</div>', body, re.S) or [None, ""])[1])
        org, _, place = meta.partition(" · ")
        do = re.search(r'<p class="do"><b>.*?</b>(.*?)</p>', body, re.S)
        ev = re.search(r"<details>.*?</summary>(.*?)</details>", body, re.S)
        go = re.search(r'<a class="go" href="([^"]+)"', body)
        items.append({
            "id": attr(open_tag, "id"),
            "section": slug,
            "name": txt(re.search(r"<h3>(.*?)</h3>", body, re.S).group(1)),
            "org": org.strip(),
            "place": place.strip(),
            "status": attr(open_tag, "data-s") or "Unknown",
            "fit": attr(open_tag, "data-f") or "Unknown",
            "verified": attr(open_tag, "data-v") or "unverified",
            "scope": attr(open_tag, "data-sc"),
            "type": attr(open_tag, "data-t"),
            "when": facts.get("When", ""),
            "apply": facts.get("How to apply", ""),
            "cost": facts.get("Cost or funding", ""),
            "who": facts.get("Who can join", ""),
            "action": txt(do.group(1)) if do else "",
            "evidence": [txt(p) for p in re.findall(r"<p>(.*?)</p>", ev.group(1), re.S)] if ev else [],
            "url": html.unescape(go.group(1)) if go else "",
        })

# How this was checked
m = (SRC / "method.html").read_text(encoding="utf8")
main = m[m.find("<main") : m.find("</main>")]
built = txt(re.search(r'<header class="hero">.*?<p>(.*?)</p>', main, re.S).group(1))
tables = re.findall(r"<tbody>(.*?)</tbody>", main, re.S)
rows = lambda t: [[txt(c) for c in re.findall(r"<td[^>]*>(.*?)</td>", r, re.S)] for r in re.findall(r"<tr>(.*?)</tr>", t, re.S)]
trust = [dict(zip(["section", "rows", "official", "secondary", "unverified", "unreachable"], r)) for r in rows(tables[0])]
excluded = [dict(zip(["name", "section", "reason"], r)) for r in rows(tables[1])] if len(tables) > 1 else []
gaps_block = re.search(r"What is not covered</h2><ul>(.*?)</ul>", main, re.S)
gaps = [txt(li) for li in re.findall(r"<li>(.*?)</li>", gaps_block.group(1), re.S)] if gaps_block else []

OUT.write_text(json.dumps({
    "checkedOn": "2026-11-04",
    "method": {"intro": built, "trust": trust, "gaps": gaps, "excluded": excluded},
    "sections": sections,
    "items": items,
}, indent=1, ensure_ascii=False) + "\n", encoding="utf8")

print(len(items), "listings in", len(sections), "sections;", len(excluded), "excluded;", len(gaps), "gaps")
for k in ["status", "fit", "verified", "scope"]:
    vals = {}
    for i in items:
        vals[i[k]] = vals.get(i[k], 0) + 1
    print(k, vals)
print("no url:", sum(1 for i in items if not i["url"]), "| no org:", sum(1 for i in items if not i["org"]))
