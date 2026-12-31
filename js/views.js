/* The screens. Each returns HTML; app.js puts it on the page. Book text is set in Hoefler Text and Didot,
   anything written for this edition in Avenir Next. */
"use strict";

/* a picture that starts with its thumbnail and sharpens only if it is shown large enough to need it */
const img = (m, html, o = {}) =>
  `<img src="${m.thumb}" data-large="${m.large}" width="${m.w}" height="${m.h}" alt="${attr(html)}"${o.eager ? "" : ' loading="lazy"'} decoding="async"${o.style ? ` style="${o.style}"` : ""}>`;
const first = (p) => p.groups[0][0];
const link = (x) => `#/person/${x.id}`;
const picAttr = (p, page) => `data-pic="${p.key}${page ? "." + page : ""}"`;
const cap = (p) => `${p.no != null ? `<b class="n">${p.no}</b> ` : ""}${p.html}`;
const big = (html) => html.replace(/ and /, " <br class='and'>and ");

/* where a face sits in the frame when a picture is cropped for a card */
const FOCUS = { "henry-clay-skaggs-and-ellen-robertson": "50% 40%", "the-glasses-of-rose-hill-and-glen-burnie": "50% 45%", "robert-thomson-smith-and-harriet-wright": "0% 30%",
  "jay-hunter-and-sarah-mae-trent": "50% 50%", "john-wesley-hunter-and-anna-lee-shelton": "60% 50%", "joseph-beck-and-mathilde-neuman": "50% 50%", "kimberly-renee-glass-pittman": "50% 80%", "james-cannon-jimmy-gentry": "60% 50%",
  /* one face out of a yearbook page or a clipping (the pages js/split.js makes) */
  "john-lyle-hamner": "100% 0;transform:scale(2.2);transform-origin:100% 4%", "robert-smith-hamner": "50% 100%;transform:scale(2.1);transform-origin:46% 98%",
  "george-lyle-smith": "50% 50%;transform:scale(2.3);transform-origin:11% 9%", "asa-urbin-smith": "50% 0;transform:scale(5.5);transform-origin:46% 4%" };

/* the face of a profile: its opening picture, or its number as the printed book opens it */
function face(x, o = {}) {
  if (x.lead && (isPhoto(x.lead) || x.e.lead)) return `<span class="face">${img(first(x.lead), x.lead.html, { ...o, style: `object-position:${FOCUS[x.id] || "50% 22%"}` })}</span>`;
  return `<span class="face none" style="--c:${x.color}"><span>${plateNo(x)}</span></span>`;
}
const plateNo = (x) => {
  if (x.people.length) return x.people.slice(0, 2).map((p) => `<i>${(p.shortName || p.name).split(" ").map((w) => (w.match(/^\p{L}/u) || [""])[0]).join("")}</i>`).join("");
  return `<em>${x.e.dates || ""}</em>`;
};
const card = (x, o = {}) => `<a class="card ${o.cls || ""}" href="${link(x)}" data-entry="${x.id}">${face(x, o)}
  <span class="who"><span class="name">${x.e.title}</span>${x.e.dates ? `<span class="dates">${x.e.dates}</span>` : ""}${o.rel && !x.nos.length && x.e.kicker ? `<span class="rel">${relText(x)}</span>` : ""}</span></a>`;
const relText = (x) => x.role.replace(/'/g, "’");

const foot = () => `<footer class="foot"><a href="#/book/index">Index of Names</a></footer>`;

/* ---------- home ---------- */
function home() {
  const door = (href, word, key, pos, more = "") => { const p = PIC[key]; return `<a class="door" href="${href}"><span class="pic">${img(first(p), p.html, { eager: true, style: `object-position:${pos};${more}` })}</span><span class="word">${word}</span></a>`; };
  return { cls: "at-home", title: "", html: `
  <div class="front">
    <a class="watch" href="#/films"><span class="tri" aria-hidden="true"></span>Watch Films</a>
    <h1>The Glass Family</h1>
    ${searchBox()}
    <div class="doors" data-when-idle>
      ${door("#/people", "People", "paul-hamner-and-alma-dittmar:1", "50% 20%")}
      ${door("#/places", "Places", "part:dittmar", "38% 50%")}
      ${door("#/years", "Years", "tony-glass-and-louise-hunter:21", "72% 0", "scale:1.06;transform-origin:50% 0")}
      <a class="door you" href="${ME ? "#/you" : "#/me"}"><span class="pic"><span>How are you related?<small>${ME ? "See your family page" : "Type your name"} →</small></span></span><span class="word">You</span></a>
    </div>
  </div>` };
}

/* ---------- search ---------- */
const searchBox = (q = "") => `<div class="search"><label><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><input type="search" placeholder="Search a name, a place or a year" aria-label="Search" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(q)}"></label><div class="results" aria-live="polite"></div></div>`;
let IDX = null;
function index() {
  if (IDX) return IDX;
  const names = {};
  Object.values(B.persons).forEach((p) => { if (E[p.entry]) names[fold(p.name) + p.entry] = { t: p.name, x: E[p.entry], sub: "" }; });
  B.back.index.letters.forEach((l) => l.names.forEach((n) => { const x = entryAtPage(+(String(n.pages).match(/\d+/) || [0])[0]); if (x) names["i" + fold(plain(n.html))] = { t: plain(n.html), x, sub: "Page " + String(n.pages).match(/\d+/)[0], idx: true }; }));
  return (IDX = {
    names: Object.values(names).map((n) => ({ ...n, f: fold(n.t) })),
    entries: ALL.map((x) => ({ x, f: fold(plain(x.e.title) + " " + plain(x.e.subtitle || "") + " " + (x.e.also || []).join(" ")) })),
    pics: Object.values(PIC).map((p) => ({ p, f: fold(plain(p.html)) })),
    text: ALL.flatMap((x) => x.blocks.filter(({ b }) => b.type === "p").map(({ b, bi }) => { const t = plain(b.html.replace(/<sup.*?<\/sup>/g, "")); return { x, bi, t, f: fold(t) }; }))
  });
}
function results(q) {
  const f = fold(q.trim()); if (f.length < 2) return "";
  const I = index(), words = f.split(/\s+/), has = (s) => words.every((w) => s.includes(w));
  const out = [];
  const reels = filmHits(f); if (reels.length) out.push(sec("Films", reels, 6));
  /* a reader who types their own name is offered their family page; not offered for anyone who has died */
  const mayBeYou = (r) => { if (r.named) return !!r.spouse && r.gen <= 1;
    const [a, b] = String((PERSON(r.key) || {}).dates || "").split(/[-–]/).map((t) => +(String(t || "").match(/(1[6-9]|20)\d\d/) || [0])[0]);
    return !b && (a >= 1925 || r.gen <= 1); };
  const you = f.split(/\s+/).some((w) => w.length > 2) ? matches(q).filter((r) => mayBeYou(r) && (/\s/.test(f) || r.tokens[0].startsWith(f) || (SHORT[f] || []).includes(r.tokens[0]))).slice(0, 3) : [];
  if (you.length) out.push(`<section><h2>How are you related?</h2><div class="list">${you.map((r) => `<button type="button" class="line" data-who="${esc(r.key)}"><span class="name">${esc(r.name)}</span><span class="dates">This is me: see my family page →</span></button>`).join("")}</div></section>`);
  const ents = I.entries.filter((r) => has(r.f)).map((r) => r.x), seen = new Set(ents.map((x) => x.id));
  /* a name the printed index filed under another page is left out when that person's own page is listed */
  const own = new Set(ents.flatMap((x) => (x.e.also || []).map(fold)));
  const nm = I.names.filter((r) => has(r.f) && !seen.has(r.x.id) && !own.has(r.f)), nmu = [], ns = new Set();
  nm.sort((a, b) => !!a.idx - !!b.idx).forEach((n) => { const k = n.x.id + (n.idx ? n.f : ""); if (!ns.has(k)) { ns.add(k); nmu.push(n); } });
  if (ents.length || nmu.length) out.push(sec("People", ents.map((x) => card(x, { cls: "row" })).concat(nmu.map((n) => `<a class="card row" href="${n.idx ? "#/page/" + n.sub.slice(5) : link(n.x)}" data-entry="${n.x.id}">${face(n.x)}<span class="who"><span class="name">${esc(n.t)}</span><span class="dates">in ${n.x.e.title}</span></span></a>`)), 6));
  const pl = Object.values(PL).filter((p) => has(fold(p.printed + " " + p.search.join(" "))));
  if (pl.length) out.push(sec("Places", pl.map((p) => `<a class="line" href="#/place/${p.id}"><span class="name">${esc(p.name)}</span><span class="dates">${esc(p.sub || p.label)}</span></a>`), 6));
  const y = (f.match(/^\d{4}$/) || [])[0];
  if (y) { const r = ERAS.find((r) => inEra(y, r)); if (r) out.push(sec("Years", [`<a class="line" href="#/years/${r.id}"><span class="name">${r.name}</span><span class="dates">${r.line}</span></a>`], 1)); }
  const px = dedupe(I.pics.filter((r) => has(r.f)).map((r) => r.p));
  if (px.length) out.push(`<section><h2>Pictures and papers <small>${px.length}</small></h2><div class="list">${more(px.map((p) => `<button class="card row" ${picAttr(p)}>${p.groups.length ? `<span class="face">${img(first(p), p.html)}</span>` : `<span class="face none"><span><em>${p.no}</em></span></span>`}<span class="who"><span class="cap">${p.html}</span></span></button>`), 6)}</div></section>`);
  const tx = I.text.filter((r) => has(r.f));
  if (tx.length) out.push(`<section><h2>In the text <small>${tx.length}</small></h2><div class="list">${more(tx.map((r) => `<a class="line quote" href="${link(r.x)}?at=${r.bi}"><span class="cap">${snip(r, words)}</span><span class="dates">${r.x.e.title}</span></a>`), 6)}</div></section>`);
  return out.join("") || `<p class="guide">Nothing found for “${esc(q)}”.</p>`;
}
const sec = (t, a, n) => `<section><h2>${t}</h2><div class="list">${more(a, n)}</div></section>`;
const more = (a, n) => a.slice(0, n).join("") + (a.length > n ? `<details class="more"><summary>${a.length - n} more</summary>${a.slice(n, n + 200).join("")}</details>` : "");
function snip(r, words) {
  const at = r.f.length === r.t.length ? r.f.indexOf(words[0]) : 0, a = Math.max(0, r.t.lastIndexOf(" ", Math.max(0, at - 60)) + (at > 60 ? 1 : 0));
  const s = r.t.slice(a, a + 190), k = s.toLowerCase().indexOf(words[0]);
  return (a ? "… " : "") + (k < 0 ? esc(s) : esc(s.slice(0, k)) + "<mark>" + esc(s.slice(k, k + words[0].length)) + "</mark>" + esc(s.slice(k + words[0].length))) + (a + 190 < r.t.length ? " …" : "");
}
function search(q) { return { cls: "at-search", title: "Search", html: `<div class="wrap narrow">${searchBox(q)}</div>` }; }

/* ---------- people ---------- */
const tabs = (on) => `<nav class="tabs" aria-label="Family lines"><a href="#/people"${!on ? ' aria-current="page"' : ""}>Everyone</a>${LINES.map((l) => `<a href="#/people/${l}"${on === l ? ' aria-current="page"' : ""} style="--c:${PART[l].color}">${plain(PART[l].title).replace("The ", "").replace(" line", "")}</a>`).join("")}<a href="#/people/names"${on === "names" ? ' aria-current="page"' : ""}>A to Z</a></nav>`;
const LINEPIC = { glass: ["robert-david-glass-and-margaret-alice-carley:14", "50% 40%"], hunter: ["john-wesley-hunter-and-anna-lee-shelton:1", "50% 40%"], hamner: ["judge-edward-josiah-hamner:7", "50% 45%"], dittmar: ["joseph-beck-and-mathilde-neuman:5", "50% 40%"] };
function people() {
  const parents = entryOfPerson("2"), kids = ["1a", "1b", "1c"].map(entryOfPerson);
  return { title: "People", html: `<div class="wrap">
    <h1 class="page">People</h1>${tabs("")}
    <section class="nucleus">${card(parents, { cls: "wide", eager: true })}<div class="kids">${kids.map((x) => card(x, { eager: true })).join("")}</div></section>
    <section class="four"><h2 class="sec">The four lines before them</h2><div class="lines">${LINES.map((l) => { const [k, pos] = LINEPIC[l], p = PIC[k];
      return `<a class="linecard" href="#/people/${l}" style="--c:${PART[l].color}"><span class="pic">${img(first(p), p.html, { style: `object-position:${pos};${more}` })}</span><span class="word">${PART[l].title}</span><span class="sub">${PART[l].divider.subtitle}</span></a>`; }).join("")}</div></section>
  </div>${foot()}` };
}
function line(l) {
  const P = PART[l], d = P.divider, dv = PIC["part:" + l], list = lineEntries(l), gens = {}, cousins = [];
  list.forEach((x) => (x.gen == null ? cousins.push(x) : (gens[x.gen] = gens[x.gen] || []).push(x)));
  const row = (name, xs) => `<section class="gen"><h2>${name}</h2><div class="cards">${xs.sort((a, b) => !a.nos.length - !b.nos.length || a.i - b.i).map((x) => card(x, { rel: true })).join("")}</div></section>`;
  return { title: plain(P.title), html: `<div class="wrap linepage" style="--c:${P.color}">
    ${tabs(l)}
    <header class="linehead"><div><h1>${P.title}</h1><p>${d.subtitle}</p><p class="guide">Generations are counted from Elizabeth, Christopher and Kimberly.</p></div><figure><button ${picAttr(dv)}>${img(first(dv), dv.html, { eager: true })}</button><figcaption>${dv.html}</figcaption></figure></header>
    ${Object.keys(gens).sort((a, b) => a - b).map((g) => row(genName(+g) + (gens[g].every((x) => x.nos.length) ? "" : "’ generation"), gens[g])).join("")}
    ${cousins.length ? row("Cousins", cousins) : ""}
  </div>${foot()}` };
}
function names() {
  const by = {};
  Object.values(B.persons).filter((p) => E[p.entry]).forEach((p) => {
    const n = p.name.trim(); if (/^(Unknown|Unknown Name)$/.test(n)) return;
    const sur = p.no != null || /^1[abc]$/.test(p.id) ? n.split(" ").filter((w) => !/^(I|Unknown)$/.test(w)).pop() : /Glasses/.test(n) ? "Glass" : n.split(" ").pop();
    (by[sur] = by[sur] || []).push(p);
  });
  const count = {}; Object.values(by).flat().forEach((p) => (count[p.name] = (count[p.name] || 0) + 1));   /* the same name twice: use the title of the page */
  return { title: "A to Z", html: `<div class="wrap"><h1 class="page">People</h1>${tabs("names")}
    <div class="az">${Object.keys(by).sort((a, b) => a.localeCompare(b)).map((s) => `<section><h2>${esc(s)}</h2>${by[s].sort((a, b) => a.name.localeCompare(b.name)).map((p) => `<a href="${link(E[p.entry])}">${count[p.name] > 1 ? E[p.entry].e.title : esc(p.name)}</a>`).join("")}</section>`).join("")}</div></div>${foot()}` };
}

/* ---------- profile ---------- */
function profile(x) {
  const k = kin(x), L = x.open || x.lead, pics = x.pics, shown = pics.filter((p) => !p.archive), arch = pics.filter((p) => p.archive);
  const looseF = x.loose.filter((p) => !p.archive), looseA = x.loose.filter((p) => p.archive);
  const nImg = shown.length + looseF.length, nArch = arch.length + looseA.length;
  const role = x.role && x.role !== x.e.dates ? x.role : "", rest = (x.e.kicker || "").split(" · ").slice(1).join(" · ");
  const ar = L ? first(L).w / first(L).h : 0;
  const lineHref = x.part === "family" ? "#/people" : "#/people/" + x.part;
  const op = L ? `<figure class="lead"><button ${picAttr(L)} aria-label="Open picture ${L.no}">${img(first(L), L.html, { eager: true, style: `--w:${first(L).w}px;--ar:${ar.toFixed(4)}` })}</button><figcaption>${cap(L)}</figcaption></figure>`
    : x.places.length ? `<div class="lead mapped-lead">${lifeMap(x)}</div>`
    : `<div class="lead number" aria-hidden="true"><span>${plateNo(x)}</span>${x.ch.plate && x.ch.plate.more ? `<small>${x.ch.plate.more}</small>` : ""}</div>`;
  const kinRow = (name, xs, extra = "") => xs.length || extra ? `<div class="kinrow"><h2>${name}</h2><div class="kinlist">${xs.map((y) => card(y, { cls: "mid" })).join("")}${extra}</div></div>` : "";
  const parentRows = k.parents.map((r) => {
    const self = r.ids.filter((id) => entryOfPerson(id) === x).map((id) => B.persons[id]);
    const es = r.es.filter((y) => y !== x), who = x.people.length > 1 ? ` of ${esc((r.of.name))}` : "";
    return kinRow(`Parents${who}`, es, self.length ? `<p class="here">${self.map((p) => esc(p.name)).join(" and ")}, on this page</p>` : "");
  }).join("");
  const kidsPanel = x.blocks.filter(({ b }) => b.type === "panel" && /CHILDREN/.test(b.heading));
  const kinHtml = parentRows + k.siblings.map((r) => kinRow(`Brothers and sisters${x.people.length > 1 ? " of " + esc(r.of.name) : ""}`, r.es)).join("") + kinRow(kidsPanel.length ? kidsPanel[0].b.heading.charAt(0) + kidsPanel[0].b.heading.slice(1).toLowerCase() : "Children", k.children, kidsPanel.length ? `<div class="panel">${panelBody(kidsPanel[0].b)}</div>` : "");
  const inShared = x.ch.shared ? x.ch.entries.map((e) => e.title) : [];
  const nav = [];
  if (kinHtml) nav.push(`<a href="#family">Family</a>`); nav.push(`<a href="#story">Life</a>`);
  const reels = reelsOf(x.id);
  if (reels.length) nav.push(`<a href="#films">Films <small>${reels.length}</small></a>`);
  if (FILMS[x.id]) nav.push(`<a href="#footage">Footage <small>${FILMS[x.id].length}</small></a>`);
  if (nImg + nArch) nav.push(`<a href="#album">${nImg ? "Pictures" : "Archive"} <small>${nImg + nArch}</small></a>`);
  return { title: plain(x.e.title), cls: "at-profile", html: `<article class="profile" data-entry="${x.id}" style="--c:${x.color}">
    <header class="opening ${L ? (ar > 1.15 ? "wide" : "tall") : "plate"}${L && !isPhoto(L) ? " paper" : ""}">
      ${op}
      <div class="id">
        <p class="role"><a href="${lineHref}">${x.part === "family" ? "The family" : PART[x.part].title}</a></p>
        <h1 tabindex="-1">${big(x.e.title)}</h1>
        ${rest ? `<p class="when">${rest}</p>` : ""}
        ${role ? `<p class="no">${role}</p>` : ""}
        ${x.e.subtitle ? `<p class="sub">${x.e.subtitle}</p>` : ""}
        ${filmCall(reels)}
        ${kinLine(x)}
        <nav class="within" aria-label="On this page">${nav.join("")}</nav>
      </div>
    </header>
    ${filmBand(reels)}
    ${kinHtml ? `<section class="kin" id="family">${kinHtml}</section>` : `<span id="family"></span>`}
    ${x.places.length || x.eras.length ? `<section class="ties">${x.places.length ? `<div><h2>Places</h2><p>${x.places.map((p) => `<a href="#/place/${p.id}">${esc(p.name)}</a>`).join("")}</p></div>` : ""}${x.eras.length ? `<div><h2>Years</h2><p>${x.eras.map((r) => `<a href="#/years/${r.id}">${r.name}</a>`).join("")}</p></div>` : ""}</section>` : ""}
    ${story(x, kidsPanel)}
    ${films(x)}
    ${inPrint(x)}
    ${nImg + nArch ? album(x, shown, arch, looseF, looseA) : ""}
    ${next(x)}
  </article>` };
}
/* a life with no picture at all opens on the map, with its places marked */
function lifeMap(x) {
  const M = maps(), tx = x.places.some((p) => p.inset), ids = x.places.filter((p) => !!p.inset === tx).map((p) => p.id);
  return `<div class="lifemap" data-on="${ids.join(" ")}">${tx ? M.texas : M.usa}</div><p>${x.places.map((p) => `<a href="#/place/${p.id}">${esc(p.name)}</a>`).join(" · ")}</p>`;
}
const panelBody = (b) => b.rows ? `<dl>${b.rows.map((r) => `<div><dt>${r[0]}</dt>${r.slice(1).map((c) => `<dd>${c}</dd>`).join("")}</div>`).join("")}</dl>` : b.html;

/* films played in the publisher's own player; nothing is copied here, and nothing loads until it is asked for */
const FILMS = { "robert-taylor-glass": [
  { name: "Water for New York, 1949", note: "A tank truck of Highland Lakes water leaves Austin, with a letter signed by Mayor Taylor Glass. Universal newsreel, 1 minute.",
    src: "https://www.youtube-nocookie.com/embed/B-4rkEyTrm8?autoplay=1&rel=0", page: "https://www.youtube.com/watch?v=B-4rkEyTrm8", by: "CriticalPast on YouTube" },
  { name: "Inside the Polar ice cream plant, 1955", note: "From <i>Our Town Austin</i>, filmed by Gordon Wilkison. The Polar part begins at 48:54 and runs under three minutes.",
    src: "https://texasarchive.org/api/glifos/glifosrichmedia/build?id=2011_00384_480x360&embed", page: "https://texasarchive.org/2011_00384", by: "Texas Archive of the Moving Image" }
], "james-cannon-jimmy-gentry": [
  { name: "An American Adventure", note: "<i>An American Adventure: The Living Legacy of Jimmy Gentry</i>, a short film from 2008 about his boyhood in Franklin, his war and his years as a coach. Under 3 minutes.",
    src: "https://www.youtube-nocookie.com/embed/fbBygLCsm1g?autoplay=1&rel=0", page: "https://www.youtube.com/watch?v=fbBygLCsm1g", by: "FranklinSprings on YouTube" },
  { audio: true, name: "WWII oral history", note: "Jimmy Gentry tells of his war in an interview of 22 July 2000.",
    page: "https://digital.lib.utk.edu/concern/audios/791cf3b8-790a-424e-b684-2ba176ba9eb6", by: "Gentry, James: WWII Oral History (University of Tennessee Libraries)" }
] };
const SPEAKER = `<svg class="speaker" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/></svg>`;
const films = (x) => !FILMS[x.id] ? "" : `<section class="films" id="footage"><h2 class="sec">Archive footage</h2><div class="reels${FILMS[x.id].length > 1 ? "" : " one"}">${FILMS[x.id].map((f) =>
  `<figure><div class="reel">${f.audio ? `<a href="${f.page}" target="_blank" rel="noopener" aria-label="Listen: ${attr(f.name)}">${SPEAKER}<span class="word">${f.name}</span></a>` : `<button data-film="${esc(f.src)}" data-name="${attr(f.name)}" aria-label="Play: ${attr(f.name)}"><span class="play" aria-hidden="true"></span><span class="word">${f.name}</span></button>`}</div><figcaption>${f.note} <a href="${f.page}" target="_blank" rel="noopener">${f.by}</a></figcaption></figure>`).join("")}</div></section>`;
/* books and articles about a person, on their publishers' own pages: title, address, what it is */
const PRINT = { "james-cannon-jimmy-gentry": [
  ["<i>An American Life</i>", "https://books.google.com/books/about/An_American_Life.html?id=xKo1AAAACAAJ", "His autobiography. Pleasantview Press, 2002, 194 pages. ISBN 9780972407809 (0972407804)."],
  ["“An American Life,” cover story", "https://northvillehistory.org/RECORD/FULL/2001-2010/2007-06-14.pdf#page=164", "Richard McVey, <i>American Profile</i>, June 2007, pages 8 to 10. With a picture of Jimmy and Rebecca in 1946. In a scan of <i>The Northville Record</i> of 14 June 2007, a large file."],
  ["The return to Dachau", "https://www.williamsonherald.com/news/coach-gentry-finds-solace-on-return-to-place-that-haunts-him/article_177d008c-40d6-5db0-9b67-0e26271650d3.html", "Carole Robinson, <i>Williamson Herald</i>, October 2007."],
  ["Liberator of Dachau", "https://tnholcom.org/people/jimmy-gentry/", "His profile at the Tennessee Holocaust Commission."],
  ["The highway named for him", "https://www.williamsonherald.com/features/special_sections/community-leader-and-hero-jimmy-gentry-to-be-recognized-with-road-dedication/article_a37a6eaa-843f-11e5-aa79-2f8fa05cce91.html", "Kerri Bartlett, <i>Williamson Herald</i>, 2015. With a passage from his book."],
  ["House Joint Resolution 742", "https://www.capitol.tn.gov/Bills/105/Bill/HJR0742.pdf", "The Tennessee legislature honors him as a veteran and storyteller. 105th General Assembly."],
  ["Farewell to Coach Gentry", "https://www.williamsonherald.com/news/local_news/gentry-s-impact-on-community-lives-on/article_6f5cdcfc-c66e-11ec-af21-8b6dedfb7d41.html", "Friends and former students remember him. Carole Robinson, <i>Williamson Herald</i>, April 2022."],
  ["Obituary", "https://www.williamsonmemorial.com/obituaries/jamesjimmy-gentry", "Williamson Memorial Funeral Home, April 2022."]
] };
const inPrint = (x) => !PRINT[x.id] ? "" : `<section class="inprint" id="inprint"><h2 class="sec">In print</h2><ul>${PRINT[x.id].map(([t, u, n]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a><p>${n}</p></li>`).join("")}</ul></section>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-film]"); if (!b) return;
  const i = document.createElement("iframe"); i.src = b.dataset.film; i.title = b.dataset.name; i.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture"; i.allowFullscreen = true; i.referrerPolicy = "strict-origin-when-cross-origin";
  b.replaceWith(i); i.focus();
});

/* the text, with each picture beside the sentence that first cites it */
function story(x, moved = []) {
  const placed = new Set(x.open || x.lead ? [(x.open || x.lead).key] : []), skip = new Set(moved.map((m) => m.bi));
  let any = false;
  const body = x.blocks.map(({ b, bi }) => {
    if (skip.has(bi)) return "";
    if (b.type === "heading") return `<h2 id="b${bi}">${b.html}</h2>`;
    if (b.type === "quote") return `<blockquote>${b.html}</blockquote>`;
    if (b.type === "panel") return `<aside class="panel"><h3>${b.heading}</h3>${panelBody(b)}</aside>`;
    const keys = (b.refs || []).map((n) => x.ch.id + ":" + n).filter((key) => PIC[key]);
    const fresh = keys.filter((key) => !placed.has(key) && PIC[key].groups.length && !PIC[key].archive); fresh.forEach((key) => placed.add(key));
    const stage = keys.filter((key) => PIC[key].groups.length);
    if (stage.length) any = true;
    return `<p id="b${bi}"${stage.length ? ` data-stage="${stage.join(" ")}"` : ""}>${live(b.html)}</p>${fresh.length ? strip(fresh) : ""}`;
  }).join("");
  return `<section class="story${any ? " staged" : ""}" id="story"><div class="text">${body}</div>${any ? `<div class="stage" aria-hidden="true"><div class="hold"></div></div>` : ""}</section>`;
}
/* make the raised figures and ancestor numbers work */
const live = (h) => h.replace(/<sup class="ref"/g, '<sup class="ref" role="button" tabindex="0"').replace(/<a class="pno" data-no="(\w+)"/g, (m, n) => { const y = entryOfPerson(n); return y ? `<a class="pno" href="${link(y)}"` : m; });
const strip = (keys) => `<div class="strip${keys.length > 1 ? " many" : ""}">${keys.map((k) => { const p = PIC[k], m = first(p), tall = m.h / m.w > 1.6;
  return `<figure class="${p.kind}${tall ? " long" : ""}" style="--w:${m.w}px;--ar:${(m.w / m.h).toFixed(3)}"><button ${picAttr(p)}>${img(m, p.html)}</button><figcaption>${cap(p)}</figcaption></figure>`; }).join("")}</div>`;

const tile = (p) => {
  const m = first(p), ar = Math.max(0.62, Math.min(2.7, m.w / m.h)), n = p.groups.reduce((s, g) => s + g.length, 0);
  return `<button class="tile" ${picAttr(p)} style="--ar:${ar.toFixed(3)}" title="${attr(p.html)}">${img(m, p.html)}<span class="lab">${p.no != null ? `<b class="n">${p.no}</b> ` : ""}${opening(p.html)}${n > 1 ? ` <i>${n} parts</i>` : ""}</span></button>`;
};
const grid = (list, cls) => list.length ? `<div class="grid ${cls}">${list.map(tile).join("")}</div>` : "";
function album(x, shown, arch, looseF, looseA) {
  const ph = shown.filter(isPhoto), pa = shown.filter((p) => !isPhoto(p));
  const aCard = (p) => p.groups.length
    ? `<button class="acard" ${picAttr(p)}><span class="shot">${img(first(p), p.html)}</span><span class="cap">${cap(p)}</span></button>`
    : `<div class="acard bare" id="a${p.no}"><span class="cap">${cap(p)}</span></div>`;
  const imgs = (l) => l.filter((p) => p.groups.length), bare = (l) => l.filter((p) => !p.groups.length);
  const archive = (l) => (imgs(l).length ? `<div class="acards">${imgs(l).map(aCard).join("")}</div>` : "") + (bare(l).length ? `<div class="bares"><p class="guide">Listed in the book, not shown</p>${bare(l).map(aCard).join("")}</div>` : "");
  return `<section class="album" id="album">
    ${ph.length ? `<h2>Photographs</h2>${grid(ph, "photos")}` : ""}
    ${pa.length ? `<h2>Clippings and documents</h2>${grid(pa, "papers")}` : ""}
    ${arch.length ? `<h2>Also in the archive</h2>${archive(arch)}` : ""}
    ${looseF.length || looseA.length ? `<h2>Shared by the lives in this chapter</h2><p class="guide">The book prints these with ${x.ch.entries.map((e) => plain(e.title)).join("; ")}.</p>${grid(looseF, "papers")}${looseA.length ? `<h2>Also in the archive</h2>${archive(looseA)}` : ""}` : ""}
  </section>`;
}
const next = (x) => { const y = suggested(x), line = esc(RELATED(x, y));      /* js/related.js */
  return `<nav class="next" aria-label="${line}"><a href="${link(y)}" data-entry="${y.id}">${face(y)}<span><small>${line}</small><b>${y.e.title}</b></span></a></nav>`; };

/* ---------- places ---------- */
/* label positions, in the map's own units: dx, dy, anchor */
const LAB = { boston: [-14, 6, "end"], "opequon-creek": [-14, -4, "end"], "stafford-county": [14, 0], scottsville: [18, 10], "amherst-county": [18, 27], "caswell-county": [14, 9], "mount-sterling": [12, -10],
  "warren-county": [14, 6], "henry-county": [-14, 6, "end"], franklin: [14, 9], pulaski: [14, 12], "chambers-county": [14, 9], mississippi: [0, 32, "middle"], missouri: [0, -16, "middle"],
  "coleman-county": [-4, -14, "middle"], midlothian: [0, -12, "middle"], "delta-county": [0, -12, "middle"], nacogdoches: [10, -13, "end"], huntsville: [11, 6], galveston: [-8, 21, "end"], bastrop: [10, 7], "caldwell-county": [10, 14], seguin: [-9, 9, "end"], manor: [8, -6], austin: [-13, -5, "end"] };
let MAPS = null;
function maps() {
  if (MAPS) return MAPS;
  const doc = new DOMParser().parseFromString(B.front.map.svg, "image/svg+xml").documentElement;
  const at = {};       // label -> its dot, by nearest circle inside the same frame
  const dots = (r) => [...r.querySelectorAll("circle")].map((c) => ({ x: +c.getAttribute("cx"), y: +c.getAttribute("cy"), open: c.getAttribute("fill") === "#fff", fill: c.getAttribute("stroke") || c.getAttribute("fill") }));
  const inset = [...doc.children].find((n) => n.tagName === "g" && n.textContent.includes("Coleman County"));
  const texts = (r) => [...r.querySelectorAll("text")].map((t) => ({ t: t.textContent, x: +t.getAttribute("x"), y: +t.getAttribute("y") }));
  const pair = (ds, ts, list) => list.forEach((p) => { const t = ts.find((q) => q.t === p.label); if (!t) return; let b = null, bd = 1e9; ds.forEach((d) => { const w = Math.hypot(d.x - t.x, (d.y - t.y) * 1.2); if (w < bd) { bd = w; b = d; } }); at[p.id] = b; });
  const P = Object.values(PL);
  pair(dots(inset), texts(inset), P.filter((p) => p.inset));
  P.filter((p) => p.xy).forEach((p) => (at[p.id] = { x: p.xy[0], y: p.xy[1], open: false }));
  const outer = doc.cloneNode(true); [...outer.children].find((n) => n.tagName === "g" && n.textContent.includes("Coleman County")).remove();
  const od = dots(outer).filter((d) => d.x > 300);
  Object.assign(at, { boston: 0, "opequon-creek": 0 });
  pair(od, texts(outer), P.filter((p) => !p.inset && !p.origin));
  const base = (r) => [...r.querySelectorAll("path")].filter((n) => !n.closest("marker") && !n.closest("defs") && !n.closest("clipPath")).map((n) => {
    const s = n.getAttribute("stroke"), route = n.getAttribute("fill") === "none";
    return route ? `<path class="route" d="${n.getAttribute("d")}" stroke="${s}"/>` : `<path class="land" d="${n.getAttribute("d")}"/>`; }).join("");
  const mark = (p, fs) => { const d = at[p.id]; if (!d) return ""; const [dx, dy, an] = LAB[p.id] || [12, 6]; const c = d.open ? "#fff" : p.id === "austin" ? "#1d1a16" : p.color;
    return `<a href="#/place/${p.id}" class="mark" data-place="${p.id}" aria-label="${esc(p.name)}"><circle class="hit" cx="${d.x}" cy="${d.y}" r="20"/><circle class="dot" cx="${d.x}" cy="${d.y}" r="${p.id === "austin" ? 7 : fs}" fill="${c}" stroke="${p.id === "austin" ? c : p.color}"/><text x="${d.x + dx}" y="${d.y + dy}" text-anchor="${an || "start"}">${esc(p.name)}</text></a>`; };
  const texas = `<svg class="map tx" viewBox="50 38 500 409" role="group" aria-label="Map of Texas">${base(inset)}${P.filter((p) => p.inset).map((p) => mark(p, 4.5)).join("")}</svg>`;
  const usa = `<svg class="map us" viewBox="395 22 975 640" role="group" aria-label="Map of the United States">${base(outer)}${P.filter((p) => !p.inset).map((p) => mark(p, 6)).join("")}<a href="#/places" class="mark tex" data-goto="in-texas"><circle class="dot" cx="408.3" cy="594.9" r="8" fill="#1d1a16"/><text x="424" y="616">Austin</text></a></svg>`;
  return (MAPS = { texas, usa, at });
}
const placeRow = (p) => `<a href="#/place/${p.id}" data-place="${p.id}" style="--c:${p.color}"><span class="name">${esc(p.name)}</span><span class="dates">${esc(p.origin ? p.label.replace(/^from .*?(?:, (?=18)|: |$)/, "").replace(/(18[\d–]+): (\w+)/, "$2, $1") || p.sub : p.sub)}</span></a>`;
function placesPage() {
  const P = Object.values(PL), order = (a, b) => (a.id === "austin" ? -1 : b.id === "austin" ? 1 : a.name.localeCompare(b.name));
  const group = (h, list) => `<h2>${h}</h2>${list.sort(order).map(placeRow).join("")}`;
  return { title: "Places", html: `<div class="wrap places"><h1 class="page">Places</h1>
    <section class="mapped one"><div class="mapbox">${atlas()}</div><div class="plist">
      ${group("In Texas", P.filter((p) => p.inset))}${group("On the way", P.filter((p) => !p.inset && !p.origin))}</div></section>
  </div>${foot()}` };
}
/* most recently born first; where no birth is printed, the other year; undated last */
const born = (x) => Math.min(...x.spans.map((s) => (s.a == null ? s.b : s.a)).filter(Boolean), 9999) % 9999;
const byRecent = (a, b) => born(b) - born(a);
function place(p) {
  const pics = placePics(p), ph = pics.filter(isPhoto), pa = pics.filter((q) => !isPhoto(q)), M = maps(), lead = ph[0] && first(ph[0]).w >= 900 ? ph[0] : null;
  const open = M.at[p.id] && M.at[p.id].open;
  const list = Object.values(PL).filter((q) => !!q.inset === !!p.inset && !!q.origin === !!p.origin), i = list.indexOf(p);
  const map = p.inset ? M.texas : p.origin ? "" : M.usa;
  return { title: p.name, cls: "at-place", html: `<article class="placepage" style="--c:${p.color}">
    <header class="placehead${lead ? "" : " nolead"}"><div class="id"><p class="role"><a href="#/places">Places</a></p><h1 tabindex="-1">${esc(p.name)}</h1>${p.sub || p.label !== p.name ? `<p class="when">${esc(p.sub || p.label)}</p>` : ""}${open ? `<p class="guide">Earliest place known; arrival in America not recorded</p>` : ""}${map ? `<div class="mini" data-on="${p.id}">${map}</div>` : ""}</div>
      ${lead ? `<figure class="lead"><button ${picAttr(lead)}>${img(first(lead), lead.html, { eager: true, style: `--w:${first(lead).w}px;--ar:${(first(lead).w / first(lead).h).toFixed(4)}` })}</button><figcaption>${cap(lead).replace(/<b class="n">.*?<\/b> /, "")}</figcaption></figure>` : ""}</header>
    <section class="lived"><h2 class="sec">The family here</h2>${[...p.entries].sort(byRecent).map((x) => { const l = placeLine(p, x);
      return `<div class="lifeline"><a class="card mid" href="${link(x)}" data-entry="${x.id}">${face(x)}<span class="who"><span class="name">${x.e.title}</span>${x.e.dates ? `<span class="dates">${x.e.dates}</span>` : ""}</span></a>${l ? `<p><a href="${link(x)}?at=${l.bi}">${esc(l.s)}</a></p>` : ""}</div>`; }).join("")}</section>
    ${ph.length > (lead ? 1 : 0) || pa.length ? `<section class="album">${ph.length > (lead ? 1 : 0) ? `<h2>Photographs</h2>${grid(ph.filter((q) => q !== lead), "photos")}` : ""}${folded("Clippings and documents", pa)}</section>` : ""}
    <p class="guide note">Pictures are here because their captions name the place.</p>
  </article>${foot()}` };
}
const folded = (t, l) => !l.length ? "" : l.length <= 14 ? `<h2>${t}</h2>${grid(l, "papers")}` : `<h2>${t}</h2>${grid(l.slice(0, 12), "papers")}<details class="more"><summary>${l.length - 12} more</summary>${grid(l.slice(12), "papers")}</details>`;

/* ---------- years ---------- */
function years() {
  return { title: "Years", html: `<div class="wrap"><h1 class="page">Years</h1><div class="eras">${ERAS.map((r) => { const p = PIC[r.pic];
    return `<a class="era" href="#/years/${r.id}"><span class="pic">${img(first(p), p.html, { eager: true, style: `object-position:${{ 1800: "50% 8%", 1850: "50% 45%", 1900: "28% 60%", 1950: "80% 40%" }[r.id] || "50% 0"}` })}</span><span class="txt"><span class="word">${r.name}</span><span class="sub">${r.line}</span></span></a>`; }).join("")}</div></div>${foot()}` };
}
/* the short films set in each span of years; none is set before 1850 */
const ERA_FILMS = {
  1850: ["her-hands", "three-days-a-year"],
  1900: ["her-hands", "curved-end-of-a-cane", "the-papers-exaggerate-so", "eight-years-old", "you-need-not-stop", "iceman", "marriage-announced", "the-man-who-ran-second", "drink-on-texas"],
  1950: ["iceman", "the-man-who-ran-second", "ill-be-right-up-there", "going-with-whom", "kind-people"]
};
const eraFilms = (r) => !ERA_FILMS[r.id] ? "" : `<div class="filmlist"><section><h2 class="sec">Films from these years</h2><ol>${ERA_FILMS[r.id].map(filmRow).join("")}</ol></section></div>`;
function era(r) {
  const ev = eraEvents(r), pics = eraPics(r), ph = pics.filter(isPhoto), pa = pics.filter((p) => !isPhoto(p)), i = ERAS.indexOf(r);
  return { title: r.name, cls: "at-era", html: `<div class="wrap">
    <header class="erahead"><p class="role"><a href="#/years">Years</a></p><h1 tabindex="-1">${r.name}</h1><p class="guide">${r.line}</p>
      <nav class="eranav" aria-label="Other years">${ERAS.map((q) => `<a href="#/years/${q.id}"${q === r ? ' aria-current="page"' : ""}>${q.name}</a>`).join("")}</nav></header>
    ${eraFilms(r)}
    <section class="events"><h2 class="sec">What happened</h2><ol>${ev.map((t) => { const x = t.chapter ? CH[t.chapter] && E[CH[t.chapter].entries[0].id] : t.no != null ? (t.no === 1 ? entryOfPerson("1b") : entryOfPerson(t.no)) : null;
      const in_ = `<span class="d">${t.date}</span><span class="t">${t.html}</span>`; return `<li style="--c:${PART[t.part] ? PART[t.part].color : "#1d1a16"}">${x ? `<a href="${link(x)}">${in_}</a>` : `<span>${in_}</span>`}</li>`; }).join("")}</ol></section>
    ${livingSection(r)}
    ${pics.length ? `<section class="album">${ph.length ? `<h2>Photographs</h2>${ph.length > 26 ? grid(ph.slice(0, 24), "photos") + `<details class="more"><summary>${ph.length - 24} more</summary>${grid(ph.slice(24), "photos")}</details>` : grid(ph, "photos")}` : ""}${folded("Clippings and documents", pa)}</section>` : ""}
    <p class="guide note">Ages are reckoned from the years the book gives. A faded name had died by the year shown. Pictures are placed by the date in the caption.</p>
    <nav class="eranext">${ERAS[i - 1] ? `<a href="#/years/${ERAS[i - 1].id}"><small>Earlier</small>${ERAS[i - 1].name}</a>` : "<span></span>"}${ERAS[i + 1] ? `<a href="#/years/${ERAS[i + 1].id}"><small>Later</small>${ERAS[i + 1].name}</a>` : ""}</nav>
  </div>${foot()}` };
}

/* ---------- the index of names: everyone named anywhere, with the lives that name them (data/names.js) ---------- */
function book() {
  const L = {};
  (window.NAMES || []).forEach(([name, ids]) => { const k = fold(name)[0].toUpperCase(); (L[k] = L[k] || []).push([name, ids.filter((i) => E[i])]); });
  return { title: "Index of Names", html: `<div class="wrap bookpage"><h1 class="page">Index of Names</h1><div class="idx">${Object.keys(L).sort().map((k) => `<section><h3>${k}</h3>${L[k].map(([name, ids]) => `<p>${ids.length ? `<a class="who" href="${link(E[ids[0]])}">${esc(name)}</a>` : esc(name)} <span class="p">${ids.map((i) => `<a href="${link(E[i])}">${E[i].e.title}</a>`).join("; ")}</span></p>`).join("")}</section>`).join("")}</div></div>` };
}
