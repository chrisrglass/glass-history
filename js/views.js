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
  "jay-hunter-and-sarah-mae-trent": "50% 50%", "john-wesley-hunter-and-anna-lee-shelton": "60% 50%", "joseph-beck-and-mathilde-neuman": "50% 50%", "kimberly-renee-glass-pittman": "50% 80%", "james-cannon-jimmy-gentry": "60% 50%" };

/* the face of a profile: its opening picture, or its number as the printed book opens it */
function face(x, o = {}) {
  if (x.lead && isPhoto(x.lead)) return `<span class="face">${img(first(x.lead), x.lead.html, { ...o, style: `object-position:${FOCUS[x.id] || "50% 22%"}` })}</span>`;
  return `<span class="face none" style="--c:${x.color}"><span>${plateNo(x)}</span></span>`;
}
const plateNo = (x) => {
  if (x.ch.plate && x.ch.plate.number) return x.ch.plate.number.split(" · ").map((n) => `<i>${n}</i>`).join("");
  if (x.nos.length) return x.nos.slice(0, 2).map((n) => `<i>${n}</i>`).join("");
  return `<em>${x.e.dates || ""}</em>`;
};
const card = (x, o = {}) => `<a class="card ${o.cls || ""}" href="${link(x)}" data-entry="${x.id}">${face(x, o)}
  <span class="who"><span class="name">${x.e.title}</span>${x.e.dates ? `<span class="dates">${x.e.dates}</span>` : ""}${o.rel && !x.nos.length && x.e.kicker ? `<span class="rel">${relText(x)}</span>` : ""}</span></a>`;
const relText = (x) => { const r = x.role.toLowerCase().replace(/\bnos?\. /g, "").replace(/^harriet/, "Harriet").replace(/^william/, "William").replace(/'/g, "’"); return r[0].toUpperCase() + r.slice(1); };

const foot = () => `<footer class="foot"><a href="#/book">The printed book</a><span>Contents, map, timeline, sources, picture credits and index</span></footer>`;

/* ---------- home ---------- */
function home() {
  const door = (href, word, key, pos, more = "") => { const p = PIC[key]; return `<a class="door" href="${href}"><span class="pic">${img(first(p), p.html, { eager: true, style: `object-position:${pos};${more}` })}</span><span class="word">${word}</span></a>`; };
  return { cls: "at-home", title: "", html: `
  <div class="front">
    <h1>The Glass Family</h1>
    ${searchBox()}
    <div class="doors" data-when-idle>
      ${door("#/people", "People", "paul-hamner-and-alma-dittmar:1", "50% 20%")}
      ${door("#/places", "Places", "part:dittmar", "38% 50%")}
      ${door("#/years", "Years", "tony-glass-and-louise-hunter:21", "72% 0", "scale:1.06;transform-origin:50% 0")}
    </div>
    <p class="colophon" data-when-idle><a href="#/me">How am I related?</a><a href="#/book">The printed book</a></p>
  </div>` };
}

/* ---------- search ---------- */
const searchBox = (q = "") => `<div class="search"><label><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><input type="search" placeholder="Search a name, a place or a year" aria-label="Search" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(q)}"></label><div class="results" aria-live="polite"></div></div>`;
let IDX = null;
function index() {
  if (IDX) return IDX;
  const names = {};
  Object.values(B.persons).forEach((p) => { if (E[p.entry]) names[fold(p.name) + p.entry] = { t: p.name, x: E[p.entry], sub: p.no != null ? "No. " + p.id : "" }; });
  B.back.index.letters.forEach((l) => l.names.forEach((n) => { const x = entryAtPage(+(String(n.pages).match(/\d+/) || [0])[0]); if (x) names["i" + fold(plain(n.html))] = { t: plain(n.html), x, sub: "Page " + String(n.pages).match(/\d+/)[0], idx: true }; }));
  return (IDX = {
    names: Object.values(names).map((n) => ({ ...n, f: fold(n.t) })),
    entries: ALL.map((x) => ({ x, f: fold(plain(x.e.title) + " " + plain(x.e.subtitle || "")) })),
    pics: Object.values(PIC).map((p) => ({ p, f: fold(plain(p.html)) })),
    text: ALL.flatMap((x) => x.blocks.filter(({ b }) => b.type === "p").map(({ b, bi }) => { const t = plain(b.html.replace(/<sup.*?<\/sup>/g, "")); return { x, bi, t, f: fold(t) }; }))
  });
}
function results(q) {
  const f = fold(q.trim()); if (f.length < 2) return "";
  const I = index(), words = f.split(/\s+/), has = (s) => words.every((w) => s.includes(w));
  const out = [];
  const ents = I.entries.filter((r) => has(r.f)).map((r) => r.x), seen = new Set(ents.map((x) => x.id));
  const nm = I.names.filter((r) => has(r.f) && !seen.has(r.x.id)), nmu = [], ns = new Set();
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
  return { title: plain(P.title), html: `<div class="wrap" style="--c:${P.color}">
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
    <div class="az">${Object.keys(by).sort((a, b) => a.localeCompare(b)).map((s) => `<section><h2>${esc(s)}</h2>${by[s].sort((a, b) => a.name.localeCompare(b.name)).map((p) => `<a href="${link(E[p.entry])}">${count[p.name] > 1 ? E[p.entry].e.title : esc(p.name)}${/^\d+$/.test(p.id) || /^1[abc]$/.test(p.id) ? ` <small>${p.id}</small>` : ""}</a>`).join("")}</section>`).join("")}</div>
    <p class="guide">The number is the person’s number in the book. For everyone else the book names, see its <a href="#/book/index">index</a>.</p></div>${foot()}` };
}

/* ---------- profile ---------- */
function profile(x) {
  const k = kin(x), L = x.lead || x.open, pics = x.pics, shown = pics.filter((p) => !p.archive), arch = pics.filter((p) => p.archive && !p.extra), added = x.pics.concat(x.loose).filter((p) => p.extra);
  const looseF = x.loose.filter((p) => !p.archive), looseA = x.loose.filter((p) => p.archive && !p.extra);
  const nImg = shown.length + looseF.length, nArch = arch.length + looseA.length + added.length;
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
  if (FILMS[x.id]) nav.push(`<a href="#films">Films <small>${FILMS[x.id].length}</small></a>`);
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
        ${kinLine(x)}
        <nav class="within" aria-label="On this page">${nav.join("")}</nav>
      </div>
    </header>
    ${kinHtml ? `<section class="kin" id="family">${kinHtml}</section>` : `<span id="family"></span>`}
    ${x.places.length || x.eras.length ? `<section class="ties">${x.places.length ? `<div><h2>Places</h2><p>${x.places.map((p) => `<a href="#/place/${p.id}">${esc(p.name)}</a>`).join("")}</p></div>` : ""}${x.eras.length ? `<div><h2>Years</h2><p>${x.eras.map((r) => `<a href="#/years/${r.id}">${r.name}</a>`).join("")}</p></div>` : ""}</section>` : ""}
    ${story(x, kidsPanel)}
    ${films(x)}
    ${nImg + nArch ? album(x, shown, arch, looseF, looseA, added) : ""}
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
] };
const films = (x) => !FILMS[x.id] ? "" : `<section class="films" id="films"><h2 class="sec">Films</h2><div class="reels">${FILMS[x.id].map((f) =>
  `<figure><div class="reel"><button data-film="${esc(f.src)}" data-name="${attr(f.name)}" aria-label="Play: ${attr(f.name)}"><span class="play" aria-hidden="true"></span><span class="word">${f.name}</span></button></div><figcaption>${f.note} <a href="${f.page}" target="_blank" rel="noopener">${f.by}</a></figcaption></figure>`).join("")}</div></section>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-film]"); if (!b) return;
  const i = document.createElement("iframe"); i.src = b.dataset.film; i.title = b.dataset.name; i.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture"; i.allowFullscreen = true; i.referrerPolicy = "strict-origin-when-cross-origin";
  b.replaceWith(i); i.focus();
});

/* the text, with each picture beside the sentence that first cites it */
function story(x, moved = []) {
  const placed = new Set(x.lead || x.open ? [(x.lead || x.open).key] : []), skip = new Set(moved.map((m) => m.bi));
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
function album(x, shown, arch, looseF, looseA, added) {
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
    ${added.length ? `<h2>Added from the archive</h2><p class="guide">Not in the printed book. These captions were written for this edition.</p><div class="acards added">${added.map(aCard).join("")}</div>` : ""}
  </section>`;
}
const next = (x) => { const a = ALL[x.i - 1], b = ALL[x.i + 1]; const y = b || ALL[0];
  return `<nav class="next" aria-label="Next in the book"><a href="${link(y)}" data-entry="${y.id}">${face(y)}<span><small>Next in the book</small><b>${y.e.title}</b></span></a><p class="guide">Pages ${x.e.page} to ${endPage(x)} of the printed book${a ? ` · <a href="${link(a)}">Previous: ${a.e.title}</a>` : ""}</p></nav>`; };
const endPage = (x) => x.ch.shared ? Math.max(x.e.page, ...x.blocks.map(({ b }) => b.pageEnd || b.page)) : x.ch.lastPage;

/* ---------- places ---------- */
/* label positions, in the map's own units: dx, dy, anchor */
const LAB = { boston: [-14, 6, "end"], "opequon-creek": [-14, -4, "end"], "stafford-county": [14, 0], scottsville: [18, 10], "amherst-county": [18, 27], "caswell-county": [14, 9], "mount-sterling": [12, -10],
  "warren-county": [14, 6], "henry-county": [-14, 6, "end"], franklin: [14, 9], pulaski: [14, 12], "chambers-county": [14, 9], mississippi: [0, 32, "middle"], missouri: [0, -16, "middle"],
  "coleman-county": [-4, -14, "middle"], midlothian: [0, -12, "middle"], "delta-county": [0, -12, "middle"], nacogdoches: [10, -13, "end"], huntsville: [11, 6], galveston: [-8, 21, "end"], bastrop: [10, 7], "caldwell-county": [10, 14], seguin: [-9, 9, "end"], austin: [-13, -5, "end"] };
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
  const M = maps(), P = Object.values(PL), order = (a, b) => (a.id === "austin" ? -1 : b.id === "austin" ? 1 : a.name.localeCompare(b.name));
  return { title: "Places", html: `<div class="wrap places"><h1 class="page">Places</h1>
    <section class="mapped" id="in-texas"><div class="mapbox">${M.texas}</div><div class="plist"><h2>In Texas</h2>${P.filter((p) => p.inset).sort(order).map(placeRow).join("")}</div></section>
    <section class="mapped"><div class="mapbox">${M.usa}</div><div class="plist"><h2>On the way</h2>${P.filter((p) => !p.inset && !p.origin).sort(order).map(placeRow).join("")}</div></section>
    <section class="mapped sea"><div class="plist"><h2>Across the ocean</h2>${P.filter((p) => p.origin).sort(order).map(placeRow).join("")}</div><div class="plist"><h2>Not on the map</h2>${OFF.map((x) => `<a href="${link(x)}" style="--c:${x.color}"><span class="name small">${x.e.title}</span></a>`).join("")}</div></section>
    <p class="guide">Redrawn from the book’s map, <button class="inline" data-pic="book:map">The roads to Texas</button>. ${esc(B.front.map.labels[B.front.map.labels.length - 1])}</p>
  </div>${foot()}` };
}
function place(p) {
  const pics = placePics(p), ph = pics.filter(isPhoto), pa = pics.filter((q) => !isPhoto(q)), M = maps(), lead = ph[0] && first(ph[0]).w >= 900 ? ph[0] : null;
  const open = M.at[p.id] && M.at[p.id].open;
  const list = Object.values(PL).filter((q) => !!q.inset === !!p.inset && !!q.origin === !!p.origin), i = list.indexOf(p);
  const map = p.inset ? M.texas : p.origin ? "" : M.usa;
  return { title: p.name, cls: "at-place", html: `<article class="placepage" style="--c:${p.color}">
    <header class="placehead${lead ? "" : " nolead"}"><div class="id"><p class="role"><a href="#/places">Places</a></p><h1 tabindex="-1">${esc(p.name)}</h1>${p.sub || p.label !== p.name ? `<p class="when">${esc(p.sub || p.label)}</p>` : ""}${open ? `<p class="guide">Earliest place known; arrival in America not recorded</p>` : ""}${map ? `<div class="mini" data-on="${p.id}">${map}</div>` : ""}</div>
      ${lead ? `<figure class="lead"><button ${picAttr(lead)}>${img(first(lead), lead.html, { eager: true, style: `--w:${first(lead).w}px;--ar:${(first(lead).w / first(lead).h).toFixed(4)}` })}</button><figcaption>${cap(lead).replace(/<b class="n">.*?<\/b> /, "")}</figcaption></figure>` : ""}</header>
    <section class="lived"><h2 class="sec">The family here</h2>${p.entries.map((x) => { const l = placeLine(p, x);
      return `<div class="lifeline"><a class="card mid" href="${link(x)}" data-entry="${x.id}">${face(x)}<span class="who"><span class="name">${x.e.title}</span>${x.e.dates ? `<span class="dates">${x.e.dates}</span>` : ""}</span></a>${l ? `<p><a href="${link(x)}?at=${l.bi}">${esc(l.s)}</a></p>` : ""}</div>`; }).join("")}</section>
    ${ph.length > (lead ? 1 : 0) || pa.length ? `<section class="album">${ph.length > (lead ? 1 : 0) ? `<h2>Photographs</h2>${grid(ph.filter((q) => q !== lead), "photos")}` : ""}${folded("Clippings and documents", pa)}</section>` : ""}
    <p class="guide note">Pictures are here because their captions name the place.</p>
  </article>${foot()}` };
}
const folded = (t, l) => !l.length ? "" : l.length <= 14 ? `<h2>${t}</h2>${grid(l, "papers")}` : `<h2>${t}</h2>${grid(l.slice(0, 12), "papers")}<details class="more"><summary>${l.length - 12} more</summary>${grid(l.slice(12), "papers")}</details>`;

/* ---------- years ---------- */
function years() {
  return { title: "Years", html: `<div class="wrap"><h1 class="page">Years</h1><div class="eras">${ERAS.map((r) => { const p = PIC[r.pic];
    return `<a class="era" href="#/years/${r.id}"><span class="pic">${img(first(p), p.html, { eager: true, style: `object-position:${{ 1800: "50% 8%", 1850: "50% 45%", 1900: "28% 60%", 1950: "80% 40%" }[r.id] || "50% 0"}` })}</span><span class="txt"><span class="word">${r.name}</span><span class="sub">${r.line}</span></span></a>`; }).join("")}</div>
    ${UNDATED.length ? `<section class="undated"><h2 class="sec">Years not known</h2><p>${UNDATED.map((x) => `<a href="${link(x)}">${x.e.title}</a>`).join("")}</p></section>` : ""}</div>${foot()}` };
}
function era(r) {
  const ev = eraEvents(r), xs = ALL.filter((x) => x.eras.includes(r)), pics = eraPics(r), ph = pics.filter(isPhoto), pa = pics.filter((p) => !isPhoto(p)), i = ERAS.indexOf(r);
  const a0 = r.from, b0 = r.to, pc = (y) => ((Math.max(a0, Math.min(b0, y)) - a0) / (b0 - a0)) * 100;
  const step = r.id === "before-1800" ? 20 : 10, ticks = []; for (let y = Math.ceil(a0 / step) * step; y <= b0; y += step) ticks.push(y);
  const bar = (x, s) => { const a = s.a == null ? s.b - 12 : s.a, b = s.b == null ? (s.now ? 2026 : s.a + 25) : s.b; if (b < a0 || a > b0) return "";
    return `<i class="${s.b == null && !s.now ? "fade" : ""}${s.a == null ? " fadein" : ""}${a < a0 ? " from" : ""}${b > b0 || s.now ? " to" : ""}" style="left:${pc(a).toFixed(2)}%;width:${Math.max(0.6, pc(b) - pc(a)).toFixed(2)}%"></i>`; };
  const start = (x) => Math.min(...x.spans.map((s) => s.a ?? s.b), 9999);
  const groups = B.parts.map((P) => [P, xs.filter((x) => x.part === P.id).sort((p, q) => start(p) - start(q))]).filter((g) => g[1].length);
  return { title: r.name, cls: "at-era", html: `<div class="wrap">
    <header class="erahead"><p class="role"><a href="#/years">Years</a></p><h1 tabindex="-1">${r.name}</h1><p class="guide">${r.line}</p>
      <nav class="eranav" aria-label="Other years">${ERAS.map((q) => `<a href="#/years/${q.id}"${q === r ? ' aria-current="page"' : ""}>${q.name}</a>`).join("")}</nav></header>
    <section class="events"><h2 class="sec">What happened</h2><ol>${ev.map((t) => { const x = t.chapter ? CH[t.chapter] && E[CH[t.chapter].entries[0].id] : t.no != null ? (t.no === 1 ? entryOfPerson("1b") : entryOfPerson(t.no)) : null;
      const in_ = `<span class="d">${t.date}</span><span class="t">${t.html}</span>`; return `<li style="--c:${PART[t.part] ? PART[t.part].color : "#1d1a16"}">${x ? `<a href="${link(x)}">${in_}</a>` : `<span>${in_}</span>`}</li>`; }).join("")}</ol></section>
    <section class="lives"><h2 class="sec">Who was living</h2>
      <div class="axis" aria-hidden="true">${ticks.map((y) => `<span style="left:${pc(y).toFixed(2)}%">${y}</span>`).join("")}</div>
      ${groups.map(([P, l]) => `<div class="lgroup" style="--c:${P.color}"><h3>${P.title}</h3>${l.map((x) => `<a href="${link(x)}"><span class="name">${x.e.title}</span><span class="track">${x.spans.map((s) => `<span>${bar(x, s)}</span>`).join("")}</span></a>`).join("")}</div>`).join("")}</section>
    ${pics.length ? `<section class="album">${ph.length ? `<h2>Photographs</h2>${ph.length > 26 ? grid(ph.slice(0, 24), "photos") + `<details class="more"><summary>${ph.length - 24} more</summary>${grid(ph.slice(24), "photos")}</details>` : grid(ph, "photos")}` : ""}${folded("Clippings and documents", pa)}</section>` : ""}
    <p class="guide note">Bars follow the years printed with each name; a fading end means the book gives no date. Pictures are placed by the date in the caption.</p>
    <nav class="eranext">${ERAS[i - 1] ? `<a href="#/years/${ERAS[i - 1].id}"><small>Earlier</small>${ERAS[i - 1].name}</a>` : "<span></span>"}${ERAS[i + 1] ? `<a href="#/years/${ERAS[i + 1].id}"><small>Later</small>${ERAS[i + 1].name}</a>` : ""}</nav>
  </div>${foot()}` };
}

/* ---------- the printed book: everything that is not a life ---------- */
const BOOKTABS = [["", "Contents"], ["tree", "Family tree"], ["map", "Map"], ["timeline", "Timeline"], ["sources", "Sources"], ["credits", "Picture credits"], ["index", "Index of names"]];
function book(s) {
  const F = B.front, K = B.back, pg = (n) => `<a href="#/page/${n}">${n}</a>`;
  const pages = (l) => String(l || "").split(", ").filter(Boolean).map((p) => { const m = String(p).match(/\d+/); return m ? `<a href="#/page/${m[0]}">${p}</a>` : p; }).join(", ");
  const V = {
    "": () => `<div class="contents">${F.contents.map((g) => `<section style="--c:${g.color || "#1d1a16"}"><h2>${g.label}</h2>${g.entries.map((e) => { const x = E[e.entry]; const back = !x && ({ 764: "timeline", 766: "sources", 767: "credits" }[e.page] || (/index/i.test(e.name) ? "index" : /timeline/i.test(e.name) ? "timeline" : /credit/i.test(e.name) ? "credits" : /source/i.test(e.name) ? "sources" : /map|road/i.test(e.name) ? "map" : "tree"));
      return `<a href="${x ? link(x) : "#/book/" + back}"><span class="n">${e.no || ""}</span><span>${e.name}</span><span class="p">${e.page}</span></a>`; }).join("")}</section>`).join("")}</div><p class="closing">${K.closing.join("<br>")}</p>`,
    tree: () => `<h2>${F.numbering.title}</h2><div class="prose">${F.numbering.html.map((h) => `<p>${live(h)}</p>`).join("")}</div><div class="leaves">${F.numbering.leaves.map((l) => `<a href="#/person/${l.entry}"><span class="n">${l.no}</span>${l.name}</a>`).join("")}</div>
      <h3>${F.numbering.alsoHeading || ""}</h3><div class="prose">${(F.numbering.also || []).map((a) => `<p>${a.relation ? `<b>${a.relation}</b> ` : ""}${alsoNames(a.names)}</p>`).join("")}${F.numbering.note ? `<p>${F.numbering.note}</p>` : ""}</div>`,
    map: () => `<div class="fullmap">${F.map.svg}</div><p><button class="inline" data-pic="book:map">Open the map</button></p>`,
    timeline: () => `<h2>${K.timeline.title}</h2><p class="booknote">${K.timeline.note || ""}</p><ol class="tl">${K.timeline.events.map((t) => { const x = t.chapter ? E[CH[t.chapter].entries[0].id] : null; const i = `<span class="d">${t.date}</span><span class="t">${t.html}</span>`; return `<li style="--c:${PART[t.part] ? PART[t.part].color : "#1d1a16"}">${x ? `<a href="${link(x)}">${i}</a>` : `<span>${i}</span>`}</li>`; }).join("")}</ol>`,
    sources: () => `<h2>${K.sources.title}</h2><div class="prose">${K.sources.html.map((h) => /^<(p|h|u|o|d)/.test(h) ? live(h) : `<p>${live(h)}</p>`).join("")}</div>`,
    credits: () => `<h2>${K.credits.title}</h2><p class="booknote">${K.credits.note || ""}</p>${K.credits.groups.map((g) => `<section class="cred"><h3>${g.heading}</h3>${g.sources.map((q) => `<p>${q.html} <span class="p">${pages(q.pages)}</span></p>`).join("")}</section>`).join("")}`,
    index: () => `<h2>${K.index.title}</h2><div class="idx">${K.index.letters.map((l) => `<section><h3>${l.letter}</h3>${l.names.map((n) => `<p>${n.html} <span class="p">${pages(n.pages)}</span></p>`).join("")}</section>`).join("")}</div>`
  };
  if (!V[s]) s = "";
  return { title: "The printed book", html: `<div class="wrap bookpage"><h1 class="page">The printed book</h1><nav class="tabs" aria-label="The book">${BOOKTABS.map(([k, n]) => `<a href="#/book${k ? "/" + k : ""}"${k === s ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>${V[s]()}</div>` };
}
const alsoNames = (n) => (Array.isArray(n) ? n : [n]).map((q) => typeof q === "string" ? q : `<a href="#/person/${q.entry || q.chapter}">${q.name}</a>${q.page ? "" : ""}`).join(", ");
