/* The line above the profile suggested at the foot of each page: "Learn more about Judy’s grandparents".
   The words are worked out from the parent and marriage links in the book's data, with the few links below that the book
   gives only in words. Loaded after js/data.js and js/kin.js. */
"use strict";
/* The profile suggested at the foot of a page is the next one in the book, except here, where the next one belongs to
   another branch: these pages suggest a close relative. No two pages suggest each other. */
const SUGGEST = {
  "robert-david-glass-and-margaret-alice-carley": "robert-carley-and-jane-eliza-taylor",
  "robert-monroe-skaggs-and-ella-campbell": "robert-hector-glass-and-willie-anne-skaggs",
  "hector-glass-and-hardenia-nolen": "robert-david-glass-and-margaret-alice-carley",
  "robert-carley-and-jane-eliza-taylor": "robert-hector-glass-and-willie-anne-skaggs",
  "henry-clay-skaggs-and-ellen-robertson": "robert-monroe-skaggs-and-ella-campbell",
  "john-d-campbell-and-eliannah-reed": "robert-monroe-skaggs-and-ella-campbell",
  "mary-sarah-glass": "hector-glass-and-hardenia-nolen",
  "general-lee-nolen-and-mary-turner": "hector-glass-and-hardenia-nolen",
  "abraham-modock-skaggs-and-rhodia-smith": "henry-clay-skaggs-and-ellen-robertson",
  "samuel-glass-and-elizabeth-rutherford": "the-glasses-of-rose-hill-and-glen-burnie",
  "the-glasses-of-rose-hill-and-glen-burnie": "samuel-fielding-glass",
  "the-nolens-and-the-turners": "general-lee-nolen-and-mary-turner",
  "james-skaggs-susanah-modock-david-smith-and-elizabeth-boone": "abraham-modock-skaggs-and-rhodia-smith",
  "robert-glass-and-elizabeth-fulton": "samuel-glass-and-elizabeth-rutherford",
  "benjamin-and-elizabeth-rutherford": "samuel-glass-and-elizabeth-rutherford",
  "jerry-and-amanda-rogers": "james-skaggs-susanah-modock-david-smith-and-elizabeth-boone",
  "samuel-glass-and-mary-gamble": "robert-glass-and-elizabeth-fulton",
  "the-earlier-rutherfords": "benjamin-and-elizabeth-rutherford",
  "john-and-elizabeth-glass": "samuel-glass-and-mary-gamble",
  "john-wesley-hunter-and-anna-lee-shelton": "joshua-wood-and-elizabeth-cunningham",
  "emory-trent-and-ophelia-lowthorp": "jay-hunter-and-sarah-mae-trent",
  "john-james-hunter-and-margaret-mosley": "john-wesley-hunter-and-anna-lee-shelton",
  "thomas-shelton-and-rachel-wood": "jay-hunter-and-sarah-mae-trent",
  "james-k-polk-trent-and-mary-delilah-parsons": "thomas-strick-parsons-and-margaret-young",
  "james-francis-lowthorpe-and-ophelia-moore": "churchill-and-lucy-lowthorp",
  "joshua-wood-and-elizabeth-cunningham": "thomas-shelton-and-rachel-wood",
  "blake-berle-trent-and-sabra-bishop": "james-k-polk-trent-and-mary-delilah-parsons",
  "joseph-parsons-and-sophrona-chapman": "emory-trent-and-ophelia-lowthorp",
  "churchill-and-lucy-lowthorp": "emory-trent-and-ophelia-lowthorp",
  "william-moore-and-mathilda-simpson": "james-francis-lowthorpe-and-ophelia-moore",
  "john-blake-trent-and-martha-mitchell": "blake-berle-trent-and-sabra-bishop",
  "thomas-strick-parsons-and-margaret-young": "joseph-parsons-and-sophrona-chapman",
  "the-moores-and-the-simpsons": "william-moore-and-mathilda-simpson",
  "judge-edward-josiah-hamner": "edwin-hamner-and-sue-smith",
  "asa-urbin-smith": "robert-thomson-smith-and-harriet-wright",
  "turner-hamner-and-ann-stone": "edward-daniel-hamner-and-mary-eliza-pilant",
  "josiah-pilant-and-lenora-balance": "edward-daniel-hamner-and-mary-eliza-pilant",
  "walter-murray-and-frances-warren": "john-lyle-smith-and-sarah-murray",
  "daniel-stone-and-alley-shores": "turner-hamner-and-ann-stone",
  "elisha-pilant-and-casandria-martin": "josiah-pilant-and-lenora-balance",
  "enoch-smith": "henry-smith-and-sarah-crosby",
  "israel-wright-and-susanna-ferguson": "thomas-jefferson-wright",
  "henry-smith-and-sarah-crosby": "robert-thomson-smith-and-harriet-wright",
  "nathaniel-halley-and-mary-thompson": "william-smith-and-mary-eleanor-halley",
  "george-dittmar-and-emilie-wende": "carl-wende-and-agnes-przygode",
  "joseph-beck-and-mathilde-neuman": "paul-hamner-and-alma-dittmar",
  "martin-dittmar-and-catherine-oschmann": "john-anton-dittmar-and-mathilde-beck"
};
const suggested = (x) => E[SUGGEST[x.id]] || ALL[x.i + 1] || ALL[0];
const RELATED = (() => {
/* ---------- what the pages say but the data does not hold ---------- */
const STATED = {
  /* "Rebecca Channell was reportedly a great-great-granddaughter of Samuel F. Glass, through his son Samuel F. Jr. and Jr.'s daughter Corinne" */
  "s-samuel-jr": { up: ["64"], sex: "m" }, "s-corinne": { up: ["s-samuel-jr"], sex: "f" }, "s-corinne-child": { up: ["s-corinne"], sex: "" },
  "s-rebecca": { up: ["s-corinne-child"], sex: "f" }, "james-cannon-jimmy-gentry": { up: [], sex: "m", spouse: "s-rebecca" },
  /* "Thomas Glass was born at Rose Hill, a son of Samuel and Elizabeth": the first life on the Rose Hill page */
  "the-glasses-of-rose-hill-and-glen-burnie": { up: ["128", "129"], sex: "m" },
  /* Robert Thomson and Harriet Smith's daughter Susanna, her daughter Eleanor, her daughter Mattie, her son Ogden */
  "s-susanna": { up: ["52", "53"], sex: "f" }, "s-eleanor": { up: ["s-susanna"], sex: "f" }, "s-mattie": { up: ["s-eleanor"], sex: "f" }, "frederick-ogden-nash": { up: ["s-mattie"], sex: "m" },
  /* one record for two people */
  "s-lucile": { up: ["12", "13"], sex: "f" }, "s-edward": { up: ["12", "13"], sex: "m" }
};
const TWO = { "lucile-and-edward-hamner": ["s-lucile", "s-edward"] };
/* Lucy Lowthorp "appears to have been James's stepmother" */
const STEP = { "46": "93" };
/* Mary Sarah was Samuel's first wife; William's mother was his second */
const WIFE = { "65": "first wife" };
/* relations the pages give without the steps between: Rebecca Gentry and the later Glasses of Rose Hill share Samuel and
   Elizabeth; Nash and Lieutenant Smith both descend from William Smith (1742), and his page calls him a distant cousin */
const GIVEN = {
  "james-cannon-jimmy-gentry>the-glasses-of-rose-hill-and-glen-burnie": "Jimmy’s wife’s cousins",
  "frederick-ogden-nash>lieutenant-william-harvey-smith": "Ogden’s distant cousin",
  /* each a page about two families, joined when their children married */
  "the-nolens-and-the-turners>general-lee-nolen-and-mary-turner": "the Nolens’ son and the Turners’ daughter",
  "the-moores-and-the-simpsons>william-moore-and-mathilda-simpson": "the Moores’ son and the Simpsons’ daughter",
  "general-lee-nolen-and-mary-turner>the-nolens-and-the-turners": "General Lee and Mary’s parents",
  "samuel-glass-and-elizabeth-rutherford>the-glasses-of-rose-hill-and-glen-burnie": "Samuel and Elizabeth’s son Thomas and his family",
  "jerry-and-amanda-rogers>james-skaggs-susanah-modock-david-smith-and-elizabeth-boone": "Jerry and Amanda’s daughter and her husband"
};
/* the name each is called by on the page, where it is not the first word of the title */
const CALLED = { "robert-taylor-glass": "Taylor", "james-cannon-jimmy-gentry": "Jimmy", "thomas-jefferson-wright": "Jeff", "frederick-ogden-nash": "Ogden", "judge-edward-josiah-hamner": "Edward", "lieutenant-william-harvey-smith": "William",
  "the-glasses-of-rose-hill-and-glen-burnie": "Thomas Glass", "s-lucile": "Lucile", "s-edward": "Edward", "9": "Willie Anne", "11": "Sarah Mae", "21": "Anna Lee", "65": "Mary Sarah", "66": "General Lee" };
const PAIR = { "516,517": "the younger Robert and Margaret" };      /* two couples of the same names on one page */

/* ---------- the family as a graph ---------- */
const G = {};
Object.values(B.persons).forEach((p) => {
  const x = E[p.entry], id = String(p.id), said = x && x.people.length === 1 && x.people[0] === p ? x.role : "";
  G[id] = { up: parentsOf(id), spouse: p.spouse != null ? String(p.spouse) : null, sex: sex(p) || (/^son\b|brother$/i.test(said) ? "m" : /^daughter\b|sister$/i.test(said) ? "f" : "") };
});
Object.entries(STATED).forEach(([id, s]) => (G[id] = { spouse: null, ...s }));
Object.entries(G).forEach(([id, g]) => { if (g.spouse && G[g.spouse]) G[g.spouse].spouse = id; });
Object.entries(STEP).forEach(([id, s]) => (G[id].up = G[id].up.filter((p) => p !== s)));
const ups = {};
const above = (id) => {            /* each ancestor and how many generations up */
  if (ups[id]) return ups[id];
  const m = new Map([[id, 0]]), q = [id];
  for (const at of q) G[at].up.forEach((p) => { if (G[p] && !m.has(p)) { m.set(p, m.get(at) + 1); q.push(p); } });
  return (ups[id] = m);
};
const tie = (a, b) => {            /* a and b by blood: generations from each up to the nearest shared person */
  let best = null; const B2 = above(b);
  above(a).forEach((d, k) => { if (B2.has(k) && (!best || d + B2.get(k) < best.a + best.b)) best = { a: d, b: B2.get(k) }; });
  if (best && best.a === 1 && best.b === 1) { const [p, q] = [G[a].up, G[b].up]; best.half = p.filter((v) => q.includes(v)).length === 1 && p.length + q.length > 2; }
  return best;
};

/* ---------- words ---------- */
/* what the second person is to the first; `s` is "m", "f", "" or, for two or more together, "mf", "mm", "ff" or "?" */
function term({ a, b, half }, s) {
  const many = s.length > 1 || s === "?", w = (m, f, n, ns = n + "s", both = ns) => (s === "m" ? m : s === "f" ? f : s === "mm" ? m + "s" : s === "ff" ? f + "s" : s === "mf" ? both : many ? ns : n);
  if (!b) return a === 1 ? w("father", "mother", "parent") : greats(a - 2) + w("grandfather", "grandmother", "grandparent");
  if (!a) return b === 1 ? w("son", "daughter", "child", "children", "daughter and son") : greats(b - 2) + w("grandson", "granddaughter", "grandchild", "grandchildren");
  if (a === 1 && b === 1) return (half ? "half-" : "") + w("brother", "sister", "sibling", "siblings", half ? "siblings" : "brother and sister");
  if (b === 1) return greats(a - 2) + w("uncle", "aunt", "aunt or uncle", "aunts and uncles", "aunt and uncle");
  if (a === 1) return greats(b - 2) + w("nephew", "niece", "niece or nephew", "nieces and nephews", "niece and nephew");
  const n = Math.min(a, b) - 1, r = Math.abs(a - b);
  return (n === 1 ? "first" : n === 2 ? "second" : n === 3 ? "third" : ord(n)) + " cousin" + (many ? "s" : "") + (r ? " " + (r === 1 ? "once" : r === 2 ? "twice" : r + " times") + " removed" : "");
}
const wed = (id) => WIFE[id] || pick(G[id].sex, "husband", "wife", "spouse");
const own = (s, plural) => s + (plural ? "’" : "’s");
const list = (l) => (l.length < 2 ? l[0] : l.slice(0, -1).join(", ") + " and " + l[l.length - 1]);
const isGroup = (x) => /^The /i.test(plain(x.e.title));

/* the people a page is about: the pair in its title, or everyone on a page about whole families */
function subjects(x) {
  if (!x.people.length) return [];
  const ids = x.people.map((p) => String(p.id)); if (ids.length === 1) return TWO[ids[0]] || ids;
  return isGroup(x) ? ids : x.people.filter((p) => p.generation === x.gen).map((p) => String(p.id));
}
function called(x, id) {
  if (CALLED[id]) return CALLED[id];
  const p = B.persons[id];
  if (x.people.length === 1) return (p.shortName || p.name).split(" ")[0];
  const i = subjects(x).indexOf(id), part = plain(x.e.title).split(/, | and /)[i];
  return (part || p.name).split(" ")[0];
}

/* ---------- the shortest way from one person to another, over at most one marriage ---------- */
function way(a, b) {
  const t = tie(a, b); let best = t && a !== b ? { cost: t.a + t.b, to: t } : null;
  Object.entries(G).forEach(([u, g]) => {
    const v = g.spouse; if (!v || !G[v] || v === a || u === b) return;
    const p = tie(a, u), q = p && tie(v, b); if (!q) return;
    const cost = p.a + p.b + q.a + q.b + 1.5; if (best && cost >= best.cost) return;
    best = { cost, from: u === a ? null : { ...p, id: u }, wed: v, to: v === b ? null : q };
  });
  return best;
}
/* whose relation it is: "son’s", "brother’s wife’s"; a child's husband or wife is an in-law */
function through(w) {
  if (!w.wed) return "";
  if (!w.from) return wed(w.wed);
  if (!w.from.a && w.from.b === 1 && G[w.wed].sex) return pick(G[w.wed].sex, "son-in-law", "daughter-in-law");
  return own(term(w.from, G[w.from.id].sex)) + " " + wed(w.wed);
}

/* what page y is to page x, in words, or "" where no link is recorded */
function describe(x, y) {
  if (GIVEN[x.id + ">" + y.id]) return GIVEN[x.id + ">" + y.id];
  const from = subjects(x), to = subjects(y); let ways = [];
  from.forEach((a) => to.forEach((b) => { const w = way(a, b); if (w) ways.push({ a, b, ...w, mid: through(w) }); }));
  if (!ways.length) return "";
  /* the nearest link leads; everyone on either page who stands in the same place is named with it */
  const best = ways.reduce((m, w) => (w.cost < m.cost ? w : m)), same = (w) => w.mid === best.mid && w.wed === best.wed;
  const who = from.filter((a) => ways.some((w) => w.a === a && w.b === best.b && same(w) && w.cost === best.cost));
  const kinds = {}; let step = "";
  to.forEach((b) => { const w = ways.find((q) => q.a === best.a && q.b === b && same(q) && (q.to || !best.to)); if (w && w.to) { const k = [w.to.a, w.to.b, !!w.to.half].join(); (kinds[k] = kinds[k] || { t: w.to, s: [] }).s.push(G[b].sex); } });
  const words = Object.values(kinds).map(({ t, s }) => term(t, s.length < 2 ? s[0] : s.includes("") ? "?" : s.every((v) => v === "m") ? "mm" : s.every((v) => v === "f") ? "ff" : "mf"));
  /* a stepmother printed with the father */
  Object.entries(STEP).forEach(([kid, s]) => { const t = to.includes(s) && best.to && !best.to.b && tie(best.wed || best.a, kid); if (t && !t.b) step = (t.a ? "step-" : "step") + term({ a: t.a + 1, b: 0 }, G[s].sex); });
  if (step) words.push(step);
  /* the husband or wife named in the title, who has no record of their own */
  if (y.people.length === 1 && !TWO[y.people[0].id] && / and /.test(plain(y.e.title)) && !isGroup(y)) words.push(pick(G[best.b].sex, "his wife", "her husband", "spouse"));
  /* or who has one, but stands in another place: a son's wife on the page she shares with him */
  else if (!step && best.to && to.length === 2 && G[best.b].spouse === to.find((b) => b !== best.b) && Object.values(kinds).flatMap((k) => k.s).length === 1) words.push(pick(G[best.b].sex, "his wife", "her husband", "spouse"));
  const name = isGroup(x) && who.length === from.length && from.length > 1 ? own(plain(x.e.title).replace(/^The /, "the "), true) : own(PAIR[who.join()] || list(who.map((a) => called(x, a))));
  if (!best.wed) return `${name} ${list(words)}`;
  if (!best.to) return `${name} ${best.mid}`;
  return best.from ? `the ${list(words)} of ${name} ${best.mid}` : `${name} ${own(best.mid)} ${list(words)}`;
}
return (x, y) => "Learn more about " + (describe(x, y) || plain(y.e.title).replace(/^The /, "the "));
})();
