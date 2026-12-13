(() => {
  document.body.classList.add("portal-shell-ready");
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const depth = Math.max(0, pathParts.length - 1);
  const base = "../".repeat(depth);
  const url = (path) => base + path;
  const icons = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    arrow: '<path d="M4 12h15M13 5l7 7-7 7"/>',
    external: '<path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v6H5V6h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    left: '<path d="M20 12H5m7 7-7-7 7-7"/>',
    shield: '<path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>'
  };
  if (!document.getElementById("portal-icon-defs")) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    defs.id = "portal-icon-defs";
    defs.setAttribute("aria-hidden", "true");
    defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    defs.innerHTML = '<defs>' + Object.entries(icons).map(([name, paths]) => '<symbol id="icon-' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths + '</symbol>').join("") + '</defs>';
    document.body.prepend(defs);
  }
  if (!document.querySelector(".site-header")) {
    const header = document.createElement("header");
    header.className = "site-header";
    const links = [
      ["index.html", "Overview"],
      ["syllabus.html", "Syllabus"],
      ["subjects.html", "Subjects"],
      ["pyqs.html", "Question papers"]
    ];
    const current = window.location.pathname.split("/").pop() || "index.html";
    header.innerHTML = '<div class="container header-inner">' +
      '<a class="brand" href="' + url("index.html") + '" aria-label="AKTU Academic Index home"><span class="brand-symbol"><svg><use href="#icon-book"></use></svg></span><span class="brand-wordmark"><strong>AKTU <i>/</i> Academic Index</strong><small>B.TECH RESOURCE REGISTER</small></span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-label="Open navigation"><svg><use href="#icon-menu"></use></svg></button>' +
      '<nav class="primary-nav" aria-label="Primary navigation">' + links.map(([href, label]) => '<a href="' + url(href) + '"' + (current === href ? ' aria-current="page"' : '') + '>' + label + '</a>').join("") + '</nav>' +
      '<a class="header-utility" href="' + url("login.html") + '">Student sign in <svg><use href="#icon-external"></use></svg></a>' +
      '</div>';
    document.body.prepend(header);
  }
  if (!document.querySelector(".site-footer")) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = '<div class="container footer-top"><a class="footer-brand" href="' + url("index.html") + '">AKTU <span>/</span> Academic Index</a><p>Source-aware access to B.Tech academic references.</p><div><a href="' + url("syllabus.html") + '">Syllabus</a><a href="' + url("subjects.html") + '">Subjects</a><a href="' + url("pyqs.html") + '">Question papers</a><a href="https://aktu.ac.in" target="_blank" rel="noopener noreferrer">AKTU official site ↗</a></div></div><div class="container footer-bottom"><span>Academic documents remain the property of their respective issuers.</span><span>Independent student resource index</span></div>';
    document.body.append(footer);
  }
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
})();