/* "How am I related?" The reader says who they are once; each life then says what it is to them.
   Worked out from the book's own parent links. The choice stays in this browser. */
"use strict";
const DEG = [["is", 0], ["is a child of", 1], ["is a grandchild of", 2], ["is a great-grandchild of", 3]];
const ME_KEY = "glass-me";
const EXTRA = {};
B.chapters.forEach((ch) => ch.blocks.filter((b) => b.type === "panel" && b.rows && /CHILDREN/.test(b.heading)).forEach((b) => {
  const x = E[b.entry || ch.entries[0].id], parents = x.people.map((p) => String(p.id)).filter((i) => B.persons[i]); if (!parents.length) return;
  const father = B.persons[parents[0]], surname = father.name.split(" ").pop(), made = [];
  b.rows.forEach((row) => {
    const bits = plain(row[0]).split(", "), given = bits[0].trim(), first = given.split(" ")[0];
    if (Object.values(B.persons).some((p) => (parents.includes(String(p.father)) || parents.includes(String(p.mother))) && p.name.split(" ")[0] === first)) return;
    const name = / (Glass|Primm|Pittman)$/.test(given) ? given : `${given} ${surname}`, id = "k-" + fold(name).replace(/[^a-z]+/g, "-");
    EXTRA[id] = { id, name, shortName: first, father: parents[0], mother: parents[1], entry: x.id, virtual: true, siblings: made.slice(), children: [],
      generation: (x.gen ?? 1) - 1, dates: "",
      relation: /^(Anna|Clarissa|Abigail|Emily|Amelia)$/.test(first) ? "Daughter of" : /^(Joshua|Jackson|Jonathan)$/.test(first) ? "Son of" : "", note: plain(row[1] || "") || bits.slice(1).join(", ") || "child of " + plain(x.e.title) };
    made.forEach((s) => EXTRA[s].siblings.push(id)); made.push(id);
  });
}));
const PERSON = (id) => B.persons[id] || EXTRA[id];
const SEXES = { "+": "Son", "-": "Daughter" };
{ const same = (s) => fold(s).replace(/[^a-z]+/g, " ").trim();
  const byName = {}; Object.values(EXTRA).forEach((p) => { byName[same(p.name)] = p; });
  KINFOLK.trim().split("\n").forEach((line) => {
    const [ref, ...kids] = line.split("|").map((s) => s.trim());
    /* a number is an ancestor; a name is someone listed above, or a life that has its own page */
    const parent = B.persons[ref] || byName[same(ref)] || Object.values(B.persons).find((p) => p.name === ref || p.entry === ref);
    const entry = parent ? parent.entry : Object.keys(E).find((k) => plain(E[k].e.title) === ref); if (!entry) return;
    const pid = parent ? String(parent.id) : String(E[entry].people[0].id), p0 = PERSON(pid), other = B.persons[ref] ? B.persons[+ref % 2 ? +ref - 1 : +ref + 1] : null;
    const made = [];
    kids.forEach((k) => {
      const m = k.match(/^(.*?)(?: ([+-]))?(?: (born \d{4}|\d{4}-\d{4}))?$/), name = m[1].trim(), id = "f-" + same(name).replace(/ /g, "-") + "-" + pid;
      if (Object.values(EXTRA).some((x) => same(x.name) === same(name) && x.father === pid)) return;
      const q = EXTRA[id] = { id, name, shortName: name.split(" ")[0], father: pid, mother: other ? String(other.id) : undefined, entry: p0.entry || entry, virtual: true,
        relation: m[2] ? `${SEXES[m[2]]} of` : "", siblings: made.slice(), children: [], generation: (p0.generation ?? 1) - 1,
        dates: m[3] ? (m[3].startsWith("born ") ? m[3].slice(5) + "-" : m[3]) : "", note: m[3] || "child of " + p0.name };
      made.forEach((s) => EXTRA[s].siblings.push(id)); made.push(id); byName[same(name)] = q;
    });
  });
}
let ME = null;
try { ME = JSON.parse(localStorage.getItem(ME_KEY)); } catch (e) {}
const validMe = (m) => !!(m && PERSON(m.id) && m.d >= 0 && m.d <= 3);
if (!validMe(ME)) ME = null;

/* a person's parents; a brother or sister without them recorded takes a sibling's */
function parentsOf(id) {
  const p = PERSON(id); if (!p) return [];
  const of = (q) => [q.father, q.mother].filter((v) => v != null && PERSON(v)).map(String);
  if (of(p).length) return of(p);
  for (const s of p.siblings || []) { const q = B.persons[s]; if (q && of(q).length) return of(q); }
  const m = (p.relation || "").match(/(?:brother|sister) \((\d+)\)/);
  return m && B.persons[m[1]] ? of(B.persons[m[1]]) : [];
}
function climb(start) {           // id -> { d: generations up, via: the child it was reached from }
  const out = new Map(start.map((s) => [s.id, { d: s.d, via: null }])), queue = start.map((s) => s.id);
  for (let i = 0; i < queue.length; i++) {
    const at = queue[i];
    parentsOf(at).forEach((p) => { if (!out.has(p)) { out.set(p, { d: out.get(at).d + 1, via: at }); queue.push(p); } });
  }
  return out;
}
function mine(me) {
  const q = PERSON(me.id), start = [{ id: String(me.id), d: me.d }];
  const sp = B.persons[q.spouse];
  if (me.d && sp && (q.children || []).length && String(sp.children) === String(q.children)) start.push({ id: String(q.spouse), d: me.d });
  return climb(start);
}

/* m, f, or "" where the book does not say */
function sex(p) {
  if (p.id === "1a" || p.id === "1c") return "f";
  if (p.id === "1b") return "m";
  if (p.no != null) return p.no % 2 ? "f" : "m";
  const r = p.relation || "";
  return /^son\b|brother/i.test(r) ? "m" : /^daughter\b|sister/i.test(r) ? "f" : "";
}
const pick = (s, m, f, n) => (s === "m" ? m : s === "f" ? f : n);
const greats = (n) => (n <= 0 ? "" : n === 1 ? "great-" : n === 2 ? "great-great-" : ord(n) + " great-");
function word(a, b, s) {          // a: reader up to the shared ancestor, b: the other person up to it
  if (!a && !b) return "you";
  if (!b) return a === 1 ? pick(s, "your father", "your mother", "your parent") : "your " + greats(a - 2) + pick(s, "grandfather", "grandmother", "grandparent");
  if (!a) return b === 1 ? pick(s, "your son", "your daughter", "your child") : "your " + greats(b - 2) + pick(s, "grandson", "granddaughter", "grandchild");
  if (a === 1 && b === 1) return pick(s, "your brother", "your sister", "your brother or sister");
  if (b === 1) return "your " + greats(a - 2) + pick(s, "uncle", "aunt", "aunt or uncle");
  if (a === 1) return "your " + greats(b - 2) + pick(s, "nephew", "niece", "niece or nephew");
  const n = Math.min(a, b) - 1, r = Math.abs(a - b);
  return "your " + (n === 1 ? "first" : n === 2 ? "second" : n === 3 ? "third" : ord(n)) + " cousin" + (r ? ", " + (r === 1 ? "once" : r === 2 ? "twice" : r + " times") + " removed" : "");
}
function blood(me, id, up = mine(me)) {
  const theirs = climb([{ id, d: 0 }]); let best = null;
  theirs.forEach((t, k) => { const u = up.get(k); if (u && (!best || u.d + t.d < best.a + best.b)) best = { a: u.d, b: t.d, at: k }; });
  if (!best) return null;
  const through = []; for (let k = up.get(best.at).via; k; k = up.get(k).via) through.unshift(k);
  return { ...best, text: word(best.a, best.b, sex(PERSON(id))), through: best.a > 1 ? through : [] };
}
/* by blood, or else as the husband or wife of someone who is */
function relation(me, id, up) {
  const r = blood(me, id, up); if (r) return r;
  const p = PERSON(id), s = p && B.persons[p.spouse]; if (!s) return null;
  const q = blood(me, String(p.spouse), up); if (!q) return null;
  return { a: q.a, b: q.b, through: [], married: true, text: (q.text === "you" ? "married to you" : pick(sex(p), "the husband", "the wife", "married to") + (sex(p) ? " of " : " ") + q.text) };
}
const shortName = (id) => PERSON(id).shortName || PERSON(id).name;

/* the line under a name on a profile */
function kinLine(x) {
  if (!ME) return `<p class="rel-me ask"><a href="#/me">How am I related?</a></p>`;
  const up = mine(ME), ids = x.people.map((p) => String(p.id)).filter((i) => B.persons[i]);
  const found = ids.map((id) => ({ id, r: relation(ME, id, up) })).filter((f) => f.r);
  if (!found.length) return `<p class="rel-me ask"><span>No family link to you is recorded.</span> <a href="#/me">Change who you are</a></p>`;
  const cap1 = (t) => t[0].toUpperCase() + t.slice(1);
  const lines = found.map((f) => (f.r.text === "you" ? "This is you." : found.length === 1 && x.people.length === 1 ? cap1(f.r.text) + "." : `${esc(shortName(f.id))}: ${f.r.text}.`));
  const path = found.map((f) => f.r.through).find((t) => t.length > 1) || [];
  const th = ME.d ? path : path.slice(1);      /* no need to tell readers they come through themselves */
  return `<div class="rel-me">${lines.map((l) => `<p>${l}</p>`).join("")}${th.length ? `<p class="via">Through ${th.map((i) => esc(shortName(i))).join(", then ")}</p>` : ""}<a href="#/you">Your family page</a> · <a href="#/me">Not you?</a></div>`;
}

function setMe(m) {
  ME = validMe(m) ? m : null;
  try { ME ? localStorage.setItem(ME_KEY, JSON.stringify(ME)) : localStorage.removeItem(ME_KEY); } catch (e) {}
}
document.addEventListener("click", (e) => { if (e.target.closest("[data-forget]")) { setMe(null); location.hash = "#/"; } });

/* lives with no photograph of their own open on a record, clipping or place from that life (chosen by eye) */
Object.entries({ "hector-glass-and-hardenia-nolen": 1, "john-d-campbell-and-eliannah-reed": 3, "samuel-glass-and-elizabeth-rutherford": 1, "robert-glass-and-elizabeth-fulton": 1,
  "emory-trent-and-ophelia-lowthorp": 6, "john-james-hunter-and-margaret-mosley": 3, "thomas-shelton-and-rachel-wood": 3, "james-k-polk-trent-and-mary-delilah-parsons": 3,
  "william-moore-and-mathilda-simpson": 16, "john-lyle-smith-and-sarah-murray": 5, "turner-hamner-and-ann-stone": 1, "josiah-pilant-and-lenora-balance": 1,
  "frederick-ogden-nash": 3, "walter-murray-and-frances-warren": 4, "daniel-stone-and-alley-shores": 1, "elisha-pilant-and-casandria-martin": 2,
  "israel-wright-and-susanna-ferguson": 2, "martin-dittmar-and-catherine-oschmann": 2, "carl-wende-and-agnes-przygode": 10, "john-bernhardt-franklin-wende": 1 }).forEach(([id, no]) => {
  const x = E[id], p = x && x.pics.find((q) => q.no === no && !q.archive);
  if (p && !x.lead) x.open = p;
});
/* two lives open better on a later picture in the set: Tony at his desk in 1953, Jimmy Gentry as a young teacher in 1962 */
Object.entries({ "tony-glass-and-louise-hunter": 24, "james-cannon-jimmy-gentry": 14 }).forEach(([id, no]) => {
  const x = E[id], p = x && x.pics.find((q) => q.no === no && !q.archive);
  if (p) x.open = p;
});
