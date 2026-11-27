(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  root.classList.add("js");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Theme (persisted)
  $("#themeBtn").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Mobile menu
  const menuBtn = $("#menuBtn"), links = $("#navLinks");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
  $("#yr").textContent = new Date().getFullYear();

  // Materials: search + filters (OR inside a group, AND across groups)
  const DIMS = [["year", "School year"], ["topic", "Topic"], ["grammar", "Grammar"]];
  const YEAR_ORDER = ["1º ESO", "2º ESO", "3º ESO", "4º ESO", "1º Bachillerato", "2º Bachillerato"];
  const state = { q: "", year: new Set(), topic: new Set(), grammar: new Set() };
  const options = d => {
    const all = [...new Set(MATERIALS.flatMap(m => m[d]))];
    return d === "year" ? all.sort((a, b) => YEAR_ORDER.indexOf(a) - YEAR_ORDER.indexOf(b)) : all.sort();
  };
  $("#filters").innerHTML = DIMS.map(([d, label]) =>
    `<fieldset><legend>${label}</legend><div class="row">${options(d).map(o =>
      `<button type="button" class="pill" data-dim="${d}" data-val="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("")}</div></fieldset>`).join("");

  const matCard = m => `<article class="card"><span class="fmt">${esc(m.format)}</span><h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>
    <div class="tags">${m.year.map(t => `<span class="tag tag--year">${esc(t)}</span>`).join("")}${m.topic.map(t => `<span class="tag tag--topic">${esc(t)}</span>`).join("")}${m.grammar.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    <a class="btn" href="${esc(m.url)}" target="_blank" rel="noopener">Download or open</a></article>`;

  function renderMaterials() {
    const q = state.q.trim().toLowerCase();
    const res = MATERIALS.filter(m =>
      DIMS.every(([d]) => !state[d].size || m[d].some(v => state[d].has(v))) &&
      (!q || [m.title, m.summary, ...m.year, ...m.topic, ...m.grammar].join(" ").toLowerCase().includes(q)));
    $("#materialsGrid").innerHTML = res.length ? res.map(matCard).join("") : `<p class="empty">No resources match these filters. Try removing one or press Reset filters.</p>`;
    const n = DIMS.reduce((a, [d]) => a + state[d].size, 0) + (q ? 1 : 0);
    $("#count").textContent = `Showing ${res.length} of ${MATERIALS.length} resources`;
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
    document.querySelectorAll("#filters .pill").forEach(b => b.setAttribute("aria-pressed", "false"));
    renderMaterials();
  });

  // Tools
  $("#toolsGrid").innerHTML = TOOLS.map(t => `<article class="card"><span class="tag ${t.type === "built" ? "badge--built" : ""}" style="align-self:flex-start">${t.type === "built" ? "Built by Sergio" : "Curated Workflow"}</span>
    <h3>${esc(t.name)}</h3><p>${esc(t.problem)}</p><a class="btn" href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.label || "Open")}</a></article>`).join("");

  // Writings
  let cat = "All";
  function renderWritings() {
    const items = WRITINGS.filter(w => cat === "All" || w.category === cat).sort((a, b) => b.year - a.year);
    $("#writingsList").innerHTML = items.map(w => `<article class="entry"><div class="meta">${w.year}<br>${esc(w.category)}</div>
      <div><h3>${esc(w.title)}</h3><p>${esc(w.abstract)}</p><p class="meta">${w.minutes} min read</p></div>
      <a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Read</a></article>`).join("");
  }
  document.querySelectorAll("#writings .pill").forEach(b => b.addEventListener("click", () => {
    cat = b.dataset.cat;
    document.querySelectorAll("#writings .pill").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderWritings();
  }));

  renderMaterials(); renderWritings();

  // Scroll reveal (single observer, honours reduced motion)
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(e => e.classList.add("in"));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 });
    els.forEach(e => io.observe(e));
  }
})();
