(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add("js");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Theme (persisted)
  const tb = $("#themeBtn");
  const sync = () => tb.setAttribute("aria-checked", root.dataset.theme === "dark");
  sync();
  tb.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next; sync();
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Hero gradient: light follows the pointer
  const hp = $(".hero__panel");
  if (hp) hp.addEventListener("pointermove", e => {
    const r = hp.getBoundingClientRect();
    hp.style.setProperty("--mx", (e.clientX - r.left) + "px");
    hp.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  $("#yr").textContent = new Date().getFullYear();

  if ($("#materialsGrid")) {
  // Materials: search + filters (OR inside a group, AND across groups)
  const DIMS = [["schoolYears", "School year"], ["topics", "Topic"], ["grammar", "Grammar & activity focus"]];
  const YEAR_ORDER = ["1º ESO", "2º ESO", "3º ESO", "4º ESO", "1º Bachillerato", "2º Bachillerato"];
  const state = { q: "", schoolYears: new Set(), topics: new Set(), grammar: new Set() };
  const options = d => {
    const all = [...new Set(MATERIALS_DATA.flatMap(m => m[d]))];
    return d === "schoolYears" ? all.sort((a, b) => YEAR_ORDER.indexOf(a) - YEAR_ORDER.indexOf(b)) : all.sort();
  };
  $("#filters").innerHTML = DIMS.map(([d, label]) =>
    `<fieldset><legend>${label}</legend><div class="row">${options(d).map(o =>
      `<button type="button" class="pill" data-dim="${d}" data-val="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("")}</div></fieldset>`).join("");

  const matCard = m => `<article class="card"><span class="fmt">${esc(m.format)}</span><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p>
    <div class="tags">${m.schoolYears.map(t => `<span class="tag tag--year">${esc(t)}</span>`).join("")}${m.topics.map(t => `<span class="tag tag--topic">${esc(t)}</span>`).join("")}${m.grammar.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    <a class="btn" href="${esc(m.url)}" target="_blank" rel="noopener">${m.format === "Web App" ? "Launch App ↗" : "Open Resource"}</a></article>`;

  function renderMaterials() {
    const q = state.q.trim().toLowerCase();
    const res = MATERIALS_DATA.filter(m =>
      DIMS.every(([d]) => !state[d].size || m[d].some(v => state[d].has(v))) &&
      (!q || [m.title, m.description, m.format, ...m.schoolYears, ...m.topics, ...m.grammar].join(" ").toLowerCase().includes(q)));
    $("#materialsGrid").innerHTML = res.length ? res.map(matCard).join("") : `<p class="empty">No resources match these filters. Remove one or press Reset filters.</p>`;
    const n = DIMS.reduce((a, [d]) => a + state[d].size, 0) + (q ? 1 : 0);
    $("#count").textContent = `Showing ${res.length} of ${MATERIALS_DATA.length} resources`;
    $("#active").textContent = n ? `${n} active filter${n > 1 ? "s" : ""}` : "No active filters";
    $("#reset").disabled = !n;
  }
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".pill"); if (!b) return;
    const set = state[b.dataset.dim], on = !set.has(b.dataset.val);
    on ? set.add(b.dataset.val) : set.delete(b.dataset.val);
    b.setAttribute("aria-pressed", on); renderMaterials();
  });
  $("#q").addEventListener("input", e => { state.q = e.target.value; renderMaterials(); });
  $("#reset").addEventListener("click", () => {
    DIMS.forEach(([d]) => state[d].clear()); state.q = ""; $("#q").value = "";
    $$("#filters .pill").forEach(b => b.setAttribute("aria-pressed", "false"));
    renderMaterials();
  });

  renderMaterials();
  }

  if ($("#toolsGrid")) {
  // Tools: category filter (nothing selected = show all)
  const CATS = ["Tools I use", "Tools I've developed"], toolSel = new Set();
  $("#toolFilters").innerHTML = CATS.map(c => `<button type="button" class="pill" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("");
  function renderTools() {
    const res = TOOLS_DATA.filter(t => !toolSel.size || toolSel.has(t.origin));
    $("#toolsGrid").innerHTML = res.length ? res.map(t => `<article class="card"><span class="tag ${t.origin === CATS[1] ? "badge--built" : ""}" style="align-self:flex-start">${esc(t.origin)}</span>
      <h3>${esc(t.name)}</h3><p>${esc(t.description)}</p><a class="btn" href="${esc(t.url)}" target="_blank" rel="noopener">Visit tool ↗</a></article>`).join("") : `<p class="empty">No tools in this category yet.</p>`;
    $("#toolCount").textContent = `Showing ${res.length} of ${TOOLS_DATA.length} tools`;
    $("#toolReset").disabled = !toolSel.size;
  }
  $("#toolFilters").addEventListener("click", e => {
    const b = e.target.closest(".pill"); if (!b) return;
    const on = !toolSel.has(b.dataset.cat);
    on ? toolSel.add(b.dataset.cat) : toolSel.delete(b.dataset.cat);
    b.setAttribute("aria-pressed", on); renderTools();
  });
  $("#toolReset").addEventListener("click", () => {
    toolSel.clear(); $$("#toolFilters .pill").forEach(b => b.setAttribute("aria-pressed", "false")); renderTools();
  });
  renderTools();

  }

  if ($("#writingsList")) {
  // Writings
  let cat = "All";
  function renderWritings() {
    const items = WRITINGS_DATA.filter(w => cat === "All" || w.type === cat).sort((a, b) => b.year - a.year);
    $("#writingsList").innerHTML = items.length ? items.map(w => `<article class="entry"><div class="meta">${w.year}<br>${esc(w.type)}</div>
      <div><h3>${esc(w.title)}</h3><p>${esc(w.summary)}</p><p class="meta">${esc(w.length)}</p></div>
      <a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Read</a></article>`).join("") : `<p class="empty">Nothing in this category yet.</p>`;
  }
  $$("#writings .pill").forEach(b => b.addEventListener("click", () => {
    cat = b.dataset.cat;
    $$("#writings .pill").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderWritings();
  }));

  renderWritings();
  }

  // Scroll reveal (single observer, honours reduced motion)
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(e => e.classList.add("in"));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 });
    els.forEach(e => io.observe(e));
  }
})();
