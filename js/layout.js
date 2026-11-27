/* SHARED HEADER + FOOTER — edit the menu or footer links ONCE here and every page updates.
   To add a page: create the .html file, add a line to PAGES below, and give its <body> a matching data-page. */
(function () {
  "use strict";
  const PAGES = [
    ["index.html", "About"], ["materials.html", "Materials"], ["tools.html", "Tools"],
    ["writings.html", "Writings"], ["oposiciones.html", "Oposiciones"], ["contact.html", "Contact"]
  ];
  const cur = document.body.dataset.page;
  const sun = '<svg class="sun" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg class="moon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const header = `<header class="nav"><div class="wrap nav__in">
    <a class="brand" href="index.html">Sergio Rey-Godoy</a>
    <button class="btn btn--ghost menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navLinks">Menu</button>
    <nav class="nav__links" id="navLinks" aria-label="Main">${PAGES.map(([h, t]) =>
      `<a href="${h}"${h === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    <button class="switch" id="themeBtn" role="switch" aria-checked="true" aria-label="Dark mode"><span class="switch__track">${sun}${moon}<span class="switch__knob"></span></span></button>
  </div></header>`;
  const footer = `<footer class="foot"><div class="wrap colophon">
    <span>© <span id="yr"></span> Sergio Rey-Godoy</span>
    <a href="mailto:sergioreygodoy@gmail.com">sergioreygodoy@gmail.com</a>
    <a href="mailto:sreygod509@g.educaand.es">sreygod509@g.educaand.es</a>
    <a href="https://www.linkedin.com/in/sergioreygodoy/" target="_blank" rel="noopener">LinkedIn</a>
    <a href="https://github.com/sergioreygodoy-edu" target="_blank" rel="noopener">GitHub</a>
    <a href="https://orcid.org/0000-0002-4487-0855" target="_blank" rel="noopener">ORCID</a>
  </div></footer>`;
  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;
})();
