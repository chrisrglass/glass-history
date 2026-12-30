/* "Who was living": the family tree as it stood in one year of an era. The tree stays put; the year changes around it. */
"use strict";
const LW = 214, LGAP = 22, LCOLS = 5;
const lName = (p) => (p.shortName || p.name).replace(/\s*\bUnknown\b( Name)?/g, "").trim() || "Name not known";
let living = null;
const lYears = (p) => { const [a, b] = String(p.dates || "").split(/[-–]/).map((s) => +(String(s).match(/(1[5-9]|20)\d\d/) || [0])[0]); return { a: a || null, b: b || null }; };
const lState = (p, y) => { const { a, b } = lYears(p); if (a && y < a) return "unborn"; if (b && y > b) return "gone"; return a && (b || a >= 1915) ? "alive" : "unknown"; };

function lLayout(r) {
  const who = Object.values(B.persons).filter((p) => p.no != null || /^1[abc]$/.test(p.id)), C = new Map();
  who.forEach((p) => { const n = p.no != null ? +p.no : 1, gen = Math.floor(Math.log2(n)), key = n - (n > 1 ? n % 2 : 0);
    if (!C.has(key)) C.set(key, { key, gen, people: [] }); C.get(key).people.push({ ...p, n }); });
  C.forEach((c) => c.people.sort((a, b) => a.n - b.n || String(a.id).localeCompare(String(b.id))));
  /* start at the youngest generation anyone had yet been born into by the end of the era */
  const born = [...C.values()].filter((c) => c.people.some((p) => (lYears(p).a || 9999) <= r.to)), g0 = Math.min(...born.map((c) => c.gen)), last = g0 + LCOLS - 1;
  const nodes = [], lines = [], bottom = {}; let y = 0;
  const place = (c) => {
    const older = c.gen < last ? [...new Set(c.people.map((p) => (c.gen === 0 ? 2 : p.n * 2)))].map((k) => C.get(k)).filter(Boolean).map(place) : [];
    const h = 14 + Math.max(58, c.people.reduce((t, p) => t + (lName(p).length > 19 ? 58 : 38), 0)), mid = older.length ? (older[0].mid + older[older.length - 1].mid) / 2 : y + h / 2;
    const top = Math.max(mid - h / 2, bottom[c.gen] || 0), n = { c, x: (c.gen - g0) * (LW + LGAP), top, h, mid: top + 1 };
    bottom[c.gen] = top + h + 6; if (!older.length) y = Math.max(y, top + h + 6);
    older.forEach((o) => { const x1 = n.x + LW, m = x1 + LGAP / 2; lines.push(`M${x1} ${n.mid}H${m}V${o.mid}H${o.x}`); });
    nodes.push(n); return n;
  };
  [...C.values()].filter((c) => c.gen === g0).sort((a, b) => a.key - b.key).forEach(place);
  const gens = [...new Set(nodes.map((n) => n.c.gen))].sort((a, b) => a - b);
  return { nodes, lines, gens, g0, w: gens.length * (LW + LGAP) - LGAP, h: Math.max(...nodes.map((n) => n.top + n.h)) };
}

function lDraw(year) {
  const L = living.layout;
  const person = (p) => { const s = lState(p, year), { a, b } = lYears(p), x = E[p.entry];
    const note = s === "alive" ? `age ${year - a}` : s === "gone" ? `died ${b}` : s === "unborn" ? "" : a ? `born ${a}` : b ? `died ${b}` : "";
    const t = `${esc(lName(p))}<small>${note}</small>`; return x && s !== "unborn" ? `<a class="lp ${s}" href="${link(x)}">${t}</a>` : `<span class="lp ${s}">${t}</span>`; };
  const pic = (c) => { const x = E[c.people[0].entry]; if (x && x.lead && isPhoto(x.lead)) return `<img loading="lazy" src="${first(x.lead).thumb}" alt="">`;
    return `<span class="ph">${lName(c.people[0]).split(" ").map((w) => (w.match(/^\p{Lu}/u) || [""])[0]).join("").slice(0, 3)}</span>`; };
  const tree = `<svg width="${L.w}" height="${L.h}" aria-hidden="true"><path d="${L.lines.join("")}"/></svg>` + L.nodes.map((n) => {
    const st = n.c.people.map((p) => lState(p, year)), cls = st.every((s) => s === "unborn") ? " nobody" : st.every((s) => s === "gone" || s === "unborn") ? " alloff" : "";
    const x = E[n.c.people[0].entry];
    return `<div class="lnode${cls}" style="--c:${x ? x.color : "#1d1a16"};left:${n.x}px;top:${n.top}px;width:${LW}px">${pic(n.c)}<div>${n.c.people.map(person).join("")}</div></div>`; }).join("");
  const others = ALL.filter((x) => !x.nos.length && !x.people.some((p) => /^1[abc]$/.test(p.id)) && x.spans.some((s) => s.a != null && s.a <= year && (s.b != null ? s.b >= year : s.now)));
  $("#lyear").textContent = year;
  $("#ltree").innerHTML = tree;
  $("#lothers").innerHTML = others.length ? `<h3>Also living, with pages of their own</h3><p class="ylist">${others.map((x) => `<a href="${link(x)}">${x.e.title}</a>`).join("")}</p>` : "";
}

function livingSection(r) {
  const to = Math.min(r.to, 2026), year = r.id === "1950" ? r.from : r.id === "before-1800" ? 1775 : Math.round((r.from + to) / 10) * 5;
  living = { layout: lLayout(r), year };
  const L = living.layout;
  return `<section class="living"><h2 class="sec">Who was living</h2>
    <div class="lbar"><b id="lyear" aria-live="polite">${year}</b><input type="range" id="lrange" min="${r.from}" max="${to}" value="${year}" aria-label="Year"></div>
    <div class="lscroll"><div class="lheads" style="width:${L.w}px">${L.gens.map((g) => `<span style="width:${LW}px">${genName(g)}</span>`).join("")}</div>
      <div id="ltree" style="width:${L.w}px;height:${L.h}px"></div></div>
    <div id="lothers"></div></section>`;
}
function wireLiving(root) {
  const box = $(".living", root); if (!box) return;
  lDraw(living.year);
  /* on a narrow screen, open at the first generation with someone living */
  const n = living.layout.nodes.filter((q) => q.c.people.some((p) => lState(p, living.year) === "alive")).sort((a, b) => a.x - b.x || a.top - b.top)[0];
  const s = $(".lscroll", box); if (n && s.clientWidth < 700) { s.scrollLeft = n.x; }
  $("#lrange", box).addEventListener("input", (e) => lDraw(+e.target.value));
}
