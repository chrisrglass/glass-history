/* Routes, transitions, scrolling and the reading stage. */
"use strict";
const main = $("#main"), REDUCED = matchMedia("(prefers-reduced-motion: reduce)");
history.scrollRestoration = "manual";
const current = () => {
  const [base, qs = ""] = (location.hash || "#/").split("?"), q = {};
  qs.split("&").forEach((kv) => { const n = kv.indexOf("="); if (n > 0) q[kv.slice(0, n)] = decodeURIComponent(kv.slice(n + 1)); });
  return { base: base === "#" ? "#/" : base, q };
};
let shown = null, byLink = false, byCard = null, pushedPic = false, homeText = "";
const scrolls = {};
const canMove = () => !REDUCED.matches && !!document.startViewTransition;

function screen(base) {
  const [, a = "", b0 = ""] = base.split("/"), b = decodeURIComponent(b0);
  if (a === "people") return b === "names" ? names() : LINES.includes(b) ? line(b) : people();
  if (a === "person") return E[b] ? profile(E[b]) : entryOfPerson(b) ? profile(entryOfPerson(b)) : people();
  if (a === "places") return placesPage();
  if (a === "place") return PL[b] ? place(PL[b]) : placesPage();
  if (a === "years") return ERA[b] ? era(ERA[b]) : years();
  if (a === "search") return search(b);
  if (a === "films") return filmsPage();
  if (a === "me") return mePage();
  if (a === "you") return youPage(b);
  if (a === "book") return book();
  if (a === "page") {
    const n = +b; if (n >= 764) return book(n < 766 ? "timeline" : n < 767 ? "sources" : n < 770 ? "credits" : "index");
    if (n === 6 || n === 7) return book("map"); if (n === 4 || n === 5) return book("tree"); if (!(n >= 8)) return book("");
    const p = B.parts.find((p) => p.divider && (p.divider.page === n || p.divider.page + 1 === n)); if (p) return line(p.id);
    const x = entryAtPage(n); return x ? profile(x) : book("");
  }
  return home();
}
const section = (base) => { const a = base.split("/")[1]; return a === "person" || a === "page" ? "people" : a === "place" ? "places" : a; };

function draw(base) {
  const v = screen(base), sec = section(base);
  main.innerHTML = v.html; main.className = v.cls || ""; document.body.dataset.at = sec || "home";
  document.title = v.title ? v.title + " · The Glass Family" : "The Glass Family";
  $$("#nav a").forEach((a) => (a.getAttribute("href") === "#/" + sec ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  shown = base; sharpen(); stage(); wire();
}
const settle = () => { const im = $(".opening .lead img, .placehead .lead img, .door img", main); return im && !im.complete ? Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 160))]) : Promise.resolve(); };
const inView = (n) => { const r = n.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };

function route() {
  const { base, q } = current(), fresh = byLink, card = byCard; byLink = false; byCard = null;
  if (base === shown) {
    if (q.pic) { if (!V.on) openPic(q.pic); } else if (V.on) { fade(() => { V.close(); if (q.at) arrive(q, true); }); } else if (q.at) arrive(q);
    return;
  }
  const y = fresh ? 0 : scrolls[base] || 0, start = shown == null, lead = $(".profile .lead img", main), was = ($(".profile", main) || { dataset: {} }).dataset.entry;
  const go = async () => { V.close(); draw(base); if (q.at) arrive(q, true); else scrollTo(0, y); if (q.pic) openPic(q.pic); await settle(); };
  if (start || !canMove()) return void go().then(() => start || focusTop());
  /* the picture that was touched grows into the profile it opens, and returns to its place on the way back */
  const a = card && $(".face img", card); if (a && inView(a)) a.style.viewTransitionName = "lead"; else if (lead && inView(lead)) lead.style.viewTransitionName = "lead";
  const t = document.startViewTransition(async () => {
    await go();
    const n = $(".profile .lead img", main), m = a && n ? n : !a && was ? $(`[data-entry="${was}"] .face img`, main) : null;
    if (m && inView(m)) { m.style.viewTransitionName = "lead"; t.finished.finally(() => (m.style.viewTransitionName = "")).catch(() => {}); }
  });
  t.ready.catch(() => {}); t.finished.catch(() => {}); t.updateCallbackDone.then(focusTop, () => {});
}
function focusTop() { const h = $("h1", main); if (h && !V.on && !current().q.at && !shown.startsWith("#/search")) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
function fade(fn) { if (!canMove()) return fn(); const t = document.startViewTransition(fn); t.ready.catch(() => {}); t.finished.catch(() => {}); }
function arrive(q, now) {
  const n = document.getElementById("b" + q.at); if (!n) return;
  const go = () => scrollTo({ top: n.getBoundingClientRect().top + scrollY - innerHeight * 0.3, behavior: now || REDUCED.matches ? "instant" : "smooth" });
  go(); n.classList.remove("lit"); void n.offsetWidth; n.classList.add("lit"); if (now) setTimeout(go, 200);
}

/* ---------- pictures ---------- */
function listHere() {
  const of = (s) => $$(s, main).map((b) => b.dataset.pic);
  if ($(".profile", main)) return uniq(of(".album [data-pic]"));
  const l = of(".placehead .lead [data-pic], .album [data-pic]"); return uniq(l.length ? l : of("[data-pic]"));
}
const openPic = (key, from) => V.open(listHere(), key, from);
function openFrom(key, from) {
  const p = PIC[key.replace(/\.\d+$/, "")]; if (!p) return;
  const im = from && (from.matches("img") ? from : $("img", from)), go = () => openPic(key, from);
  pushedPic = true; history.pushState({ pic: 1 }, "", current().base + "?pic=" + encodeURI(key));
  if (!canMove() || !im || !isPhoto(p) || !inView(im)) return fade(go);
  im.style.viewTransitionName = "pic";
  const t = document.startViewTransition(async () => {
    im.style.viewTransitionName = ""; go(); const n = $("#viewer .sheet img"); if (!n) return;
    $("#viewer .sheet").classList.remove("in"); n.style.viewTransitionName = "pic"; await Promise.race([n.decode().catch(() => {}), new Promise((r) => setTimeout(r, 220))]);
  });
  t.finished.finally(() => { const n = $("#viewer .sheet img"); if (n) n.style.viewTransitionName = ""; }).catch(() => {}); t.ready.catch(() => {});
}
function closePicture() { if (pushedPic) { pushedPic = false; history.back(); } else { history.replaceState(null, "", current().base); fade(() => V.close()); } }

/* load the full-size file only where the thumbnail is too small for the space it fills */
let io = null;
function sharpen(root = main) {
  if (!io || root === main) { if (io) io.disconnect(); io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); upgrade(e.target); } }), { rootMargin: "300px" }); }
  $$("img[data-large]", root).forEach((n) => io.observe(n));
}
function upgrade(n) {
  const r = n.getBoundingClientRect(), w = +n.getAttribute("width"), h = +n.getAttribute("height"); if (!r.width) return;
  const need = Math.max(r.width / w, getComputedStyle(n).objectFit === "cover" ? r.height / h : 0) * Math.min(2, devicePixelRatio || 1);
  if (need < (400 / Math.max(w, h)) * 1.25) return;
  /* the phone-sized copy, where it is wide enough for the space */
  const full = n.dataset.large, mw = (window.MID || {})[full];
  const mid = mw && need * w <= mw * 1.15 ? full.replace("/large/", "/").replace(/^img\//, "img/mid/").replace(/\.jpg$/, ".webp") : "";
  const big = new Image(), swap = () => { n.decoding = "sync"; n.src = big.src; };
  big.src = mid || full; big.decode().then(swap, () => {});
}

/* ---------- the stage: the pictures for the sentence being read ---------- */
let stageFn = null;
function stage() {
  stageFn = null; const st = $(".story.staged", main); if (!st) return;
  const hold = $(".hold", st), ps = $$("[data-stage]", st), pick = {}; let on = null;
  const put = (p) => {
    if (on) on.classList.remove("on"); on = p; p.classList.add("on");
    const keys = p.dataset.stage.split(" "), k = pick[p.id] || keys[0], it = PIC[k], m = first(it), n = it.archive ? it.groups.length : 0;
    const d = document.createElement("div"); d.className = "now " + (isPhoto(it) ? "photo" : "paper") + (m.h / m.w > 1.9 ? " long" : "");
    d.innerHTML = `<figure><button ${picAttr(it)} tabindex="-1" style="--w:${m.w}px;--ar:${(m.w / m.h).toFixed(4)}">${img(m, it.html, { eager: true })}</button><figcaption>${cap(it)}${n > 1 ? ` <span class="pg">1 of ${n}</span>` : ""}</figcaption></figure>
      ${keys.length > 1 ? `<div class="also">${keys.slice(0, 10).map((q) => `<button data-pick="${q}" tabindex="-1"${q === k ? ' class="sel"' : ""}><img src="${first(PIC[q]).thumb}" alt=""></button>`).join("")}</div>` : ""}`;
    const old = [...hold.children]; hold.append(d); sharpen(d);
    if (REDUCED.matches) old.forEach((o) => o.remove()); else { d.classList.add("come"); old.forEach((o) => { o.classList.add("go"); setTimeout(() => o.remove(), 420); }); }
  };
  st.addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (b && on) { pick[on.id] = b.dataset.pick; put(on); } });
  stageFn = () => {
    if (!hold.offsetParent) return; const y = innerHeight * 0.42; let best = ps[0];
    for (const p of ps) { if (p.getBoundingClientRect().top <= y) best = p; else break; }
    if (best && best !== on) put(best);
  };
  stageFn();
}

/* ---------- small wiring ---------- */
function wire() {
  const s = $(".search", main); if (s) {
    const inp = $("input", s), out = $(".results", s), atSearch = shown.startsWith("#/search"); let t;
    const run = () => { const h = results(inp.value); out.innerHTML = h; main.classList.toggle("finding", !!h); sharpen(out); };
    inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { if (!inp.isConnected) return; run(); if (atSearch) { history.replaceState(history.state, "", "#/search/" + encodeURIComponent(inp.value.trim())); shown = current().base; } else homeText = inp.value; }, 90); });
    if (!atSearch && homeText) inp.value = homeText;
    if (inp.value) run(); if (atSearch) inp.focus({ preventScroll: true });
  }
  $$(".lifemap[data-on]", main).forEach((m) => m.dataset.on.split(" ").forEach((id) => { const n = $(`[data-place="${id}"]`, m); if (n) { n.classList.add("on"); n.parentNode.append(n); } }));
  wireAtlas(main);
  wireLiving(main);
  $$(".mini[data-on]", main).forEach((m) => { const n = $(`[data-place="${m.dataset.on}"]`, m); if (n) { n.classList.add("on"); n.parentNode.append(n); } });
}

document.addEventListener("click", (e) => {
  const r = e.target.closest("sup.ref"); if (r) { const box = r.closest("[data-entry]"), x = box && E[box.dataset.entry]; if (x) openFrom(x.ch.id + ":" + r.dataset.refs.split(",")[0], r); return; }
  const p = e.target.closest("[data-pic]"); if (p) return openFrom(p.dataset.pic, p);
  const a = e.target.closest("a[href^='#']"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const h = a.getAttribute("href"), how = REDUCED.matches ? "instant" : "smooth";
  if (a.dataset.goto) { e.preventDefault(); return $("#" + a.dataset.goto).scrollIntoView({ behavior: how }); }
  if (!h.startsWith("#/")) { e.preventDefault(); const n = $(h); if (n) scrollTo({ top: n.getBoundingClientRect().top + scrollY - $("#bar").offsetHeight - 24, behavior: how }); return; }
  if (h === "#/") homeText = "";
  if (current().base === h && !current().q.pic) { e.preventDefault(); return scrollTo({ top: 0, behavior: how }); }
  byLink = true; byCard = a.matches("[data-entry]") ? a : null;
  if (V.on) pushedPic = false;
});
document.addEventListener("keydown", (e) => {
  if (e.target.matches("sup.ref") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.click(); }
  if (e.key === "/" && !V.on && !e.target.matches("input")) { e.preventDefault(); const i = $(".search input", main); if (i) i.focus(); else location.hash = "#/search"; }
});
const hot = (e) => { const n = e.target.closest("[data-place]"); $$("[data-place].hot", main).forEach((q) => q.classList.remove("hot")); if (n) $$(`[data-place="${n.dataset.place}"]`, main).forEach((q) => q.classList.add("hot")); };
main.addEventListener("pointerover", hot); main.addEventListener("focusin", hot);
document.addEventListener("toggle", (e) => { if (e.target.open) sharpen(e.target); }, true);
let tick = false;
addEventListener("scroll", () => {
  if (!V.on && current().base === shown) scrolls[shown] = scrollY;
  if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; if (stageFn) stageFn(); document.body.classList.toggle("scrolled", scrollY > 8); }); }
}, { passive: true });
addEventListener("resize", () => stageFn && stageFn());
addEventListener("popstate", () => { pushedPic = !!(history.state && history.state.pic); if (current().base === shown) route(); });
addEventListener("hashchange", () => { if (current().base !== shown || ((current().q.at || current().q.pic) && !V.on)) route(); });
route();
