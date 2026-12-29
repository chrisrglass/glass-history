"""Checks data/book.js against the printed book. Run: python3.12 -E check.py   (exit code 1 if anything fails)"""
import collections, hashlib, html as H, json, os, re, sys, unicodedata
import fitz
from PIL import Image
DIG = os.path.dirname(os.path.abspath(__file__))
HS = os.path.join(DIG, "..", "book", "households-samples")
raw = open(HS + "/glass-family-households-v2.html").read()
B = json.loads(open(DIG + "/data/book.js").read()[len("window.BOOK = "):].rstrip().rstrip(";"))
fails = 0


def report(name, ok, detail=""):
    global fails
    fails += not ok
    print(("ok    " if ok else "FAIL  ") + name + (": " + str(detail) if detail != "" else ""))


letters = lambda s: "".join(c for c in unicodedata.normalize("NFKC", s).lower() if c.isalnum())
text = lambda h: letters(H.unescape(re.sub(r"<[^>]+>", "", h)))
report("book.js was built from the HTML now on disk", B["meta"]["sourceMd5"] == hashlib.md5(raw.encode()).hexdigest())
boards = raw.split('<div class="board">')[1:]

# 1. every numbered picture, straight from the printed HTML
printed = collections.OrderedDict(); images_printed = 0
starts = {c["page"] // 2: c for c in B["chapters"]}
c = None
for s, b in enumerate(boards):
    c = starts.get(s, c)
    pend = []
    for m in re.finditer(r'<img src="([^"]+)"|<div class="b pc"[^>]*><b[^>]*>(\d+)</b>(.*?)</div>', b, re.S):
        if m[1]:
            pend.append(m[1]); images_printed += 1
        else:
            f = printed.setdefault((c["id"], int(m[2])), dict(cap=None, srcs=[]))
            f["srcs"] += pend; pend = []
            if m[3] != "continued": f["cap"] = m[3]
mine = {(c["id"], f["no"]): f for c in B["chapters"] for f in c["figures"]}
report("numbered pictures", set(printed) == set(mine), f"{len(printed)} printed, {len(mine)} in book.js")
bad = [k for k in printed if printed[k]["cap"] != mine[k]["caption"]]
report("captions identical", not bad, bad[:5] or len(printed))
bad = [k for k in printed if len(printed[k]["srcs"]) != sum(len(g["images"]) for g in mine[k]["groups"])]
report("every piece of every picture", not bad, bad[:5] or f"{images_printed} placed on pages, including {sum(1 for p in B['parts'] if p['divider'])} on part dividers")
blocks_fig = [(c["id"], b["no"]) for c in B["chapters"] for b in c["blocks"] if b["type"] == "figure"]
report("pictures in printed order, once each", blocks_fig == list(printed), len(blocks_fig))

# 2. files
bad, size = [], 0
used = {i for c in B["chapters"] for f in c["figures"] for g in f["groups"] for i in g["images"]} | {p["divider"]["photo"] for p in B["parts"] if p["divider"]} | {B["front"]["map"]["image"]}
report("image ids used and defined agree", used == set(B["images"]), len(used))
for i, r in B["images"].items():
    for k, w, h in (("thumb", "thumbWidth", "thumbHeight"), ("large", "width", "height")):
        p = os.path.join(DIG, r[k])
        if not os.path.exists(p) or Image.open(p).size != (r[w], r[h]): bad.append(p)
        else: size += os.path.getsize(p)
report("image files resolve at the stated size", not bad, bad[:5] or f"{2 * len(B['images'])} files, {size / 1e6:.0f} MB")
shape = []
for (k, f) in printed.items():
    ids = [i for g in mine[k]["groups"] for i in g["images"]]
    for src, i in zip(f["srcs"], ids):
        w, h = Image.open(os.path.join(HS, src)).size
        r = B["images"][i]
        if abs(w / h - r["width"] / r["height"]) / (w / h) > .025 and min(w, h) > 60: shape.append((i, w, h, r["width"], r["height"]))
report("shape matches the printed crop", not shape, shape[:5])

# 3. text of each chapter, letter for letter, against the HTML
def chapter_text(c):
    out = [text(" ".join(x for x in (c["kicker"], c["title"], c["subtitle"]) if x))] if not c["shared"] and c["kicker"] else []
    ent = {e["id"]: e for e in c["entries"]}
    for b in c["blocks"]:
        t = b["type"]
        if t in ("p", "heading", "quote"): out.append(text(b["html"]))
        elif t == "entry": out.append(text(" ".join(ent[b["entry"]][k] for k in ("kicker", "title", "subtitle"))))
        elif t == "panel": out.append(text(b["heading"] + b.get("html", "") + "".join(x for r in b.get("rows", []) for x in r)))
        elif t == "archive": out.append(text(b["heading"] + "".join(str(i["no"]) + i["html"] for i in b["items"])))
    return out
bad, total = [], 0
for c in B["chapters"]:
    src = "".join(boards[c["page"] // 2:c["lastPage"] // 2 + 1])
    flow = "".join(re.findall(r'<div class="b t flow"[^>]*>(.*?)(?=<div class="b |<img |</div></div></div>)', src, re.S))
    head = re.search(r'<div class="b "[^>]*>(<p class="kicker".*?)</div>', src, re.S)
    quotes = re.findall(r'<div class="b q"[^>]*>(.*?)</div>', src, re.S)
    want = collections.Counter(text((head[1] if head else "") + flow + "".join(quotes)))
    got = "".join(chapter_text(c)); total += len(got)
    noq = "".join(chapter_text(dict(c, blocks=[b for b in c["blocks"] if b["type"] != "quote"])))
    if collections.Counter(got) != want or noq != text((head[1] if head else "") + flow): bad.append(c["id"])
report("chapter text identical to the printed HTML, in order", not bad, bad[:5] or f"{total:,} letters")

# 4. text volume against the PDF, spread by spread and in all
pdf = fitz.open(HS + "/glass-family-households-v2-small.pdf")
report("spreads", len(pdf) == len(boards), f"{len(pdf)} in the PDF, {len(boards)} in the HTML")
allpdf, allhtml, worst = 0, 0, []
for i, p in enumerate(pdf):
    t = p.get_text()
    if "<svg" in boards[i]:             # the map's labels are in the PDF twice, once for their white outline
        ls = t.split("\n"); t = "\n".join(x for n_, x in enumerate(ls) if not n_ or x != ls[n_ - 1])
    a = collections.Counter(letters(t)); b = collections.Counter(text(re.sub(r"<style.*?</style>", "", boards[i], flags=re.S)))
    allpdf += sum(a.values()); allhtml += sum(b.values()); d = sum(((a - b) + (b - a)).values())
    if d > max(3, .005 * sum(b.values())): worst.append((i + 1, d, sum(b.values())))
report("PDF text matches the HTML", not worst, worst[:8] or f"{allpdf:,} letters in the PDF, {allhtml:,} in the HTML")
fb, bk = B["front"], B["back"]
furn = lambda x: sum(len(text(v)) for v in x)
n = total + furn(str(f["no"]) + f["caption"] for f in mine.values())
extra = dict(
    front=furn([fb["title"], *fb["numbering"]["html"], fb["numbering"]["title"], fb["numbering"]["alsoHeading"], fb["numbering"]["note"]] + [l["no"] + l["name"] for l in fb["numbering"]["leaves"]] + [a["relation"] + a["names"] for a in fb["numbering"]["also"]] + fb["map"]["labels"]),
    contents=furn([p["label"] + str(p["page"]) + "".join(e["no"] + e["name"] + str(e["page"]) for e in p["entries"]) for p in fb["contents"]]) + len("Contents"),
    back=furn([bk["timeline"]["title"], bk["timeline"]["note"]] + [e["date"] + e["html"] for e in bk["timeline"]["events"]] + [bk["sources"]["title"], *bk["sources"]["html"], bk["credits"]["title"], bk["credits"]["note"]]
              + [g["heading"] + "".join(s["html"] + s["pages"] for s in g["sources"]) for g in bk["credits"]["groups"]] + [bk["index"]["title"]] + [l["letter"] + "".join(x["html"] + x["pages"] for x in l["names"]) for l in bk["index"]["letters"]] + bk["closing"]))
furniture = sum(len(text(x)) for b in boards for x in re.findall(r'<div class="b (?:run|folio)"[^>]*>(.*?)</div>', b))
print(f"      carried: chapters and captions {n:,}; front {extra['front']:,}; contents {extra['contents']:,}; back {extra['back']:,}; total {n + sum(extra.values()):,}")
left = allpdf - n - sum(extra.values())
print(f"      not in that total: {left:,} letters ({left / allpdf:.1%}); page numbers and running heads alone are {furniture:,}; the rest is plates, family strips, part pages and 'continued'")
report("nothing unaccounted for", 0 <= left - furniture < .03 * allpdf, f"{left - furniture:,}")
miss = [(c["id"], r) for c in B["chapters"] for b in c["blocks"] for r in b.get("refs", []) if r not in {f["no"] for f in c["figures"]} | {i["no"] for x in c["blocks"] if x["type"] == "archive" for i in x["items"]}]
report("every number in the text leads to a picture or list entry", not miss, miss[:5])

# 5. links
ids = {c["id"] for c in B["chapters"]}; P = B["persons"]
bad = [p["id"] for p in P.values() if (p["chapter"] and p["chapter"] not in ids) or any(q and q not in P for q in [p["father"], p["mother"], *p["children"], *p["siblings"]])]
report("people", not bad, bad or f"{len(P)}, {sum(p['no'] is not None for p in P.values())} numbered; without a chapter: {[p['id'] for p in P.values() if not p['chapter']]}")
bad = [s["html"] for l in bk["index"]["letters"] for s in l["names"] if not s["chapters"]] + [s["html"] for g in bk["credits"]["groups"] for s in g["sources"] if not s["chapters"]]
report("index names and credits lead to chapters", not bad, bad[:5] or f"{sum(len(l['names']) for l in bk['index']['letters'])} names, {sum(len(g['sources']) for g in bk['credits']['groups'])} sources")
nos = [n for c in B["chapters"] for h in [json.dumps(c["blocks"])] for n in re.findall(r'data-no=\\"(\d+)', h)]
report("'no. N' links", all(n in P or n == "1" for n in nos), len(nos))
blocks = collections.Counter(b["type"] for c in B["chapters"] for b in c["blocks"])
print("\ncounts:", len(B["chapters"]), "chapters,", sum(len(c["entries"]) for c in B["chapters"]), "entries,", len(mine), "figures,", len(B["images"]), "images", dict(collections.Counter(r["kind"] for r in B["images"].values())), dict(blocks),
      len(bk["timeline"]["events"]), "timeline events,", sum(len(b["items"]) for c in B["chapters"] for b in c["blocks"] if b["type"] == "archive"), "archive-list items")
print("FAILED" if fails else "ALL PASSED"); sys.exit(bool(fails))
