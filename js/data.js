/* Everything the screens need, worked out from window.BOOK, window.ARCHIVE and the gazetteer.
   Nothing here changes the book's text. */
"use strict";
const B = window.BOOK, A = window.ARCHIVE || { items: {}, images: {} }, ROOT = "";
A.items = A.items || {}; A.images = A.images || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const _t = document.createElement("div");
const plain = (h) => { if (!h) return ""; if (!/[<&]/.test(h)) return h; _t.innerHTML = h; return _t.textContent; };
const attr = (h) => esc(plain(h));
const fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/ł/g, "l").toLowerCase();

const PART = Object.fromEntries(B.parts.map((p) => [p.id, p]));
const CH = Object.fromEntries(B.chapters.map((c) => [c.id, c]));
const LINES = ["glass", "hunter", "hamner", "dittmar"];

/* the website leaves out the book's ancestor numbers; lodge and licence numbers, and keys within a picture, stay */
(() => {
  const who = (n) => (B.persons[n] || {}).shortName || (B.persons[n] || {}).name || "";
  const kicker = (k) => { const [head, ...rest] = k.split(" · "), of = head.match(/^(.*?) OF NOS? (\d+[abc]?)(?: AND (\d+))?$/i) || head.replace(/\./g, "").match(/^(.*?) OF NOS? (\d+[abc]?)(?: AND (\d+))?$/i);
    const low = (t) => (t ? t[0] + t.slice(1).toLowerCase() : "").replace(/\b(harriet|william)\b/g, (n) => n[0].toUpperCase() + n.slice(1));
    const role = of ? low(of[1]) + " of " + [of[2], of[3]].filter(Boolean).map(who).join(" and ") : /^NOS?\. /.test(head) ? "" : low(head);
    return [role, ...rest].join(" · "); };
  const text = (s) => s.replace(/<a class="pno"[^>]*>(\d+[abc]?)<\/a>/g, "$1").replace(/<span class="nb">(\d+[abc]?[).,;]*(?:<sup[^>]*>.*?<\/sup>)?)<\/span>/g, "$1").replace(/, no\. \d+[abc]?, /g, " ").replace(/\s?\((?:see |her father is )?nos?\. \d+[abc]?(?: and \d+[abc]?)?\)/g, "").replace(/\(nos?\. \d+[abc]?; /g, "(")
    .replace(/, no\. \d+[abc]?(?=\))/g, "").replace(/\s?Printed with nos\. \d+ and \d+\./g, "").replace(/^No\. \d+\. /, "").replace(/^No\. \d+, w/, "W")
    .replace(/, is no\. \d+\./g, ".").replace(/, printed with nos\. \d+ and \d+ and nos\. \d+ and \d+/g, "");
  const walk = (o) => { for (const k in o) { const v = o[k]; if (typeof v === "string") o[k] = k === "kicker" ? kicker(v) : text(v); else if (v && typeof v === "object") walk(v); } };
  [B.chapters, B.parts, B.front.contents].forEach(walk);
})();

/* ---------- entries: one profile each ---------- */
const E = {}, ALL = [];
B.chapters.forEach((ch) => ch.entries.forEach((e, k) => {
  const x = { id: e.id, e, ch, part: ch.part, color: ch.color, nos: e.nos.map(String), i: ALL.length };
  E[e.id] = x; ALL.push(x);
}));
const personOf = (no) => B.persons[String(no)];
ALL.forEach((x) => {
  const ps = x.nos.length ? x.nos.map(personOf).filter(Boolean) : [B.persons[x.id]].filter(Boolean);
  x.people = ps;
  const g = ps.map((p) => p.generation).filter((n) => n != null);
  x.gen = g.length ? Math.min(...g) : null;
  x.relation = x.nos.length ? "" : (ps[0] && ps[0].relation) || "";
  /* relations the data gives only in words, such as "Harriet Wright's brother (53)" */
  const m = x.gen == null && x.relation.match(/\((\d+)\)/);
  if (m && B.persons[m[1]]) { x.sibOf = m[1]; x.gen = B.persons[m[1]].generation; }
  /* the printed line above the name: "NOS. 4 AND 5 · 1914–2009 and 1925–1998" */
  x.role = (x.e.kicker || "").split(" · ")[0];
});

/* ---------- pictures ---------- */
const kindOf = (id) => (B.images[id] || {}).kind;
const bookImg = (id) => { const m = B.images[id]; return { id, thumb: ROOT + m.thumb, large: ROOT + m.large, w: m.width, h: m.height, kind: m.kind }; };
const archImg = (id) => { const m = A.images[id]; return m && m.large ? { id, thumb: ROOT + (m.thumb || m.large), large: ROOT + m.large, w: m.w, h: m.h, kind: m.kind } : null; };
const PIC = {};      // "chapter:no" -> item
B.chapters.forEach((ch) => {
  ch.figures.forEach((f) => {
    const groups = f.groups.map((g) => g.images.map(bookImg));
    PIC[ch.id + ":" + f.no] = { key: ch.id + ":" + f.no, ch, no: f.no, html: f.caption, groups, kind: groups[0][0].kind, entry: f.entry, who: f.who, page: f.page, archive: false };
  });
  ch.blocks.filter((b) => b.type === "archive").forEach((b) => b.items.forEach((it) => {
    const key = ch.id + ":" + it.no, imgs = (A.items[key] || []).map(archImg).filter(Boolean);
    PIC[key] = { key, ch, no: it.no, html: it.html, groups: imgs.map((m) => [m]), kind: imgs.length ? imgs[0].kind : "listed", entry: null, who: it.who, page: it.page, archive: true };
  }));
});
/* pictures added for this edition, on no list in the book */
Object.entries(A.extra || {}).forEach(([cid, l]) => CH[cid] && l.forEach((q, n) => {
  const imgs = [].concat(q.img || q.imgs || []).map(archImg).filter(Boolean); if (!imgs.length) return;
  const key = cid + ":x" + (n + 1); PIC[key] = { key, ch: CH[cid], no: null, html: esc(q.caption || ""), groups: imgs.map((m) => [m]), kind: imgs[0].kind, entry: null, page: null, archive: true, extra: true };
}));
B.parts.filter((p) => p.divider && p.divider.photo).forEach((p) => {
  const g = [[bookImg(p.divider.photo)]];
  PIC["part:" + p.id] = { key: "part:" + p.id, part: p.id, no: null, html: p.divider.caption, groups: g, kind: "photograph", page: p.divider.page, archive: false };
});
if (B.images[B.front.map.image]) PIC["book:map"] = { key: "book:map", no: null, html: B.front.map.title, groups: [[bookImg(B.front.map.image)]], kind: "map", page: 6, archive: false };
const isPhoto = (p) => p.kind === "photograph";

/* which entries cite a number, and where */
const CITED = {};    // key -> [{x, bi}]
B.chapters.forEach((ch) => ch.blocks.forEach((b, bi) => {
  if (b.type !== "p" || !b.refs) return;
  b.refs.forEach((n) => (CITED[ch.id + ":" + n] = CITED[ch.id + ":" + n] || []).push({ entry: b.entry || ch.entries[0].id, bi }));
}));

/* the pictures of a profile. In the shared chapters a picture belongs to the life that cites it;
   those no text cites are given apart, as the book leaves them. */
ALL.forEach((x) => {
  const all = Object.values(PIC).filter((p) => p.ch === x.ch);
  if (x.e.pics) { x.pics = all.filter((p) => x.e.pics.includes(p.no)); x.loose = []; }
  else if (!x.ch.shared) { x.pics = all; x.loose = []; }
  else {
    const mine = (p) => (p.who ? p.who.includes(x.id) : p.entry === x.id || (CITED[p.key] || []).some((c) => c.entry === x.id));
    const owned = (p) => p.entry || CITED[p.key];
    x.pics = all.filter(mine); x.loose = all.filter((p) => !owned(p));
  }
  /* an entry may name its own opening picture (js/split.js) */
  const f = x.pics.find((p) => (x.e.lead ? p.no === x.e.lead : !p.archive));
  x.lead = null;
  if (f && !(x.ch.plate) && (x.e.lead || !x.ch.shared || isPhoto(f))) x.lead = f;
  x.blocks = x.e.text ? x.e.text.map((b, i) => ({ b, bi: 1000 + i })) : x.ch.blocks.map((b, bi) => ({ b, bi })).filter(({ b, bi }) => {
    if (b.type === "figure" || b.type === "entry" || b.type === "archive") return false;
    return b.entry ? b.entry === x.id : !x.ch.shared || nearest(x.ch, bi) === x.id;
  });
});
function nearest(ch, bi) { for (let i = bi; i >= 0; i--) if (ch.blocks[i].entry) return ch.blocks[i].entry; return ch.entries[0].id; }

/* the date a caption opens with: "1936.", "About 1905.", "Undated." */
const opening = (html) => {
  const t = plain(html), m = t.match(/^(.{3,44}?)\.\s+(?=[A-ZÀ-Ý“"‘'(])/);
  return m && (/\d{4}/.test(m[1]) || /^Undated/.test(m[1])) ? m[1] : "";
};
const yearOf = (html) => { const m = opening(html).match(/\b(1[6-9]\d\d|20[0-2]\d)/); return m ? +m[1] : null; };

/* ---------- family ---------- */
const entryOfPerson = (id) => { const p = B.persons[String(id)]; return p && E[p.entry]; };
const uniq = (a) => [...new Set(a)];
function kin(x) {
  const out = { parents: [], siblings: [], children: [] };
  x.people.forEach((p) => {
    const ids = [p.father, p.mother].filter((v) => v != null);
    if (!ids.length) return;
    const es = uniq(ids.map(entryOfPerson).filter(Boolean));
    out.parents.push({ of: p, ids, es });
  });
  /* one row for a shared pair of parents */
  const seen = {};
  out.parents = out.parents.filter((r) => { const k = r.ids.join(); if (seen[k]) { seen[k].also = r.of; return false; } return (seen[k] = r); });
  /* brothers and sisters, kept with the partner they belong to */
  x.people.forEach((p) => {
    const l = (p.siblings || []).map(entryOfPerson).filter(Boolean);
    if (x.sibOf && x.people[0] === p) l.push(entryOfPerson(x.sibOf));
    ALL.forEach((y) => { if (y.sibOf && String(y.sibOf) === String(p.no != null ? p.no : p.id)) l.push(y); });
    const es = uniq(l).filter((y) => y && y !== x); if (es.length) out.siblings.push({ of: p, es });
  });
  out.children = uniq(x.people.flatMap((p) => p.children || []).map(entryOfPerson).filter(Boolean)).filter((y) => y !== x);
  return out;
}
const ord = (n) => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
const genName = (g) => ["The children", "Parents", "Grandparents", "Great-grandparents"][g] || ord(g - 2) + " great-grandparents";
/* a line begins with the grandparents, who share a page */
const lineEntries = (part) => {
  const first = { glass: "4", hunter: "5", hamner: "6", dittmar: "7" }[part];
  return uniq([entryOfPerson(first), ...ALL.filter((x) => x.part === part)]);
};

/* ---------- places ---------- */
const PL = {}, titleKey = (t, p) => plain(t) + "|" + p;
const byTitle = Object.fromEntries(ALL.map((x) => [titleKey(x.e.title, x.e.page), x]));
const COLOR = { glass: PART.glass.color, hunter: PART.hunter.color, hamner: PART.hamner.color, dittmar: PART.dittmar.color, family: PART.family.color };
ALL.forEach((x) => (x.places = []));
/* names of libraries, papers and yearbooks in a caption say where a picture is kept, not what it shows */
const SOURCES = /<i>.*?<\/i>|Austin History Center|Austin Public Library|Coleman Public Library|[A-Z][\w &’']*(?:yearbook|Historical Commission|State Library)|University of Texas(?: at Austin)?|Our Town Austin|Museum of the [\w ]+|via [\w ]+|Sam Houston State[\w ]*|Collection of [\w. ]+/g;
window.PLACES.forEach((p) => {
  const q = { ...p, name: p.label.replace(/^from /, "").replace(/: \w+$/, "").replace(/, 18[\d–]+$/, ""), color: COLOR[p.line] };
  q.printed = p.label + (p.sub ? "; " + p.sub : "");
  q.re = new RegExp("(?<![\\w])(" + p.search.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\w])");
  q.entries = p.chapters.map(([t, pg]) => byTitle[titleKey(t, pg)]).filter(Boolean);
  q.entries.forEach((x) => x.places.push(q));
  PL[q.id] = q;
});
const OFF = window.OFFMAP.map(([t, pg]) => byTitle[titleKey(t, pg)]).filter(Boolean);
const PLACE_PART = { austin: ["part:dittmar", "part:glass"], "coleman-county": ["part:hunter"], huntsville: ["part:hamner"] };
function dedupe(list) { const s = new Set(); return list.filter((p) => { const k = plain(p.html); if (s.has(k)) return false; s.add(k); return true; }); }
const byYear = (a, b) => (yearOf(a.html) || 9999) - (yearOf(b.html) || 9999);
function placePics(q) {
  if (q._pics) return q._pics;
  const extra = (PLACE_PART[q.id] || []).map((k) => PIC[k]);
  const hit = Object.values(PIC).filter((p) => p.ch && p.groups.length && q.re.test(plain(p.html.replace(SOURCES, " "))));
  return (q._pics = dedupe([...extra, ...hit.sort(byYear)]));
}
/* the first sentence in a life that names the place, word for word */
/* the first dated sentence naming the place, except where a plainer one follows */
const PICKS = { "austin:coleman-glass-and-dorothy-hamner": "Coleman was born in Austin", "austin:john-bernhardt-franklin-wende": "He lived at Bluff Springs" };
function placeLine(q, x) {
  let best = null;
  for (const { b, bi } of x.blocks) {
    if (b.type !== "p") continue;
    const t = plain(b.html.replace(/<sup.*?<\/sup>/g, ""));
    if (!q.re.test(t)) continue;
    const ss = t.match(/.+?(?:[.?!]["”’']?(?=\s+[A-Z“"‘])|$)/gs) || [t];
    const parts = []; let acc = "";
    ss.forEach((s) => { acc += s; if (!/(?:\b(?:Mr|Mrs|Dr|St|Rev|Jr|Sr|Co|Capt|Lt|Col|Gen|No|no|nos|U\.S|vs)|\b[A-Z])\.$/.test(acc)) { parts.push(acc.trim()); acc = ""; } });
    if (acc) parts.push(acc.trim());
    for (const s of parts) if (q.re.test(s)) {
      const r = { s, bi, dated: /\b(?:1[6-9]|20)\d\d\b/.test(s) }, pick = PICKS[q.id + ":" + x.id];
      if (pick) { if (s.startsWith(pick)) return r; } else if (r.dated) return r;
      best = best || r;
    }
  }
  return best;
}

/* ---------- years ---------- */
const ERAS = [
  { id: "before-1800", from: 1690, to: 1799, name: "Before 1800", line: "The Glasses settle at Opequon Creek, Virginia.", pic: "samuel-glass-and-elizabeth-rutherford:1" },
  { id: "1800", from: 1800, to: 1849, name: "1800–1849", line: "To Tennessee, and to Texas.", pic: "josiah-pilant-and-lenora-balance:1" },
  { id: "1850", from: 1850, to: 1899, name: "1850–1899", line: "Smiths, Wendes and Carleys come to Texas.", pic: "henry-clay-skaggs-and-ellen-robertson:1" },
  { id: "1900", from: 1900, to: 1949, name: "1900–1949", line: "Coleman County, Elgin and Austin.", pic: "robert-taylor-glass:18" },
  { id: "1950", from: 1950, to: 2026, name: "1950 to now", line: "A marriage in Austin, and three children.", pic: "coleman-glass-and-dorothy-hamner:25" }
];
const ERA = Object.fromEntries(ERAS.map((e) => [e.id, e]));
/* the years printed with a name, as spans. a or b is null where the book gives only one end. */
function spans(x) {
  const d = x.e.dates; if (!d) return [];
  const ys = (s) => (s.match(/\b1[6-9]\d\d|\b20\d\d/g) || []).map(Number);
  if (/married/.test(d)) return [{ a: null, b: ys(d)[0] }];                       // "died 1854; married 1802"
  if (/^born/.test(d) && !/died|–/.test(d)) return ys(d).map((a) => ({ a, b: null }));
  if (/born about 1811/.test(d)) return [{ a: 1811, b: null }, { a: 1802, b: null }];
  if (/ to the /.test(d) || /died between/.test(d)) { const y = ys(d); return [{ a: y[0], b: y[1] }]; }
  return d.split(/ and |; /).map(ys).filter((y) => y.length).map((y) => (y.length > 1 ? { a: y[0], b: y[1] } : { a: y[0], b: null }));
}
ALL.forEach((x) => {
  x.spans = spans(x).map((s) => ({ ...s, now: s.b == null && x.gen != null && x.gen <= 1 }));
  x.eras = ERAS.filter((r) => x.spans.some((s) => {
    const a = s.a == null ? s.b : s.a, b = s.b == null ? (s.now ? 2026 : a) : s.b;
    return a <= r.to && b >= (r.id === "before-1800" ? 0 : r.from);
  }) || B.back.timeline.events.some((t) => t.chapter === x.ch.id && !x.ch.shared && !x.e.text && inEra(t.date, r)));
});
function inEra(date, r) { const m = String(date).match(/\d{4}/); const y = m && +m[0]; return y && y <= r.to && (r.id === "before-1800" || y >= r.from); }
const eraEvents = (r) => B.back.timeline.events.filter((t) => inEra(t.date, r));
const UNDATED = ALL.filter((x) => !x.eras.length);
function eraPics(r) {
  return (r._pics = r._pics || dedupe(Object.values(PIC).filter((p) => p.groups.length && inEra(yearOf(p.html), r)).sort(byYear)));
}

/* pages of the printed book */
function entryAtPage(n) {
  let hit = null;
  ALL.forEach((x) => { if (!x.e.text && x.e.page <= n && x.ch.lastPage >= n && (!hit || x.e.page >= hit.e.page)) hit = x; });
  return hit;
}
