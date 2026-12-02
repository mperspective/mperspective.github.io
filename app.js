// MPerspective — content + behaviour (gallery = best, white-framed Instagram edits)
const CATS = {
  travel:  new Set(["o007","o008","o082","o084","o087","o091","o092","o093","o099","o106","o108",
                    "e19","e21","e22","e25","e26","e27","e30","e31","e32","e34","e35","e37","e38","e40","e42","e44","e46","e49","e239","e240","e292"]),
  people:  new Set(["e90","e118","e121","e141","e191","o019","e42","e46","e5","e7","e12","e13","e15"]),
  animals: new Set(["o019","e197","e200","e201","e202","e207","e209","e210","e83"]),
  spaces:  new Set(["e4","e8","e52","e59","e288","e102","e178","e181","e186","e187","e188","e189","e190","e192","e193","e194","e195",
                    "e25","e26","e27","e30","e31","e32","e34","e35","e239","e240","o082","o091","o092","o093","o099","e139","e144"]),
  closeups: new Set(["o012","e99","e106","e130","o037","e132","e135","o077","e146","o045","e287","e194","o049"]),
  nature:  new Set(["e69","e72","e75","e80","e81","e82","e83","e87","e88","e89","e108","e111","e114","e122","e124",
                    "e125","e126","o036","e163","e166","e169","e183","e199","e203","e204","e205","e206","o072","o074","e78"]),
};
const HOME_EXCL = new Set(["e197","e201","e202","e207","e209","e210","e186","e187","e188","e189","e190","e195"]);
const inCat = (id, c) => c === "home" ? !CATS.travel.has(id) && !CATS.closeups.has(id) && !HOME_EXCL.has(id) : CATS[c].has(id);
const CAT_ORDER = ["travel","home","people","animals","spaces","nature","closeups"];
const CAT_LABEL = { travel: "Travel", home: "Ljubljana & Slovenia", people: "People", animals: "Dogs & animals", spaces: "Interiors & architecture", nature: "Nature", closeups: "Close-ups & details" };
const TITLES = {"e141":"Cyclist in the fog","e207":"The good girl","e118":"The parasol","e90":"Two on the hill","e187":"The quiet room","e26":"Ciudad de las Artes",
  "e177":"Through the circle","e201":"First winter","e42":"Footsteps, Valencia","e78":"Window in the rock","e121":"Doorway","e166":"Last light"};
const HERO = [["e141","Ljubljana · October 2026"],["e26","Valencia · November 2026"],["e207","Ljubljana · November 2026"],["e187","Slovenia · October 2026"],["e175","Ljubljana · October 2026"]];
const PLACE = {"e141":"Ljubljana","e207":"Ljubljana","e118":"Slovenia","e90":"Slovenian hills","e187":"Slovenia","e26":"Valencia","e177":"Ljubljana","e201":"Slovenia","e42":"Valencia","e78":"Slovenian Alps","e121":"Slovenia","e166":"Slovenia"};
const SELECTED = ["e141","e207","e118","e90","e187","e26","e177","e201","e42","e78","e121","e166"];
const GROW = {
  first: { title: "Day one", sub: "22 August 2026 · Florence", cover: ["f1","f2","f3","f4"],
           all: ["f1","f2","f3","f4","f5","f6","f7","f8","f9","f10","f11","f12","f13","f14","f15"],
           text: "The first afternoon with the camera. Everything orange, everyone in the middle of the frame, horizons leaning. I loved every one of them." },
  now:   { title: "Three months later", sub: "October – November 2026 · Ljubljana, Valencia", cover: ["e141","e207","e187","e26"],
           all: ["e141","e207","e187","e26","e201","e42","e177","e175","e166","e186","e191","e192","e239","e19","e121","e118"],
           text: "Softer colour, quieter edits, and I wait for the light instead of chasing it. Fog, night, people, dogs and rooms with a story." },
};
const LACALMA_ALL = ["lc1","lc2","lc3","lc4","lc5","lc6","lc7","lc8","lc9"];
GROW.lacalma = { kicker: "Project", title: "La Calma", sub: "Beauty salon · Ljubljana · 18 November 2026", all: LACALMA_ALL };
GROW.first.kicker = GROW.now.kicker = "How I grew";
const MONTH_FULL = { "2026-08":"August 2026", "2026-09":"September 2026", "2026-10":"October 2026", "2026-11":"November 2026" };

const $ = (s, el = document) => el.querySelector(s);
const big = id => `img2/${id}.jpg?v=${window.VER||""}`, small = id => `img2/t/${id}.jpg?v=${window.VER||""}`;
const META = Object.fromEntries(PHOTOS.map(p => [p[0], { date: p[1], r: p[2] }]));
const dateOf = id => META[id]?.date || (id.startsWith("f") ? "2026-08-22" : id.startsWith("lc") ? "2026-11-18" : "");
const ratioOf = id => META[id]?.r || RATIO[id] || 0.8;
const monthOf = id => MONTH_FULL[dateOf(id).slice(0,7)] || "";

function fig(id, cls = "", title = "") {
  return `<figure class="ph ${cls}" data-id="${id}"><img src="${small(id)}" loading="lazy" alt="Photograph, ${monthOf(id)}">${title ? `<div class="ttl">${title}</div>` : ""}</figure>`;
}
// justified rows: each tile grows in proportion to its aspect ratio, rows stay one height
function justified(ids) {
  return ids.map(id => { const r = ratioOf(id);
    return `<figure class="ph jt" data-id="${id}" style="--r:${r}"><i style="padding-bottom:${(100 / r).toFixed(2)}%"></i><img src="${small(id)}" loading="lazy" alt="Photograph, ${monthOf(id)}"></figure>`;
  }).join("") + `<span class="jt-fill"></span>`;
}
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -5% 0px" });
const watch = root => root.querySelectorAll(".reveal:not(.in), .ph:not(.in)").forEach(el => io.observe(el));

function render() {
  $("#lacalma-frames").innerHTML = LACALMA_ALL.slice(0, 3).map(id => fig(id)).join("");
  $("#lacalma-more").textContent = `Open all ${LACALMA_ALL.length} photos`;
  $("#filters").innerHTML = CAT_ORDER.map((c, i) => `<button class="${i === 0 ? "on" : ""}" data-m="${c}">${CAT_LABEL[c]} <span>${PHOTOS.filter(p => inCat(p[0], c)).length}</span></button>`).join("");
  $("#count").textContent = PHOTOS.length;
  drawArchive("travel");
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
    drawArchive(b.dataset.m);
  });
}
function drawArchive(m) {
  const ids = PHOTOS.filter(p => inCat(p[0], m)).map(p => p[0]).reverse();
  const g = $("#archive-grid");
  g.innerHTML = justified(ids);
  watch(g);
}

// sheet: a full-screen grid of more photos (How I grew)
function openSheet(k) {
  const g = GROW[k];
  $("#sheet-kicker").textContent = g.kicker || "";
  $("#sheet-title").textContent = g.title;
  $("#sheet-sub").textContent = g.sub;
  $("#sheet-grid").innerHTML = justified(g.all);
  $("#sheet-grid").querySelectorAll(".ph").forEach(f => f.classList.add("in"));
  $("#sheet").hidden = false; document.body.style.overflow = "hidden";
  $("#sheet").scrollTop = 0;
}
function closeSheet() { $("#sheet").hidden = true; if ($("#lb").hidden) document.body.style.overflow = ""; }

// cards jump to a category in the gallery
document.addEventListener("click", e => {
  const a = e.target.closest("[data-filter]"); if (!a) return;
  const m = a.dataset.filter === "all" ? "travel" : a.dataset.filter;
  const b = document.querySelector(`#filters button[data-m="${m}"]`); if (b) b.click();
});
// project tabs
document.addEventListener("click", e => {
  const t = e.target.closest("[data-tab]"); if (!t) return;
  document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("on", x === t));
  document.querySelectorAll(".tab-panel").forEach(p => p.hidden = p.id !== t.dataset.tab);
});

// lightbox
let order = [], idx = 0;
function openLb(id, scope) {
  order = [...scope.querySelectorAll(".ph")].map(f => f.dataset.id);
  idx = Math.max(0, order.indexOf(id)); showLb();
  $("#lb").hidden = false; document.body.style.overflow = "hidden";
}
function showLb() {
  const id = order[idx];
  $("#lb-img").src = big(id);
  $("#lb-cap").textContent = `${idx + 1} / ${order.length} · ${monthOf(id)} · Fujifilm X-S10`;
  [order[idx + 1], order[idx - 1]].forEach(n => { if (n) new Image().src = big(n); });
}
function closeLb() { $("#lb").hidden = true; if ($("#sheet").hidden) document.body.style.overflow = ""; }
const step = d => { idx = (idx + d + order.length) % order.length; showLb(); };
document.addEventListener("click", e => {
  if (e.target.closest("#lb")) {
    if (e.target.closest("#lb-prev")) return step(-1);
    if (e.target.closest("#lb-next")) return step(1);
    if (e.target.closest("#lb-close") || e.target.id === "lb" || e.target.id === "lb-img") return closeLb();
    return;
  }
  const s = e.target.closest("[data-sheet]"); if (s) return openSheet(s.dataset.sheet);
  if (e.target.closest("#sheet-close")) return closeSheet();
  const f = e.target.closest(".ph");
  if (f) openLb(f.dataset.id, f.closest("#sheet-grid, #archive-grid, #selected-grid, #lacalma-frames, section") || document);
});
document.addEventListener("keydown", e => {
  if (!$("#lb").hidden) { if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); return; }
  if (!$("#sheet").hidden && e.key === "Escape") closeSheet();
});
// swipe in lightbox
let sx = null;
document.addEventListener("touchstart", e => { if (!$("#lb").hidden) sx = e.touches[0].clientX; }, { passive: true });
document.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); });

// hero slideshow
(function hero() {
  const box = $("#hero-slides"); if (!box) return;
  box.innerHTML = HERO.map((h, i) => `<img src="${big(h[0])}" alt="" class="${i === 0 ? "on" : ""}" ${i ? 'loading="lazy"' : ""}>`).join("");
  $("#hero-t").textContent = String(HERO.length).padStart(2, "0");
  let i = 0; const imgs = box.querySelectorAll("img");
  const go = n => { imgs[i].classList.remove("on"); i = (n + HERO.length) % HERO.length; imgs[i].classList.add("on");
    $("#hero-n").textContent = String(i + 1).padStart(2, "0"); $("#hero-place").textContent = HERO[i][1];
    const p = $("#hero-prog"); p.style.transition = "none"; p.style.width = "0"; requestAnimationFrame(() => requestAnimationFrame(() => { p.style.transition = "width 6s linear"; p.style.width = "100%"; })); };
  go(0); setInterval(() => go(i + 1), 6000);
})();

// featured: one window, rotating frames, clickable list
(function feature() {
  const win = $("#feat-win"), list = $("#feat-list"); if (!win) return;
  win.insertAdjacentHTML("afterbegin", SELECTED.map((id, k) => `<img src="${big(id)}" alt="${TITLES[id] || ""}" class="${k === 0 ? "on" : ""}" loading="lazy" data-id="${id}">`).join(""));
  list.innerHTML = SELECTED.map((id, k) => `<li><button data-k="${k}"><span class="tnum">${String(k + 1).padStart(2, "0")}</span>${TITLES[id] || ""}</button></li>`).join("");
  const imgs = win.querySelectorAll("img"), btns = list.querySelectorAll("button");
  let k = 0, timer;
  const show = n => { imgs[k].classList.remove("on"); btns[k].classList.remove("on"); k = (n + SELECTED.length) % SELECTED.length;
    imgs[k].classList.add("on"); btns[k].classList.add("on");
    $("#feat-n").textContent = `${String(k + 1).padStart(2, "0")} / ${SELECTED.length}`; $("#feat-place").textContent = `${PLACE[SELECTED[k]] || ""} · ${monthOf(SELECTED[k])}`;
    const p = $("#feat-prog"); p.style.transition = "none"; p.style.width = "0"; requestAnimationFrame(() => requestAnimationFrame(() => { p.style.transition = "width 4.5s linear"; p.style.width = "100%"; }));
    clearTimeout(timer); timer = setTimeout(() => show(k + 1), 4500); };
  list.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.k); });
  list.addEventListener("mouseover", e => { const b = e.target.closest("button"); if (b && +b.dataset.k !== k) show(+b.dataset.k); });
  $("#feat-prev").addEventListener("click", e => { e.stopPropagation(); show(k - 1); });
  $("#feat-next").addEventListener("click", e => { e.stopPropagation(); show(k + 1); });
  win.addEventListener("click", e => { if (e.target.closest(".feat-ctrl")) return; order = SELECTED.slice(); idx = k; showLb(); $("#lb").hidden = false; document.body.style.overflow = "hidden"; });
  show(0);
})();

// preloader (once per visit)
(function loader() {
  const L = $("#loader"); if (!L) return;
  let seen = false; try { seen = sessionStorage.getItem("mp-seen") === "1"; sessionStorage.setItem("mp-seen", "1"); } catch (e) {}
  if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { L.remove(); document.body.classList.add("ready"); return; }
  L.classList.add("wait");
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 700))]).then(() => { L.classList.remove("wait"); start(); });
  function start() {
  const t0 = performance.now(), D = 1600;
  const tick = t => { const p = Math.min(1, (t - t0) / D); $("#ld-n").textContent = Math.round(p * 100); $("#ld-bar").style.width = p * 100 + "%";
    if (p < 1) requestAnimationFrame(tick); else { L.classList.add("out"); document.body.classList.add("ready"); setTimeout(() => L.remove(), 1100); } };
  requestAnimationFrame(tick);
  }
})();

// "View" cursor over photos (mouse only)
(function cursor() {
  const c = $("#cursor"); if (!c || !matchMedia("(hover: hover) and (pointer: fine)").matches) { c && c.remove(); return; }
  document.addEventListener("mousemove", e => { c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    c.classList.toggle("on", !!e.target.closest(".ph, .feat-win img, .card") && !e.target.closest("#lb, .feat-ctrl")); });
})();

render();
watch(document);

/* packages overlay */
(function(){
  const pk=document.getElementById('packages'); if(!pk) return;
  const open=()=>{pk.hidden=false;document.body.classList.add('pk-open');pk.querySelector('.pk-close').focus();};
  const close=()=>{pk.hidden=true;document.body.classList.remove('pk-open');if(location.hash==='#packages')history.replaceState(null,'',location.pathname+location.search);};
  document.querySelectorAll('[data-open="packages"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'','#packages');open();}));
  pk.querySelector('.pk-close').addEventListener('click',close);
  pk.addEventListener('click',e=>{if(e.target===pk)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pk.hidden)close();});
  if(location.hash==='#packages') open();
  window.addEventListener('hashchange',()=>{if(location.hash==='#packages')open();});
})();
