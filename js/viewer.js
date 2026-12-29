/* The picture viewer: dark, full screen, one picture at a time. Pinch, wheel, double tap and drag;
   long clippings open at reading size and scroll down. */
"use strict";
const V = (() => {
  const box = $("#viewer");
  let list = [], i = 0, S = null, opener = null, g = null, moved = false, lastTap = 0;
  const ptr = new Map();

  const slides = (keys) => keys.flatMap((k) => { const p = PIC[k]; if (!p) return []; return p.archive && p.groups.length > 1 ? p.groups.map((_, n) => ({ p, n })) : [{ p, n: null }]; });
  const keyOf = (s) => s.p.key + (s.n ? "." + s.n : "");

  function shell() {
    box.innerHTML = `<div class="vtop"><span class="count" aria-live="polite"></span><span class="tools"><button data-v="read"></button><button data-v="out" aria-label="Smaller">−</button><button data-v="in" aria-label="Larger">+</button><button data-v="close" class="x">Close</button></span></div>
      <div class="field" tabindex="-1"><div class="sheet"></div></div>
      <button class="arrow l" data-v="prev" aria-label="Previous picture"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg></button><button class="arrow r" data-v="next" aria-label="Next picture"><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg></button>
      <div class="vcap"><p class="c"></p><p class="where"></p></div>`;
  }
  const field = () => $(".field", box), sheet = () => $(".sheet", box);

  function open(keys, key, from) {
    list = slides(keys); i = list.findIndex((s) => keyOf(s) === key);
    if (i < 0) { const base = key.replace(/\.\d+$/, ""), p = PIC[base]; if (!p) return false; list = slides(p.ch ? Object.values(PIC).filter((q) => q.ch === p.ch).map((q) => q.key) : [base]); i = Math.max(0, list.findIndex((s) => keyOf(s) === key)); }
    opener = from || null;
    shell(); box.hidden = false; document.documentElement.classList.add("viewing"); $("#main").inert = true; $("#bar").inert = true;
    draw(); field().focus({ preventScroll: true }); return true;
  }
  function close() {
    if (box.hidden) return;
    const s = list[i]; box.hidden = true; box.innerHTML = ""; S = null; ptr.clear();
    document.documentElement.classList.remove("viewing"); $("#main").inert = false; $("#bar").inert = false;
    const back = opener && opener.isConnected ? opener : s && $(`#main [data-pic="${s.p.key}"]`); if (back) back.focus({ preventScroll: true });
  }

  function compose(s) {
    const groups = s.n != null ? [s.p.groups[s.n]] : s.p.groups, GAP = 28, SEP = 90;
    let y = 0, W = 0; const parts = [];
    groups.forEach((gr, gi) => {
      if (gi) { parts.push({ sep: y }); y += SEP; }
      let x = 0, h = 0; gr.forEach((m) => { parts.push({ m, x, y }); x += m.w + GAP; h = Math.max(h, m.h); });
      W = Math.max(W, x - GAP); y += h;
    });
    return { parts, W, H: y };
  }
  function draw(dir = 0) {
    const s = list[i]; if (!s) return;
    const p = s.p, el = sheet(), c = p.groups.length ? compose(s) : null;
    el.className = "sheet"; void el.offsetWidth; el.classList.add(dir > 0 ? "fr" : dir < 0 ? "fl" : "in");
    if (c) {
      el.style.width = c.W + "px"; el.style.height = c.H + "px";
      el.innerHTML = c.parts.map((q) => q.m ? `<img src="${q.m.large}" style="left:${q.x}px;top:${q.y}px;width:${q.m.w}px;height:${q.m.h}px;background-image:url('${q.m.thumb}')" alt="${attr(p.html)}" draggable="false">` : `<span class="cont" style="top:${q.sep}px;width:${c.W}px">continued</span>`).join("");
    } else { el.style.width = "560px"; el.style.height = "300px"; el.innerHTML = `<div class="onlytext"><p>${cap(p)}</p><small>Listed in the book, not shown</small></div>`; }
    $(".count", box).textContent = list.length > 1 ? `${i + 1} of ${list.length}` : "";
    $(".c", box).innerHTML = (c ? cap(p) : "") + (s.n != null ? ` <span class="pg">${s.n + 1} of ${p.groups.length}</span>` : "") + (p.extra ? ` <span class="pg">Added from the archive</span>` : "");
    const cite = (CITED[p.key] || [])[0], x = cite ? E[cite.entry] : p.entry ? E[p.entry] : p.ch && !p.ch.shared ? E[p.ch.entries[0].id] : null, here = current().base;
    $(".where", box).innerHTML = x ? (here === link(x) ? (cite ? `<a href="${link(x)}?at=${cite.bi}">Go to this in the text</a>` : "") : `<a href="${link(x)}${cite ? "?at=" + cite.bi : ""}">${x.e.title}</a>`) : p.part ? `<a href="#/people/${p.part}">${PART[p.part].title}</a>` : "";
    $(".arrow.l", box).disabled = i === 0; $(".arrow.r", box).disabled = i === list.length - 1;
    S = { W: c ? c.W : 560, H: c ? c.H : 300, k: 1, x: 0, y: 0, paper: c && !isPhoto(p), text: !c };
    fit();
    [i + 1, i - 1].forEach((n) => { const q = list[n]; if (q && q.p.groups.length) (q.n != null ? q.p.groups[q.n] : q.p.groups[0]).slice(0, 2).forEach((m) => { new Image().src = m.large; }); });
  }
  const size = () => { const r = field().getBoundingClientRect(); return { w: r.width, h: r.height, l: r.left, t: r.top }; };
  function scales() {
    const f = size(), pad = f.w > 700 ? 76 : 0;
    const whole = Math.min(1, (f.w - pad * 2) / S.W, (f.h - 8) / S.H);
    const read = Math.max(whole, Math.min(1, (f.w - Math.max(pad * 2, 16)) / S.W, Math.max(900 / S.W, 0.6)));   /* one page or column, wide enough to read */
    return { whole, read };
  }
  function fit() {
    const z = scales(), f = size();
    /* newsprint too small to read whole opens at reading size, from the top */
    if (S.paper && z.read > z.whole * 1.35 && z.whole * S.W < Math.min(520, f.w * 0.8)) { S.k = z.read; S.x = 0; S.y = 12; }
    else { S.k = z.whole; S.x = S.y = 0; }
    apply();
  }
  function hold() {
    const f = size(), w = S.W * S.k, h = S.H * S.k;
    S.x = w <= f.w ? (f.w - w) / 2 : Math.min(12, Math.max(f.w - w - 12, S.x));
    S.y = h <= f.h ? (f.h - h) / 2 : Math.min(12, Math.max(f.h - h - 12, S.y));
  }
  function apply(anim) {
    hold(); const el = sheet(); el.classList.toggle("glide", !!anim); el.style.transform = `translate(${S.x}px,${S.y}px) scale(${S.k})`;
    const z = scales(), r = $('[data-v="read"]', box), whole = S.k <= z.whole + 0.005;
    $('[data-v="in"]', box).disabled = S.k >= 0.995; $('[data-v="out"]', box).disabled = whole;
    r.hidden = S.text || z.whole >= 0.9; r.textContent = whole ? (S.paper ? "Read" : "Closer") : "Whole";
    field().classList.toggle("big", !whole);
  }
  function zoom(k, cx, cy, anim) { const z = scales(); k = Math.max(z.whole, Math.min(1, k)); const q = k / S.k; S.x = cx - (cx - S.x) * q; S.y = cy - (cy - S.y) * q; S.k = k; apply(anim); }
  const mid = () => { const f = size(); return [f.w / 2, f.h / 2]; };
  function toggle(cx, cy) {
    const z = scales(); if (S.k > z.whole + 0.005) { S.k = z.whole; return apply(true); }
    if (cx == null && S.paper) { S.k = z.read; S.x = 0; S.y = 12; return apply(true); }
    if (cx == null) [cx, cy] = mid(); zoom(Math.max(z.whole * 2.2, z.read), cx, cy, true);
  }
  function go(d) { const n = i + d; if (n < 0 || n >= list.length) return; i = n; draw(d); history.replaceState(history.state, "", current().base + "?pic=" + keyOf(list[i])); }
  const leave = () => closePicture();

  box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-v]"); if (!b) return; const a = b.dataset.v;
    if (a === "close") leave(); else if (a === "prev") go(-1); else if (a === "next") go(1);
    else if (a === "read") toggle(); else zoom(S.k * (a === "in" ? 1.5 : 1 / 1.5), ...mid(), true);
  });
  const rel = (e) => { const f = size(); return [e.clientX - f.l, e.clientY - f.t]; };
  box.addEventListener("wheel", (e) => {
    if (!S || !e.target.closest(".field")) return; e.preventDefault(); const f = size();
    if (e.ctrlKey || e.metaKey) return zoom(S.k * Math.exp(-e.deltaY * 0.01), ...rel(e));
    if (S.H * S.k > f.h + 1 || S.W * S.k > f.w + 1) { S.x -= e.deltaX; S.y -= e.deltaY; apply(); }
    else if (e.deltaY < 0) zoom(S.k * Math.exp(-e.deltaY * 0.004), ...rel(e));
  }, { passive: false });
  box.addEventListener("pointerdown", (e) => {
    if (!S || !e.target.closest(".field") || e.button) return; field().setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.size === 1) { moved = false; g = { x: e.clientX, y: e.clientY, sx: S.x, sy: S.y }; }
    if (ptr.size === 2) { const [a, b] = [...ptr.values()]; g = { multi: true, d: Math.hypot(a[0] - b[0], a[1] - b[1]), k: S.k }; moved = true; }
  });
  box.addEventListener("pointermove", (e) => {
    if (!S || !ptr.has(e.pointerId) || !g) return; ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], f = size(); return zoom(g.k * Math.hypot(a[0] - b[0], a[1] - b[1]) / g.d, (a[0] + b[0]) / 2 - f.l, (a[1] + b[1]) / 2 - f.t); }
    if (g.multi) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.hypot(dx, dy) > 6) moved = true; if (!moved) return;
    const f = size(), over = S.W * S.k > f.w + 1;
    S.y = g.sy + dy; S.x = g.sx + (over ? dx : 0); apply();
    if (!over && Math.abs(dx) > Math.abs(dy)) sheet().style.transform = `translate(${S.x + dx * 0.6}px,${S.y}px) scale(${S.k})`;
  });
  const up = (e) => {
    if (!S || !ptr.has(e.pointerId)) return; ptr.delete(e.pointerId); if (ptr.size) return; if (!g || g.multi) { g = null; return; }
    const dx = e.clientX - g.x, dy = e.clientY - g.y, f = size(), over = S.W * S.k > f.w + 1, tall = S.H * S.k > f.h + 1; g = null;
    if (e.type === "pointercancel") return apply(true);
    if (!over && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4 && list[i + (dx < 0 ? 1 : -1)]) return go(dx < 0 ? 1 : -1);
    if (!over && !tall && dy > 110 && dy > Math.abs(dx) * 1.4 && e.pointerType === "touch") return leave();
    if (!moved && !S.text) {
      const [px, py] = rel(e), out = px < S.x || px > S.x + S.W * S.k || py < S.y || py > S.y + S.H * S.k;
      if (e.pointerType === "mouse") return out ? leave() : toggle(px, py);
      const now = Date.now(); if (now - lastTap < 320) { lastTap = 0; return toggle(px, py); } lastTap = now;
    }
    if (moved) apply(true);
  };
  box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
  addEventListener("keydown", (e) => {
    if (box.hidden) return; const k = e.key;
    if (k === "Escape") leave(); else if (k === "ArrowRight") go(1); else if (k === "ArrowLeft") go(-1);
    else if (k === "ArrowDown" || k === "ArrowUp") { S.y += k === "ArrowDown" ? -110 : 110; apply(true); }
    else if (k === "+" || k === "=") zoom(S.k * 1.5, ...mid(), true); else if (k === "-") zoom(S.k / 1.5, ...mid(), true); else if (k === "0") zoom(0, ...mid(), true);
    else if (k === "Tab") { const b = $$("button:not([disabled]):not([hidden]),a[href]", box), n = b.indexOf(document.activeElement); if (b.length) b[(n + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); }
    else return; e.preventDefault();
  });
  addEventListener("resize", () => { if (S) fit(); });
  return { open, close, get on() { return !box.hidden; } };
})();
