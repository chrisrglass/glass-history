/* Two chapters the printed book gives to three brothers together are three pages each on the website:
   the Hamner brothers (born 1906 to 1913) and, two generations back, the Smith brothers (born 1858 to 1875).
   Hand-made. Loaded after js/places.js and before js/data.js, so a rebuild keeps it. The wording is the
   book's own, moved or repeated; `edits` lists every changed sentence and `adds` every repeated one.
   If a rebuild changes a sentence listed here, the console says which. */
"use strict";
(() => {
const B = window.BOOK;
const ref = (words, n) => `<span class="nb">${words}<sup class="ref" data-refs="${n}">${n}</sup></span>`;
const SPLITS = [
{ old: "lyle-robert-and-david-hamner", parents: "edwin-hamner-and-sue-smith", parentIds: "12 AND 13", relation: "Son of 12 and 13", dropHeadings: true,
  lives: {
    L: { id: "john-lyle-hamner", name: "John Lyle Hamner", short: "Lyle Hamner", born: 1906, died: 1995, subtitle: "Radio man and advocate for older Texans", page: 468, lead: 32, starts: "Lyle" },
    R: { id: "robert-smith-hamner", name: "Robert Smith Hamner", title: "Robert Smith Hamner and Emma Ruth Randerson", short: "Robert Hamner", born: 1910, died: 1993, subtitle: "Highway auditor and church elder", page: 470, lead: 23, starts: "Robert" },
    D: { id: "david-p-hamner", name: "David P. Hamner", title: "David P. Hamner and Mildred Ebner", short: "David Hamner", born: 1913, died: 2004, subtitle: "Store manager and Sunday school superintendent", page: 472, lead: 1, starts: "David" } },
  pictures: { L: [6,8,12,13,29,32,33,34,38,39,41,42,43,44,45,46,51,53,57,58], R: [11,21,23,25,31,36,40,52], D: [1,3,4,5,7,9,14,15,16,17,18,19,20,26,28,30,35,37,47,48,49,50,54,56], RD: [10,22,24,27], LRD: [2,55,59] },
  edits: [
    ["the only one of the six with", "the only one of the six children with"],
    ["he and Paul ran a grocery", "he and his brother Paul ran a grocery"],
    ["he and Robert offered", "he and his brother Robert offered"],
    ["He had measles with Paul in", "He had measles with his brother Paul in"],
  ],
  adds: [   /* [life, goes before these words ("" for the end of the paragraph), paragraph that has these words, sentence, picture] */
    ["R", "Once when a long, sleek car", "Robert was born at Kaufman", "Caught by a storm overnight on a trip with a professor, he and his brother David offered their fifteen cents apiece toward the expense. "],
    ["R", "", "Robert was born at Kaufman", ` He was at a neighborhood children's club in ${ref("1920.", 2)}`, 2],
    ["D", "On 1 February 1922", "David was born in Huntsville", `He was at a neighborhood children's club in ${ref("1920.", 2)} `, 2],
  ],
  names: {
    "L": ["Blakesley, Mary Frances (Hamner)", "Hamner, John Lyle (born 1903)", "Hamner, Lyla Frances (Nettles)", "Nettles, Barry Duncan", "Pyle, Ernie"],
    "R": ["Hamner, Edna Lenora", "Hamner, Jack D.", "Hamner, Jean", "Hehl, W. A.", "Randerson, Emma Ruth (Hamner)", "Wilson, Mildred (Hamner)"],
    "D": ["Ebner, Mildred Alice (Hamner)", "Hamner, Earlene", "Nolen, Harry", "Shipe, Monroe", "Smith, Asa Urbin", "Stevenson, Governor"],
    "RD": ["Hamner, David P.", "Hamner, Paul James", "Hamner, Robert Smith"],
    "LR": ["Smith, Harriet Frances", "Smith, Robert Franklin"],
    "LRD": ["Hamner, Edwin Daniel", "Smith, Rosa Susan (Hamner)"],
  } },
{ old: "robert-lyle-and-urbin-smith", parents: "john-lyle-smith-and-sarah-murray", parentIds: "26 AND 27", relation: "Son of 26 and 27",
  lives: {
    R: { id: "robert-franklin-smith", name: "Robert Franklin Smith", short: "Robert Smith", born: 1858, died: 1931, subtitle: "Professor of mathematics at Texas A&amp;M", page: 572, lead: 1, starts: "A boy in Huntsville" },
    L: { id: "george-lyle-smith", name: "George Lyle Smith", short: "Lyle Smith", born: 1863, died: 1956, subtitle: "A minister in Texas, Arkansas and Oklahoma", page: 582, lead: 53, starts: "\"Dat's what\"" },
    U: { id: "asa-urbin-smith", name: "Asa Urbin Smith", short: "Urbin Smith", born: 1875, died: 1947, subtitle: "Engineer and manufacturers’ representative", page: 590, lead: 59, starts: "A boy at the mill" } },
  pictures: { R: [1,2,3,7,9,17,18,19,20,22,25,26,27,29,31,32,35,36,39,41,43,44,45,46,51,68,69,71,74,75,76,77,78,80,82,83], L: [4,5,6,16,28,30,33,34,38,40,52,53,54,55,61,64,65,66,70], U: [8,10,11,12,14,15,21,23,24,42,47,48,49,50,56,57,58,59,60,62,63,67,73,79,84], RU: [13], RL: [37,72], RLU: [81] },
  edits: [
    ["Lyle, Urbin and all four sisters came.", "His brothers Lyle and Urbin and all four sisters came."],
    ["In 1944, at Harriet's request,", "In 1944, at his sister Harriet's request,"],
    ["where his mother and Robert came", "where his mother and his brother Robert came"],
    ["at Urbin's house in Dallas", "at his brother Urbin's house in Dallas"],
    ["and Robert advised Mamie", "and his brother Robert advised Mamie"],
    ["had the sisters and Lyle to Dallas", "had the sisters and his brother Lyle to Dallas"],
  ],
  adds: [],
  names: {
    "R": ["Annie (cook, called Dumpy Daddles)", "Blumburg, A. A.", "Boynton, E. C. (Reverend)", "Bulwer", "Carson, James W.", "Cofer, David B.", "Cole, Colonel", "Estill, Annie (Miss)", "Estill, H. F. (President)", "Fletcher, R. K.", "Francis, Mark", "Harrington, H. H. (President)", "Hyde, A. A. (Reverend)", "Jones, D. C.", "Kyle, Dean", "Mally, Professor", "Martin, A. D.", "McInnis, Louis L. (Professor)", "Mitchell, John (Professor)", "Murray, James (of Caswell County, millwright)", "Parlin, Dean", "Porter, W. L. (Dr.)", "Puryear, Dean", "Ray, Oliver", "Ross, Sul (Governor)", "Silvey, O. W.", "Smith, Anna Frances", "Smith, Mary Elizabeth (born 1914) (Ray)", "Stewart, R. T.", "Thackeray", "Walton, T. O. (President)", "Whitlock, Roger", "Wiley, Kate"],
    "L": ["Baldwin, Cora", "Ball, Kate (Miss)", "Boone, Daniel", "Campbell, Alexander", "Carr, Mattie", "Cole, Jim", "Cole, Mrs. John (Emma Cooper's old roommate)", "Cooper, Emma (Smith)", "Crump, Judge", "Davis, Mr. (teacher)", "Dean, Professor", "Elliott, Elizabeth (Miss)", "Estill, C. P.", "Gibens, Nena Ruth (Smith)", "Hamilton, Harry", "Ivy, Red", "Ketchen, Verna", "Murray, Emma", "Murray, John (cousin, roomed with George Lyle Smith)", "Murray, Margaret Elizabeth, called Aunt Lizzie (Mock)", "Murray, Robert Guinn, called Bob", "Owen, Robert", "Parks, Mrs. Elias", "Pope", "Porter, Marian (Miss)", "Potter, Judge", "Smith, Cleone", "Smith, Emma Loretto (born 1944)", "Smith, George Lyle", "Smith, Lucile (Cole)", "Smith, Lyla", "Smith, Paul Cooper", "Smith, Paula Ann", "Smither, Sue", "Spillers, Mr.", "Thornberry, Brother (preacher)", "Viray, Teofista Filepe (Smith)", "Whaley, Johnson", "Woodall, Judge"],
    "U": ["Beal, Mr. (young)", "Howard, Mrs.", "Johnson, Gerald Urbin", "Johnson, J. Wesley", "Johnson, Joe", "Johnson, Mary Carolyn", "Katie (Mamie Poage's sister)", "Plummer, Brad", "Poage, Mamie (Smith)", "Poage, Mrs.", "Smith, Asa Urbin", "Smith, John Lyle (born 1911)", "Smith, Sarah Elizabeth (born 1907) (Johnson)", "Smith, Rosa Susan (Hamner)", "Wynne, Mr."],
    "RL": ["Crawford, Anna Vasser (Smith)", "Houston, Sam (General)", "Lamkin, Marcus Aurelius, called Uncle Rele"],
    "LU": ["Smith, Mary Eleanor (1861 to 1954)"],
    "RU": ["Smith, Robert Thomson, called Uncle Rob"],
    "RLU": ["Murray, Sarah Katherine (Smith)", "Smith, Emma Devine", "Smith, Harriet Frances", "Smith, John Lyle", "Smith, Robert Franklin"],
  } }
];

const MOVED = {};
SPLITS.forEach((s) => {
  const ch = B.chapters.find((c) => c.id === s.old); if (!ch) return console.warn("split: no chapter " + s.old);
  const keys = Object.keys(s.lives), id = (k) => s.lives[k].id, ids = (w) => [...w].map(id);

  /* the text: each heading that opens a life gives the paragraphs after it to that brother */
  let at = keys[0];
  const owner = ch.blocks.map((b) => {
    if (b.type === "heading") { const k = keys.find((q) => s.lives[q].starts === b.html); if (k) at = k; }
    return at;
  });
  ch.blocks.forEach((b, i) => {
    /* a quotation at the end of the chapter goes with the life whose words it is */
    if (b.type === "quote") { const words = b.html.replace(/[“”"]/g, ""); const j = ch.blocks.findIndex((q) => q.type === "p" && q.html.replace(/<[^>]+>|[“”"]/g, "").includes(words)); if (j >= 0) owner[i] = owner[j]; }
    b.entry = id(owner[i]);
    if (b.type === "heading" && s.dropHeadings) b.type = "entry";      /* the name is already at the top of the page */
  });
  const para = (words) => ch.blocks.find((b) => b.type === "p" && b.html.includes(words));
  s.edits.forEach(([from, to]) => { const b = para(from); b ? (b.html = b.html.replace(from, to)) : console.warn("split: sentence not found: " + from); });
  s.adds.forEach(([, before, has, text, pic]) => {
    const b = para(has); if (!b || !b.html.includes(before)) return console.warn("split: place not found: " + has);
    b.html = before ? b.html.replace(before, () => text + before) : b.html + text;
    if (pic) b.refs = [...new Set([...(b.refs || []), pic])];
  });

  /* pictures and the archive list: who each one shows */
  const who = {}; Object.entries(s.pictures).forEach(([w, l]) => l.forEach((n) => (who[n] = ids(w))));
  ch.figures.forEach((f) => { f.who = who[f.no] || keys.map(id); f.entry = f.who[0]; });
  ch.blocks.filter((b) => b.type === "archive").forEach((b) => b.items.forEach((it) => (it.who = who[it.no] || keys.map(id))));

  /* one entry and one person each */
  const old = B.persons[s.old];
  ch.shared = true;
  ch.entries = keys.map((k) => { const l = s.lives[k]; return { id: l.id, nos: [], contentsNo: "", contentsName: l.title || l.name, title: l.title || l.name, kicker: `SON OF NOS. ${s.parentIds} · ${l.born}–${l.died}`, dates: `${l.born}–${l.died}`, subtitle: l.subtitle, page: l.page, lead: l.lead }; });
  keys.forEach((k) => { const l = s.lives[k]; B.persons[l.id] = { ...old, id: l.id, name: l.name, shortName: l.short, dates: `${l.born}-${l.died}`, entry: l.id, relation: s.relation, children: [], siblings: [...old.siblings, ...keys.filter((q) => q !== k).map(id)] }; });
  delete B.persons[s.old];
  Object.values(B.persons).forEach((p) => ["siblings", "children"].forEach((f) => { if (p[f] && p[f].includes(s.old)) p[f] = p[f].flatMap((v) => (v === s.old ? keys.map(id) : [v])); }));

  /* the places each was tied to, and the Index of Names */
  (window.PLACES || []).forEach((p) => (p.chapters = p.chapters.flatMap(([t, pg]) => (pg === ch.page ? keys.map((k) => [s.lives[k].title || s.lives[k].name, s.lives[k].page]) : [[t, pg]]))));
  const named = {}; Object.entries(s.names).forEach(([w, l]) => l.forEach((n) => (named[n] = ids(w))));
  (window.NAMES || []).forEach((n) => (n[1] = n[1].flatMap((v) => (v === s.old ? named[n[0]] || keys.map(id) : [v]))));

  /* an old link goes to the parents' page, where all three are; one to a picture or a paragraph, to its brother */
  MOVED[s.old] = (q) => {
    const pic = (q.match(/[?&]pic=[^&:]*(?::|%3A)(\d+)/i) || [])[1], par = (q.match(/[?&]at=(\d+)/) || [])[1];
    return (pic && who[pic] && who[pic][0]) || (par && ch.blocks[par] && ch.blocks[par].entry) || s.parents;
  };
});

/* the three children's pages name their husband or wife in the title, as Taylor's does */
[["christopher-ray-glass", "Alison Marie Jordahl"], ["elizabeth-kay-glass-primm", "Todd Powell Primm"], ["kimberly-renee-glass-pittman", "Travis Austin Pittman"]].forEach(([id, spouse]) => {
  const c = B.chapters.find((x) => x.id === id);
  if (!c) return console.warn("split: no chapter " + id);
  c.entries.filter((e) => e.id === id).forEach((e) => {
    const old = e.title, name = old + " and " + spouse;
    e.title = e.contentsName = name;
    (window.PLACES || []).forEach((p) => (p.chapters = p.chapters.map(([t, pg]) => (t === old ? [name, pg] : [t, pg]))));
    if (window.OFFMAP) window.OFFMAP = window.OFFMAP.map(([t, pg]) => (t === old ? [name, pg] : [t, pg]));
  });
});

/* Taylor Glass’s page names his wife in its title and his brothers and sisters in its text; Horace and Jewel get
   pages of their own, made from what the site already says of them. */
(() => {
const tid = "robert-taylor-glass", was = "Robert Taylor Glass", now = "Robert Taylor Glass and Laura Louise Hodge";
const tc = B.chapters.find((c) => c.id === tid);
if (tc) {
  tc.entries.forEach((e) => { e.title = now; e.contentsName = now; });
  const i = tc.blocks.findIndex((b) => b.type === "p" && b.html.includes("Taylor Glass was born at Manor"));
  if (i < 0) console.warn("split: no opening paragraph for Taylor");
  else tc.blocks.splice(i + 1, 0, { ...tc.blocks[i], refs: [], html: "His brothers and sisters were Jewel (1912–1995), Tony (1914–2009), Horace (1916–1978) and Willie Ruby, who lived sixteen days. From his father’s second marriage, to Inez McGee, came a half-brother, Marion Hector (1926–2018), and a half-sister, Marjorie (1931–2008)." });
  (window.PLACES || []).forEach((p) => (p.chapters = p.chapters.map(([t, pg]) => (t === was ? [now, pg] : [t, pg]))));
  if (window.OFFMAP) window.OFFMAP = window.OFFMAP.map(([t, pg]) => (t === was ? [now, pg] : [t, pg]));
}

const cid = "robert-hector-glass-and-willie-anne-skaggs", ch = B.chapters.find((c) => c.id === cid);
if (!ch) return console.warn("split: no chapter " + cid);
const tony = B.chapters.find((c) => c.id === "tony-glass-and-louise-hunter");
const page = ch.entries[0].page;
/* a picture from Tony’s chapter, copied under a number this chapter has free */
const borrow = (img, id) => {
  const f = tony?.figures.find((q) => q.groups.some((g) => g.images.includes(img))); if (!f) return console.warn("split: no picture " + img);
  const no = 1 + Math.max(0, ...ch.figures.map((q) => q.no), ...ch.blocks.filter((b) => b.type === "archive").flatMap((b) => b.items.map((i) => i.no)));
  ch.figures.push({ ...f, no, entry: id, who: [id] });
  return no;
};
const cite = (...n) => (n = n.filter(Boolean)).length ? `<sup class="ref" data-refs="${n.join(",")}">${n.join(",")}</sup>` : "";
const para = (id, html, ...refs) => ({ type: "p", html: html + cite(...refs), page, entry: id, refs: refs.filter(Boolean) });
const add = ({ id, title, name, short, dates, sex, subtitle, lead, pics, text }) => {
  ch.entries.push({ id, nos: [], contentsNo: "", contentsName: title, title, kicker: `${sex} OF NO. 4 · ${dates}`, dates, subtitle, page, lead, pics, text });
  B.persons[id] = { ...B.persons["4"], id, no: null, name, shortName: short, dates, entry: id, chapter: cid, spouse: null, children: [], siblings: ["4", tid], relation: (sex === "BROTHER" ? "Brother" : "Sister") + " of 4" };
  ["4", tid].forEach((k) => (B.persons[k].siblings = [...B.persons[k].siblings, id]));
  ["8", "9"].forEach((k) => B.persons[k] && (B.persons[k].children = [...B.persons[k].children, id]));
};

const h = "horace-monroe-glass", school = borrow("tony-glass-and-louise-hunter-09", h);
add({ id: h, title: "Horace Monroe Glass and Gwendolyn Doering", name: "Horace Monroe Glass", short: "Horace Glass", dates: "1916–1978", sex: "BROTHER", subtitle: "Soldier, Polar salesman and realtor; mother of four", lead: 14, pics: [14, 15, school], text: [
  para(h, "Horace Monroe Glass was born on 5 October 1916, a son of Robert Hector Glass and Willie Anne Skaggs. He was two when his mother died in January 1919."),
  para(h, "His brother Tony remembered riding a mule and a horse with Horace to visit their grandmother, Margaret Alice Carley Glass: “Wonder who had to ride the mule?”"),
  para(h, "In April 1930 the census found him at home on the family’s rented farm in Travis County. In January 1936 the Manor school page reported that he had the top grade in commercial arithmetic, 93.", school),
  para(h, "He served in the Army in China, Burma and India from January 1942 to 1945. Polar Ice Cream, his brother Taylor’s company, listed him in 1943 among its employees in military service.", 14, 15),
  para(h, "After the war he was a salesman for Polar and then a realtor. He married Gwendolyn Doering (1924–2013) on 14 November 1946. They had four children: Gary Monroe, David, Helen Carley and Mary Love. David died in 1972, a passenger in a car on Riverside Drive in Austin."),
  para(h, "Horace died on 27 July 1978 and was buried in Austin Memorial Park.")
] });

const j = "jewel-agnes-glass";
tony?.blocks.forEach((b) => { if (b.html?.includes("called Judy")) b.html = b.html.replace("25 May 1995", "23 May 1995"); });
add({ id: j, title: "Jewel Agnes Glass", name: "Jewel Agnes Glass", short: "Judy Glass", dates: "1912–1995", sex: "SISTER", subtitle: "Night school teacher and realtor", lead: 13, pics: [13, 16], text: [
  para(j, "Jewel Agnes Glass, called Judy, was born on 15 July 1912, a daughter of Robert Hector Glass and Willie Anne Skaggs. She was six when her mother died in January 1919."),
  para(j, "In April 1930 the census found her at home on the family’s rented farm in Travis County."),
  para(j, "She finished high school in Austin, taught night school for a time and became a licensed realtor. The family’s note says she “did well and prospered” and held honorary posts in the real estate association.", 13),
  para(j, "She had been teaching in the Austin public schools for three years when she married Forrest Cherico on 15 August 1946, at her brother Taylor’s home on East 35th Street, <i>The Austin American</i> reported. She later worked as a realtor in the Austin area for more than 35 years."),
  para(j, "Judy died on 23 May 1995 and is buried at Manor.")
] });

(window.NAMES || []).forEach((n) => {
  const also = { "Doering, Gwendolyn (Glass)": [h], "Glass, Marion Hector": [tid], "Glass, Willie Ruby": [tid], "Glass, Jewel Agnes, called Judy": [tid] }[n[0]];
  if (also) n[1] = [...new Set([...n[1], ...also])];
});
})();

/* Mary Dittmar Feimster, sister of Alma (no. 7), gets a page of her own. The chapter about her parents stays as it is;
   her page repeats what it says of her. `entry.text` and `entry.pics` are read by js/data.js. */
(() => {
const cid = "john-anton-dittmar-and-mathilde-beck", id = "mary-dittmar-feimster", name = "Mary Dittmar Feimster", couple = "Russell and Mary (Dittmar) Feimster";
const ch = B.chapters.find((c) => c.id === cid); if (!ch) return console.warn("split: no chapter " + cid);
/* a paragraph of the chapter, from the words `from` to the words `upto` (or its end), with `edits` made */
const take = (from, upto, edits = []) => {
  const b = ch.blocks.find((q) => q.type === "p" && q.html.includes(from)); if (!b) return console.warn("split: sentence not found: " + from);
  let html = b.html.slice(b.html.indexOf(from)); if (upto) html = html.slice(0, html.indexOf(upto));
  edits.forEach(([a, z]) => (html.includes(a) ? (html = html.replace(a, z)) : console.warn("split: words not found: " + a)));
  html = html.trim();
  return { type: "p", html, page: b.page, entry: id, refs: [...html.matchAll(/data-refs="([\d,]+)"/g)].flatMap((m) => m[1].split(",").map(Number)) };
};
const first = take("They had four children", " John Albert,", [["They had four children", "John Anton Dittmar and Mathilde Beck, called Tillie, had four children"]]);
const land = take("In 1942 and 1946 the four");
if (first && land) { first.html += " " + land.html; first.refs = land.refs; }
const text = [first,
  take("Mary, born on 5 June", "", [["They had a daughter.", "They had a daughter, Mary Margaret."]]),
  take("John Anton died of a stroke", " The newspaper notice", [["John Anton died", "Her father, John Anton Dittmar, died"]]),
  take("On 27 July 1941", "", [["carried her announcement that her youngest daughter had married", "carried Tillie’s announcement that her youngest daughter, Alma, had married"]]),
  take("When the census taker called", "", [["called in April 1950", "called at 2506 East Second Street in April 1950"]])
].filter(Boolean);
text.push({ type: "p", html: "Russell and Mary’s daughter, Mary Margaret, married Wayne Loep in July 1961. Her cousin Dorothy Hamner was maid of honor, in pink silk organza.", page: 688, entry: id, refs: [] });
ch.entries.push({ id, nos: [], contentsNo: "", contentsName: couple, title: couple, kicker: "MARY, DAUGHTER OF NOS. 14 AND 15 · 1913–1958 and 1912–2002", dates: "1913–1958 and 1912–2002", subtitle: "Worked for federal and Texas agencies", page: 688, lead: 26, pics: [9, 19, 25, 26, 33, 34, 36, 37, 38, 39, 40], text });
/* the 1961 wedding clipping moves here from Coleman and Dorothy’s page, under a number this chapter has free */
const from = B.chapters.find((c) => c.id === "coleman-glass-and-dorothy-hamner");
const wed = from?.figures.find((f) => f.groups.some((g) => g.images.includes("coleman-glass-and-dorothy-hamner-08")));
if (wed) {
  const no = 1 + Math.max(0, ...ch.figures.map((f) => f.no), ...ch.blocks.filter((b) => b.type === "archive").flatMap((b) => b.items.map((i) => i.no)));
  from.figures = from.figures.filter((f) => f !== wed);
  from.blocks = from.blocks.filter((b) => !(b.type === "figure" && b.no === wed.no));
  from.blocks.forEach((b) => {
    if (b.html) b.html = b.html.replace(`<sup class="ref" data-refs="${wed.no}">${wed.no}</sup>`, "");
    if (b.refs) b.refs = b.refs.filter((n) => n !== wed.no);
  });
  ch.figures.push({ ...wed, no, entry: id, who: [id] });
  ch.entries[ch.entries.length - 1].pics.push(no);
  const p = text[text.length - 1];
  p.html += `<sup class="ref" data-refs="${no}">${no}</sup>`; p.refs = [no];
}
B.persons[id] = { ...B.persons["7"], id, no: null, name: "Mary Dittmar", shortName: "Mary Dittmar", dates: "1912-2002", entry: id, chapter: cid, spouse: null, children: [], siblings: ["7"], relation: "Daughter of 14 and 15" };
B.persons["7"].siblings = [...B.persons["7"].siblings, id];
["14", "15"].forEach((p) => (B.persons[p].children = [id, ...B.persons[p].children]));
(window.PLACES || []).forEach((p) => { if (["austin"].includes(p.id)) p.chapters.push([couple, 688]); });
(window.NAMES || []).forEach((n) => { if (["Feimster, Mary Margaret (Loep)", "Loep, Wayne"].includes(n[0]) && !n[1].includes(id)) n[1].push(id); });
const named = ["Dittmar, Mary (Feimster)", "Feimster, Russell Evans", "Dittmar, Alma (Hamner)", "Dittmar, Edna Mae (Kruemcke)", "Dittmar, John Albert", "Dittmar, John Anton", "Beck, Mathilde (Dittmar)", "Hamner, Paul James"];
(window.NAMES || []).forEach((n) => { if (named.includes(n[0]) && n[1].includes(cid)) n[1] = n[1].flatMap((v) => (v === cid ? [v, id] : [v])); });
})();

/* runs before js/app.js reads the address */
const forward = () => {
  const m = location.hash.match(/^#\/person\/([^?]+)(\?.*)?$/); if (!m || !MOVED[m[1]]) return;
  history.replaceState(history.state, "", "#/person/" + MOVED[m[1]](m[2] || "") + (m[2] || ""));
};
forward(); addEventListener("hashchange", forward);
})();

/* The names each of these people is filed under in the two indexes. Search shows their own page once, and the
   Index of Names leads with it. */
(() => {
const ALSO = {
  "mary-dittmar-feimster": ["Dittmar, Mary (Feimster)", "Feimster, Mary (born Dittmar)", "Feimster, Russell Evans"],
  "john-lyle-hamner": ["Hamner, John Lyle (born 1903)", "Hamner, John Lyle"],
  "robert-smith-hamner": ["Hamner, Robert Smith"],
  "david-p-hamner": ["Hamner, David P."],
  "robert-franklin-smith": ["Smith, Robert Franklin"],
  "george-lyle-smith": ["Smith, George Lyle"],
  "asa-urbin-smith": ["Smith, Asa Urbin"],
  "robert-taylor-glass": ["Glass, Robert Taylor (Mayor)"],
  "horace-monroe-glass": ["Glass, Horace Monroe"],
  "jewel-agnes-glass": ["Glass, Jewel Agnes, called Judy"]
};
window.BOOK.chapters.forEach((c) => c.entries.forEach((e) => { if (ALSO[e.id]) e.also = ALSO[e.id]; }));
Object.entries(ALSO).forEach(([id, names]) => (window.NAMES || []).forEach((n) => { if (names.includes(n[0])) n[1] = [id, ...n[1].filter((v) => v !== id)]; }));
})();
