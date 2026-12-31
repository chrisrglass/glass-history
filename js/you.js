/* "How am I related?" by name: type a name, get a family page made for that person.
   Built only from what the site already says. The choice stays in this browser. */
"use strict";
const nameKey = (s) => fold(s).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const ALIAS = { "f-linda-louise-penny-glass-4": "McAdams", "k-jackson-christopher-glass": "Jack", "1a": "Beth Glass", "1b": "Chris Glass", "1c": "Kim Glass Kimmie" };
let REG = null;
function registry() {
  if (REG) return REG;
  const out = [], seen = new Set();
  const keys = (name) => { const w = nameKey(name.replace(/\(.*?\)/g, "")).split(" "), other = (name.match(/\((?:born )?([^)]*)\)/) || [])[1];
    return [w[w.length - 1], ...(other ? [nameKey(other).split(" ").pop()] : [])].map((l) => w[0] + " " + l); };
  const add = (r, extra = "") => { r.tokens = nameKey(r.name + " " + extra).split(" "); out.push(r); keys(r.name).forEach((k) => seen.add(k)); };
  Object.values(B.persons).forEach((p) => { if (E[p.entry] && !/^Unknown|Glasses|^Lyle, |^Robert, Lyle| and /.test(p.name))
    add({ key: String(p.id), name: p.name, x: E[p.entry], note: p.dates || "", gen: p.generation ?? 9 }, (p.shortName || "") + " " + (ALIAS[p.id] || "")); });
  Object.values(EXTRA).forEach((p) => add({ key: p.id, name: p.name, x: E[p.entry], note: p.note, gen: p.generation ?? 9 }));
  MARRIED.forEach(([name, ref, also]) => {
    const spouse = PERSON(ref) || Object.values(EXTRA).find((p) => p.name === ref); if (!spouse) return;
    add({ key: "m-" + nameKey(name).replace(/ /g, "-"), name, x: E[spouse.entry], note: "married " + spouse.name, gen: spouse.generation ?? 1, named: true, spouse: String(spouse.id), pages: [] }, also || "");
  });
  B.back.index.letters.forEach((l) => l.names.forEach((n, i) => {
    const t = plain(n.html), m = t.match(/^([^,]+), ([^(;]+)(.*)$/), name = (m ? `${m[2].trim()} ${m[1].trim()} ${m[3].trim()}` : t).trim();
    const pages = String(n.pages).match(/\d+/g) || [], x = entryAtPage(+(pages[0] || 0));
    if (x && !keys(name).some((k) => seen.has(k))) add({ key: `n-${l.letter || ""}${out.length}`, name, x, note: "named in the book", gen: 99, named: true, pages: pages.map(Number) });
  }));
  return (REG = out);
}
/* a name that appears only in the text or a caption still gets a page of the places it appears */
const spoken = (q) => { const t = nameKey(q), inText = (s) => (" " + nameKey(s) + " ").includes(" " + t + " ");
  if (t.split(" ").length < 2) return null;
  const lines = index().text.filter((r) => inText(r.t)), pics = Object.values(PIC).filter((p) => inText(plain(p.html)));
  return lines.length || pics.length ? { key: "t-" + t, name: q.trim().replace(/(^|\s)\S/g, (c) => c.toUpperCase()), note: "named in the book", named: true, pages: [], lines, pics } : null; };
const record = (key) => (key.startsWith("t-") ? spoken(key.slice(2)) : registry().find((r) => r.key === key));
/* everyday short names that are not the start of the full one */
const SHORT = { jack: ["jackson", "john"], abby: ["abigail"], liz: ["elizabeth"], betsy: ["elizabeth"], josh: ["joshua"], jon: ["jonathan"], millie: ["amelia"], em: ["emily"], bill: ["william"], billy: ["william"], will: ["william"], bob: ["robert"], bobby: ["robert"], jim: ["james"], jimmy: ["james"], tom: ["thomas"], dick: ["richard"], ed: ["edward", "edwin"], andy: ["andrew"], peggy: ["margaret"], meg: ["margaret"], judy: ["jewel"], kate: ["katherine"], molly: ["mary"], sally: ["sarah"], tillie: ["mathilde"], fanny: ["frances"], dot: ["dorothy"], tony: ["anthony"] };
/* every word typed must begin some word of the name */
function matches(q) {
  const words = nameKey(q).split(" ").filter(Boolean); if (nameKey(q).length < 2) return [];
  const score = (r) => words.reduce((s, w) => s + (r.tokens.includes(w) ? 2 : 1), 0) + (r.tokens[0].startsWith(words[0]) ? 2 : 0) - (r.named && !r.spouse ? 3 : 0);
  const fits = (r, w) => r.tokens.some((t) => t.startsWith(w) || (SHORT[w] || []).includes(t));
  const found = registry().filter((r) => words.every((w) => fits(r, w))).sort((a, b) => score(b) - score(a) || a.gen - b.gen || a.name.localeCompare(b.name));
  const s = found.length ? null : spoken(q);
  return s ? [s] : found;
}
const hits = (q) => { const m = matches(q);
  if (nameKey(q).length < 2) return "";
  if (!m.length) return `<p class="guide">No one by that name is in the book. Try another spelling.</p>`;
  return m.slice(0, 8).map((r) => `<button type="button" class="hitname" data-who="${r.key}"><span class="name">${esc(r.name)}</span><span class="dates">${esc(r.note || plain(r.x.e.title))}</span></button>`).join("") + (m.length > 8 ? `<p class="guide">${m.length - 8} more. Keep typing.</p>` : "");
};

function mePage() {
  return { title: "How am I related?", html: `<div class="wrap narrow mepage"><h1 class="page">How am I related?</h1>
    <form id="meform" autocomplete="off">
      <label>Name <input name="who" type="text" placeholder="Start typing a name" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="go"></label>
      <div class="hits" aria-live="polite"></div>
    </form>${ME ? `<p class="rel-me"><a href="#/you">Your family page</a> · <button type="button" class="inline" data-forget>Forget me</button></p>` : ""}</div>` };
}
function choose(key) {
  const r = record(key); if (!r) return;
  if (r.named) { location.hash = "#/you/" + encodeURIComponent(key); return; }
  setMe({ id: key, d: 0 }); location.hash = "#/you";
}
document.addEventListener("input", (e) => { if (e.target.matches("#meform input")) $("#meform .hits").innerHTML = hits(e.target.value); });
document.addEventListener("click", (e) => { const b = e.target.closest("[data-who]"); if (b) choose(b.dataset.who); });
document.addEventListener("submit", (e) => { if (e.target.id !== "meform") return; e.preventDefault(); const m = matches(e.target.elements.who.value); if (m.length) choose(m[0].key); });

/* ---------- the page ---------- */
const firstYear = (p) => { const m = String(p.dates || "").match(/(1[6-9]\d\d|20\d\d)/); return m ? +m[1] : null; };
const namesList = (a) => (a.length < 3 ? a.join(" and ") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
const when = (p) => { const [a = "", b = ""] = String(p.dates || "").split("-").map((s) => s.trim()); return a && b ? `${a}-${b}` : a ? `born ${a}` : b ? `died ${b}` : ""; };
const pageLink = (id) => { const p = PERSON(id), x = E[p.entry]; return x ? `<a href="${link(x)}">${esc(p.name)}</a>` : esc(p.name); };
/* who married in: they have no parent in the book, so kinship alone would leave them out */
const wed = (id) => MARRIED.filter(([, ref]) => { const p = PERSON(ref) || Object.values(EXTRA).find((x) => x.name === ref); return p && String(p.id) === String(id); }).map(([name]) => name);
/* and those the book records as a person in their own right, married to this one */
const spouseNames = (id) => [...new Set(wed(id).concat(Object.keys(B.persons).concat(Object.keys(EXTRA)).filter((k) => String(PERSON(k).spouse) === String(id) && !/^Unknown/.test(PERSON(k).name)).map((k) => PERSON(k).name)))];
const withSpouse = (id) => `${pageLink(id)}${spouseNames(id).map((n) => ` and ${esc(n)}`).join("")}`;
const spouseRole = (f) => (/^1[abc]$/.test(f.id) && { "your father": "Your mother", "your mother": "Your father" }[f.r.text]) || "Married to";
/* one card for each life, saying who on it is what to the reader */
function cards(list, o = {}) {
  /* someone with no page of their own gets a line, not their parents' picture */
  const lines = list.filter((f) => PERSON(f.id).virtual).map((f) => { const p = PERSON(f.id); return `<li><a href="${link(E[p.entry])}">${esc(p.name)}</a> <span>${esc([f.r.text.replace(/^your /, ""), when(p), ...wed(f.id).map((n) => "married to " + n)].filter(Boolean).join(", "))}</span></li>`; }).join("");
  list = list.filter((f) => !PERSON(f.id).virtual);
  const by = new Map(); list.forEach((f) => { const k = PERSON(f.id).entry; if (!by.has(k)) by.set(k, []); by.get(k).push(f); });
  return `<div class="ycards">${[...by].map(([k, l]) => { const x = E[k];
    return `<a class="card mid" href="${link(x)}" data-entry="${x.id}">${face(x)}<span class="who">${l.map((f) => `<span class="yrel">${esc(f.r.text[0].toUpperCase() + f.r.text.slice(1))}</span><span class="name">${esc(PERSON(f.id).name)}</span>`).join("")}${o.sub && x.e.subtitle ? `<span class="ysub">${x.e.subtitle}</span>` : ""}${l.flatMap((f) => wed(f.id).map((n) => `<span class="yrel">${spouseRole(f)}</span><span class="name">${esc(n)}</span>`)).join("")}</span></a>`; }).join("")}</div>${lines ? `<div class="ygen"><ul>${lines}</ul></div>` : ""}`;
}
const block = (title, html) => (html ? `<section class="yblock"><h2 class="sec">${title}</h2>${html}</section>` : "");

function namedPage(r) {
  const full = nameKey(r.name.replace(/\(.*?\)/g, ""));
  const text = index().text.filter((t) => nameKey(t.t).includes(full)).slice(0, 12);
  return { title: r.name, html: `<div class="wrap narrow youpage"><p class="role"><a href="#/me">How am I related?</a></p><h1 class="page">${esc(r.name)}</h1>
    <p class="guide">Named in the book, but no parent is recorded, so a family line cannot be worked out. To see yours, <a href="#/me">type the name of a relative</a>.</p>
    ${block("Where the name appears", `<p class="ylist">${[...new Set(r.pages.map(entryAtPage).concat((r.lines || []).map((t) => t.x)).filter(Boolean))].map((x) => `<a href="${link(x)}">${x.e.title}</a>`).join("")}</p>`)}
    ${block("In the text", text.map((t) => `<a class="line quote" href="${link(t.x)}?at=${t.bi}"><span class="cap">${snip(t, full.split(" "))}</span><span class="dates">${t.x.e.title}</span></a>`).join(""))}
    ${block("In pictures and papers", r.pics && r.pics.length ? grid(dedupe(r.pics.filter((p) => p.groups.length)).slice(0, 12), "photos") : "")}</div>` };
}

/* someone who married in: their spouse, their children and their spouse's family */
function marriedPage(r) {
  const id = r.spouse, sp = PERSON(id), first = sp.shortName || sp.name.split(" ")[0], me = { id, d: 0 }, up = mine(me);
  const kin = Object.keys(B.persons).concat(Object.keys(EXTRA)).filter((k) => k !== id && PERSON(k) && E[PERSON(k).entry]).map((k) => ({ id: k, r: blood(me, k, up) })).filter((f) => f.r);
  const of = (a, b) => kin.filter((f) => f.r.a === a && f.r.b === b).map((f) => ({ id: f.id, r: { text: f.r.text.replace(/^your/, first + "’s") } }));
  const kids = of(0, 1).map((f) => ({ id: f.id, r: { text: f.r.text.replace(first + "’s", "your") } }));
  const w = nameKey(r.name).split(" "), forms = [w.join(" "), w[0] + " " + w[w.length - 1]], has = (s) => forms.some((f) => (" " + nameKey(s) + " ").includes(" " + f + " "));
  const pics = dedupe(Object.values(PIC).filter((p) => p.groups.length && has(plain(p.html))));
  return { title: "Your family", html: `<div class="wrap youpage"><p class="role">Your family</p><h1 class="page">${esc(r.name)}</h1>
    <p class="ylead">You married into the Glass family: ${pageLink(id)}.</p>
    <p class="rel-me"><a href="#/me">Not you?</a></p>
    ${block("Your " + ({ f: "wife", m: "husband" }[sex(sp)] || "marriage"), cards([{ id, r: { text: { f: "your wife", m: "your husband" }[sex(sp)] || "married to" } }]))}
    ${block("Your children", kids.length ? cards(kids) : "")}
    ${block(first + "’s parents", of(1, 0).length ? cards(of(1, 0), { sub: true }) : "")}
    ${block(first + "’s grandparents", of(2, 0).length ? cards(of(2, 0), { sub: true }) : "")}
    ${block(first + "’s great-grandparents", of(3, 0).length ? cards(of(3, 0), { sub: true }) : "")}
    ${block("Pictures that name you", pics.length ? grid(pics.slice(0, 12), "photos") : "")}
  </div>${foot()}` };
}

function youPage(key) {
  if (key) { const r = record(key); if (r && r.named) return r.spouse ? marriedPage(r) : namedPage(r); }
  if (!ME) return mePage();
  const me = PERSON(ME.id), self = ME.d === 0, up = mine(ME), start = String(ME.id);
  const all = Object.keys(B.persons).concat(Object.keys(EXTRA)).filter((id) => { const p = PERSON(id); return E[p.entry] && !/^Unknown|Glasses|^Lyle, |^Robert, Lyle/.test(p.name) && !(self && id === start); })
    .map((id) => ({ id, r: relation(ME, id, up) })).filter((f) => f.r && f.r.text !== "you");
  const direct = all.filter((f) => !f.r.married && f.r.b === 0 && f.r.a > 0), gen = (n) => direct.filter((f) => f.r.a === n);
  const spouse = all.filter((f) => f.r.married && self && String(PERSON(f.id).spouse) === start);
  const sibs = all.filter((f) => !f.r.married && f.r.a === 1 && f.r.b === 1), kids = all.filter((f) => !f.r.married && f.r.a === 0);
  /* the list stops at great-great-aunts and uncles, and at first cousins once removed */
  const near = ({ a, b }) => (b === 1 ? a <= 4 : a === 1 || (Math.min(a, b) === 2 && Math.abs(a - b) <= 1));
  const wide = all.filter((f) => !f.r.married && f.r.b > 0 && f.r.a > 0 && !(f.r.a === 1 && f.r.b === 1) && near(f.r));
  /* the line back to the earliest ancestor whose birth year is known */
  const far = direct.filter((f) => firstYear(PERSON(f.id))).sort((a, b) => firstYear(PERSON(a.id)) - firstYear(PERSON(b.id)))[0];
  const chain = []; if (far) for (let k = far.id; k; k = up.get(k).via) chain.unshift(k);
  const deepest = Math.max(0, ...direct.map((f) => f.r.a));
  const who = self ? esc(me.name) : `${["", "A child", "A grandchild", "A great-grandchild"][ME.d]} of ${esc(me.name)}`;
  const lead = direct.length ? `The book names ${direct.length} of your direct ancestors, going back ${deepest} generation${deepest > 1 ? "s" : ""}${far ? ` to ${pageLink(far.id)}, born about ${firstYear(PERSON(far.id))}` : ""}.` : "The book records no ancestors for this name.";
  /* each ancestor in the line with whoever they had that child with, or married */
  const beside = (k) => { const c = PERSON(chain[chain.indexOf(k) - 1]) || {}, o = String(c.father) === String(k) ? c.mother : String(c.mother) === String(k) ? c.father : null, p = o && PERSON(o);
    return p && !/^Unknown/.test(p.name) ? ` and ${pageLink(o)} <span>${esc(when(p))}</span>` : wed(k).map((n) => ` and ${esc(n)}`).join(""); };
  /* where they lived */
  const places = new Map(); direct.forEach((f) => { const x = E[PERSON(f.id).entry]; x.places.forEach((p) => places.set(p.id, p)); });
  /* pictures and lines that give the reader's own full name */
  const w = nameKey(me.name).split(" "), forms = [...new Set([w.join(" "), w[0] + " " + w[w.length - 1], nameKey(me.shortName || ""), { "1a": "beth glass", "1b": "chris glass", "1c": "kimberly glass" }[start] || "",
    ((me.name.match(/[“"]([^”"]+)[”"]/) || [])[1] ? nameKey(me.name.match(/[“"]([^”"]+)[”"]/)[1] + " " + w[w.length - 1]) : "")])].filter((f) => f.includes(" "));
  const has = (s) => { const t = " " + nameKey(s) + " "; return forms.some((f) => t.includes(" " + f + " ")); };
  const pics = self ? dedupe(Object.values(PIC).filter((p) => p.groups.length && has(plain(p.html)))) : [];
  const text = self ? index().text.filter((t) => has(t.t)).slice(0, 8) : [];
  const own = self && !me.virtual && E[me.entry];
  const further = []; for (let n = 4; n <= deepest; n++) if (gen(n).length) further.push(`<div class="ygen"><h3>${genName(n)}</h3><ul>${gen(n).map((f) => `<li>${pageLink(f.id)} <span>${esc(when(PERSON(f.id)))}</span></li>`).join("")}</ul></div>`);
  const groups = new Map(); wide.sort((a, b) => a.r.a + a.r.b - b.r.a - b.r.b || a.r.b - b.r.b).forEach((f) => { const k = f.r.text.replace(/your /, "").replace(/(aunt or uncle|uncle|aunt)$/, "aunts and uncles").replace(/(niece or nephew|nephew|niece)$/, "nieces and nephews").replace(/cousin(?=$|,)/, "cousins"); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f.id); });
  return { title: "Your family", html: `<div class="wrap youpage"><p class="role">Your family</p><h1 class="page">${who}</h1>
    <p class="ylead">${lead}</p>
    <p class="rel-me">${own ? `<a href="${link(own)}">Read your own page</a> · ` : ""}<a href="#/me">Not you?</a></p>
    ${block("Your line", chain.length > 1 ? `<ol class="yline"><li><b>${self ? "You" : esc(shortName(start))}</b></li>${chain.slice(self ? 1 : 0).filter((k) => !(!self && k === start)).map((k) => `<li>${pageLink(k)} <span>${esc(when(PERSON(k)))}</span>${beside(k)}</li>`).join("")}</ol>` : "")}
    ${self && wed(start).length ? block("Married to", `<p class="ylist">${wed(start).map((n) => `<span>${esc(n)}</span>`).join("")}</p>`) : ""}
    ${block("Closest to you", spouse.concat(sibs, kids).length ? cards(spouse.concat(sibs, kids)) : "")}
    ${block("Your parents", cards(gen(1), { sub: true }).replace('<div class="ycards"></div>', ""))}
    ${block("Your grandparents", cards(gen(2), { sub: true }).replace('<div class="ycards"></div>', ""))}
    ${block("Your great-grandparents", cards(gen(3), { sub: true }).replace('<div class="ycards"></div>', ""))}
    ${block("Further back", further.join(""))}
    ${block("Where your ancestors lived", places.size ? `${atlas(new Set(places.keys()))}<p class="ylist">${[...places.values()].sort((a, b) => a.name.localeCompare(b.name)).map((p) => `<a href="#/place/${p.id}">${esc(p.name)}</a>`).join("")}</p>` : "")}
    ${block("Aunts, uncles and cousins", [...groups].map(([k, ids]) => `<details class="ygroup"><summary>${esc(k[0].toUpperCase() + k.slice(1))} <small>${ids.length}</small></summary><p class="ylist">${ids.map(withSpouse).map((h) => `<span>${h}</span>`).join("")}</p></details>`).join(""))}
    ${block("Pictures that name you", pics.length ? grid(pics.slice(0, 24), "photos") : "")}
    ${block("Lines that name you", text.map((t) => `<a class="line quote" href="${link(t.x)}?at=${t.bi}"><span class="cap">${snip(t, w)}</span><span class="dates">${t.x.e.title}</span></a>`).join(""))}
  </div>${foot()}` };
}
