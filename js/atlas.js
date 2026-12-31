/* The Places page: one map that zooms from the whole route down to Texas. */
/* The book draws Texas as an enlarged inset in the same projection, so its coordinates convert exactly to the national map's. */
const TX = (() => { const s = (1400 / 38.4) / 79, ox = 7.9 * 1400 / 38.4, oy = 11.1 * (1400 / 38.4) / Math.cos(36 * Math.PI / 180);
  return { s, ox, oy, to: (p) => ({ x: ox + (p.x - 56) * s, y: oy + (p.y - 56) * s }), css: `translate(${ox} ${oy}) scale(${s}) translate(-56 -56)` }; })();
const WHOLE = { x: 300, y: 28, w: 1084, h: 682 };
let VIEW = null;                              /* remembered while the reader visits a place and comes back */

function atlas(only) {
  const M = maps(), P = Object.values(PL);
  const parse = (s) => new DOMParser().parseFromString(s.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '), "image/svg+xml").documentElement;
  const inner = (svg, sel) => [...parse(svg).querySelectorAll(sel)].map((n) => n.outerHTML.replace(/ xmlns="[^"]*"/, "")).join("");
  const at = (p) => (M.at[p.id] ? (p.inset ? TX.to(M.at[p.id]) : M.at[p.id]) : null);
  const austin = P.find((p) => p.id === "austin"), hub = austin && at(austin);
  /* routes from out of state stop at a general "Texas" point; bring them to Austin */
  const outer = inner(M.usa, "path.route").replace(/408(\.3)?[ ,]594(\.9)?/g, hub.x.toFixed(1) + "," + hub.y.toFixed(1));
  const roads = (s) => s.replace(/<path [^>]*?stroke="(#[0-9a-f]+)"[^>]*>(<\/path>)?/gi, (m, c) => { const l = LINES.find((k) => PART[k].color === c); if (!l) return m;
    return m.replace("<path ", `<path data-line="${l}" `) + m.replace('class="route"', `class="reach" data-line="${l}"`); });
  const marks = P.filter((p) => !p.origin && at(p) && (!only || only.has(p.id))).map((p) => { const d = at(p), a = p.id === "austin", c = M.at[p.id].open ? "#fff" : a ? "#1d1a16" : p.color;
    return `<a href="#/place/${p.id}" class="mark${p.inset ? " in-tx" : ""}" data-place="${p.id}" data-line="${p.line}"${p.id === "galveston" ? ' data-also="dittmar"' : ""} data-x="${d.x}" data-y="${d.y}" aria-label="${esc(p.name)}"><circle class="hit" r="13"/><circle class="dot" r="${a ? 6.5 : 4.5}" fill="${c}" stroke="${a ? c : p.color}"/><text>${esc(p.name)}</text></a>`; }).join("");
  return `<div class="atlas"${only ? " data-own" : ""}><div class="zoom"><button data-view="all">Everywhere</button><button data-view="tx">Texas</button><span><button data-zoom="0.6667" aria-label="Zoom in">+</button><button data-zoom="1.5" aria-label="Zoom out">−</button></span></div>
    ${only ? "" : legend()}<svg class="map all" role="group" aria-label="Map of the places in the family’s records">${inner(M.usa, "path.land")}${only ? "" : `${roads(outer)}<g transform="${TX.css}">${roads(inner(M.texas, "path.route"))}</g>`}${marks}</svg></div>`;
}

/* the roads are drawn in the color of the family line that took them */
const legend = () => `<ul class="legend" aria-label="Color of each family’s path">${LINES.map((l) => `<li style="--c:${PART[l].color}" data-line="${l}"><button type="button" aria-pressed="false">${PART[l].title.replace(/^The | line$/g, "")}</button></li>`).join("")}</ul>`;

function wireAtlas(root) {
  const box = root.querySelector(".atlas"); if (!box) return;
  const svg = box.querySelector("svg"), marks = [...svg.querySelectorAll(".mark")];
  const pos = (m) => ({ x: +m.dataset.x, y: +m.dataset.y });
  const tx = marks.filter((m) => m.classList.contains("in-tx")).map(pos);
  if (!tx.length) tx.push({ x: 381, y: 607 });
  const xs = tx.map((p) => p.x), ys = tx.map((p) => p.y);
  const TEXAS = { x: Math.min(...xs) - 26, y: Math.min(...ys) - 16, w: Math.max(...xs) - Math.min(...xs) + 52, h: Math.max(...ys) - Math.min(...ys) + 32 };
  let v, scale = 1;                          /* v: centre and width in map units; scale: map units per screen pixel */
  const size = () => ({ W: svg.clientWidth || 600, H: svg.clientHeight || 400 });
  const fit = (r) => { const { W, H } = size(); return { cx: r.x + r.w / 2, cy: r.y + r.h / 2, w: Math.max(r.w, r.h * W / H) }; };
  const full = () => fit(WHOLE);
  function draw() {
    const { W, H } = size(), max = full().w;
    v.w = Math.min(max, Math.max(60, v.w)); v.cx = Math.min(1384, Math.max(300, v.cx)); v.cy = Math.min(710, Math.max(28, v.cy));
    if (v.w >= max * 0.999) Object.assign(v, full());
    scale = v.w / W; if (!box.hasAttribute("data-own")) VIEW = { ...v };
    svg.setAttribute("viewBox", `${v.cx - v.w / 2} ${v.cy - H * scale / 2} ${v.w} ${H * scale}`);
    box.classList.toggle("near", v.w < max * 0.999);
    const t = fit(TEXAS);
    box.querySelector('[data-view="all"]').setAttribute("aria-pressed", v.w >= max * 0.999);
    box.querySelector('[data-view="tx"]').setAttribute("aria-pressed", Math.abs(v.w - t.w) < 1 && Math.abs(v.cx - t.cx) < 1);
    labels(W, H);
  }
  /* each name takes the first side of its dot that is free; if none is, it waits until the reader zooms in */
  function labels(W, H) {
    const small = W < 500, taken = [], x0 = v.cx - v.w / 2, y0 = v.cy - H * scale / 2;
    const spot = (m) => ({ x: (+m.dataset.x - x0) / scale, y: (+m.dataset.y - y0) / scale });
    const order = [...marks].sort((a, b) => (b.dataset.place === "austin") - (a.dataset.place === "austin"));
    order.forEach((m) => { const p = spot(m); m.setAttribute("transform", `translate(${m.dataset.x} ${m.dataset.y}) scale(${scale})`); taken.push([p.x - 5, p.y - 5, p.x + 5, p.y + 5]); });
    order.forEach((m) => {
      const t = m.querySelector("text"), a = m.dataset.place === "austin", p = spot(m);
      t.style.fontSize = (a ? (small ? 17 : 21) : small ? 12.5 : 15) + "px"; m.classList.remove("quiet");
      const w = t.getComputedTextLength(), h = a ? (small ? 17 : 20) : small ? 12 : 15;
      const tries = [[9, h * 0.35, "start", 9, -h / 2], [-9, h * 0.35, "end", -9 - w, -h / 2], [0, -10, "middle", -w / 2, -10 - h * 0.8], [0, h + 6, "middle", -w / 2, 7]];
      const free = tries.find(([, , , bx, by]) => { const r = [p.x + bx, p.y + by, p.x + bx + w, p.y + by + h];
        return r[0] >= 2 && r[2] <= W - 2 && r[1] >= 2 && r[3] <= H - 2 && !taken.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]); });
      /* Austin is where the roads end, so it is always named */
      const inside = tries.find(([, , , bx, by]) => p.x + bx >= 2 && p.x + bx + w <= W - 2 && p.y + by >= 2 && p.y + by + h <= H - 2);
      const [dx, dy, anchor, bx, by] = free || (a && inside) || tries[0];
      t.setAttribute("x", dx); t.setAttribute("y", dy); t.setAttribute("text-anchor", anchor);
      if (free || a) taken.push([p.x + bx, p.y + by, p.x + bx + w, p.y + by + h]); else m.classList.add("quiet");
    });
  }
  let anim = 0;
  function go(to) {
    cancelAnimationFrame(anim);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v = to; return draw(); }
    const from = { ...v }, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 420), e = 1 - Math.pow(1 - k, 3);
      v = { cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e, w: from.w * Math.pow(to.w / from.w, e) };
      draw(); if (k < 1 && svg.isConnected) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  const point = (x, y) => { const r = svg.getBoundingClientRect(); return { x: v.cx + (x - r.left - r.width / 2) * scale, y: v.cy + (y - r.top - r.height / 2) * scale }; };
  const zoomAt = (f, x, y) => { const p = point(x, y), w = Math.min(full().w, Math.max(60, v.w * f)), k = w / v.w; return { cx: p.x + (v.cx - p.x) * k, cy: p.y + (v.cy - p.y) * k, w }; };
  const middle = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  const held = new Map(); let moved = 0;
  svg.addEventListener("pointerdown", (e) => { if (!held.size) moved = 0; held.set(e.pointerId, { x: e.clientX, y: e.clientY }); cancelAnimationFrame(anim); });
  svg.addEventListener("pointermove", (e) => {
    const was = held.get(e.pointerId); if (!was) return;
    const now = { x: e.clientX, y: e.clientY }, other = [...held].find(([id]) => id !== e.pointerId);
    moved += Math.abs(now.x - was.x) + Math.abs(now.y - was.y);
    if (moved > 6 && !svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
    if (other) { const o = other[1], d0 = Math.hypot(was.x - o.x, was.y - o.y), d1 = Math.hypot(now.x - o.x, now.y - o.y);
      if (d0 && d1) v = zoomAt(d0 / d1, (now.x + o.x) / 2, (now.y + o.y) / 2); moved += 10; }
    v.cx -= (now.x - was.x) * scale / held.size; v.cy -= (now.y - was.y) * scale / held.size;
    held.set(e.pointerId, now); draw();
  });
  ["pointerup", "pointercancel"].forEach((t) => svg.addEventListener(t, (e) => held.delete(e.pointerId)));
  /* a pinch on a trackpad zooms; ordinary scrolling still moves the page */
  svg.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); cancelAnimationFrame(anim); v = zoomAt(Math.exp(e.deltaY * 0.01), e.clientX, e.clientY); draw(); }, { passive: false });
  svg.addEventListener("dblclick", (e) => { if (!e.target.closest(".mark")) go(zoomAt(0.5, e.clientX, e.clientY)); });
  svg.addEventListener("dragstart", (e) => e.preventDefault());
  svg.addEventListener("click", (e) => {
    if (moved > 6) { e.preventDefault(); e.stopPropagation(); return; }
    /* from far out, the Texas dots are too close to pick between: go to Texas first */
    const m = e.target.closest(".mark");
    if (m && m.classList.contains("in-tx") && v.w > fit(TEXAS).w * 1.8 && e.detail) { e.preventDefault(); e.stopPropagation(); go(fit(TEXAS)); }
  });
  box.querySelector(".zoom").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
    go(b.dataset.view ? (b.dataset.view === "tx" ? fit(TEXAS) : full()) : zoomAt(+b.dataset.zoom, ...middle())); });

  v = VIEW && !box.hasAttribute("data-own") ? { ...VIEW } : full(); draw();
  if (window.ResizeObserver) { let last = svg.clientWidth; const ro = new ResizeObserver(() => { if (!svg.isConnected) return ro.disconnect(); if (svg.clientWidth !== last) { last = svg.clientWidth; draw(); } }); ro.observe(svg); }
  if (document.fonts) document.fonts.ready.then(() => svg.isConnected && draw());
  wireSolo(box);
}

/* show one family's line alone: hover or focus to look, tap (or Enter) to hold */
function wireSolo(box) {
  if (!box.querySelector(".legend")) return;
  const all = [...box.querySelectorAll("[data-line]")];
  let held = null, touch = false;
  const show = (line) => {
    all.forEach((n) => n.classList.toggle("off", !!line && n.dataset.line !== "family" && n.dataset.line !== line && n.dataset.also !== line));
    box.querySelectorAll(".legend li").forEach((li) => li.firstElementChild.setAttribute("aria-pressed", li.dataset.line === held));
  };
  const lineOf = (t) => t.closest && t.closest(".legend li, path[data-line]");
  box.addEventListener("pointerover", (e) => { const n = lineOf(e.target); if (n && e.pointerType === "mouse") show(n.dataset.line); });
  box.addEventListener("pointerout", (e) => { if (lineOf(e.target) && e.pointerType === "mouse") show(held); });
  box.addEventListener("focusin", (e) => { const n = lineOf(e.target); if (n && e.target.matches(":focus-visible")) show(n.dataset.line); });
  box.addEventListener("focusout", (e) => { if (lineOf(e.target)) show(held); });
  box.addEventListener("pointerdown", (e) => { touch = e.pointerType !== "mouse"; });
  box.addEventListener("click", (e) => {
    const n = lineOf(e.target), keys = !e.detail;
    if (n && (touch || keys)) { held = held === n.dataset.line ? null : n.dataset.line; show(held); }
    else if (!n && held && e.target.closest("svg") && !e.target.closest(".mark")) { held = null; show(); }
  });
  box.addEventListener("keydown", (e) => { if (e.key === "Escape") { held = null; show(); } });
}
