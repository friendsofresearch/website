"""
Build src/data/icmr-sts.json from the ICMR STS directory spreadsheet.
  python scripts/build-icmr-sts.py "../ICMR STS Projects - From Web.xlsx"
Same rules as the published PDF directory: short topic overviews only (not the college's
original title), no student or guide details, every entry linked to its public source.
"""
import json, sys, re
from pathlib import Path
import openpyxl

src = Path(sys.argv[1] if len(sys.argv) > 1 else "../ICMR STS Projects - From Web.xlsx")
ws = openpyxl.load_workbook(src, read_only=True)["Directory"]
rows = list(ws.iter_rows(values_only=True))
head = [str(h).strip() for h in rows[0]]
col = {h: i for i, h in enumerate(head)}

def clean(v):
    return re.sub(r"\s+", " ", str(v)).strip() if v is not None else ""

# One name per department, so filtering works.
DEPT = {"Pediatrics": "Paediatrics", "Otorhinolaryngology": "ENT", "Surgery": "General Surgery",
        "Anesthesiology": "Anaesthesiology", "OBG": "Obstetrics & Gynaecology", "": "Not stated"}

out = []
for r in rows[1:]:
    if not r or r[col["Research Topic Overview"]] is None:
        continue
    out.append({
        "id": int(r[col["#"]]),
        "topic": clean(r[col["Research Topic Overview"]]),
        "department": DEPT.get(clean(r[col["Department"]]), clean(r[col["Department"]])),
        "college": clean(r[col["Medical College Name"]]),
        "state": clean(r[col["State"]]),
        "year": int(r[col["Selection Year"]]),
        "source": clean(r[col["Source (public page)"]]),
    })
    c = out[-1]["college"]
    if "to verify" in c:  # keep the uncertainty visible instead of guessing a name
        out[-1]["college"] = c.split("(")[0].strip()
        out[-1]["note"] = "College name not yet verified"

out.sort(key=lambda x: (-x["year"], x["college"], x["department"], x["topic"]))
dest = Path(__file__).resolve().parent.parent / "src" / "data" / "icmr-sts.json"
dest.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf8")
print(len(out), "topics;", len({x['college'] for x in out}), "colleges;", sorted({x['year'] for x in out}))
print("departments:", sorted({x['department'] for x in out}))
print("missing source:", sum(1 for x in out if not x['source']))
