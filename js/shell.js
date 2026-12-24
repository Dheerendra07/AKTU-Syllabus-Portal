(() => {
  document.body.classList.add("app-ready");
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport && !viewport.content.includes("viewport-fit=cover")) viewport.content += ", viewport-fit=cover";

  const parts = window.location.pathname.split("/").filter(Boolean);
  const base = "../".repeat(Math.max(0, parts.length - 1));
  const url = path => base + path;
  const page = parts.at(-1) || "index.html";
  const path = window.location.pathname;

  const icons = {
    book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/>',
    home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    file:'<path d="M6 2.8h8l4 4V21H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    bookmark:'<path d="M6 3.5h12V21l-6-4-6 4z"/>',
    search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    arrow:'<path d="M4 12h15M13 5l7 7-7 7"/>',
    "arrow-right":'<path d="M4 12h15M13 5l7 7-7 7"/>',
    "arrow-up-right":'<path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v6H5V6h6"/>',
    "arrow-left":'<path d="M20 12H5m7 7-7-7 7-7"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    shield:'<path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check:'<path d="m5 12 4 4L19 6"/>'
  };
  if (!document.getElementById("portal-icon-defs")) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg","svg");
    defs.id = "portal-icon-defs";
    defs.setAttribute("aria-hidden","true");
    defs.classList.add("portal-icon-defs");
    defs.innerHTML = "<defs>" + Object.entries(icons).map(([name,markup]) =>
      '<symbol id="icon-' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + markup + '</symbol>'
    ).join("") + "</defs>";
    document.body.prepend(defs);
  }
  const icon = name => '<svg aria-hidden="true"><use href="#icon-' + name + '"></use></svg>';

  document.querySelectorAll("body > .site-header, body > .site-footer, body > .navbar, body > footer:not(.app-footer)").forEach(node => node.remove());

  const isHome = page === "index.html" || page === "";
  const isSyllabus = page === "syllabus.html" || page === "document.html" || path.includes("/years/") || (path.includes("/semesters/") && page !== "pyqs-subject.html");
  const isSubjects = page === "subjects.html" || path.includes("/subjects/");
  const isPapers = page.startsWith("pyqs") || page === "pyqs-subject.html";
  const isDesk = page === "saved.html";
  const navItems = [
    ["index.html","Overview","home",isHome],
    ["syllabus.html","Syllabus","book",isSyllabus],
    ["subjects.html","Subjects","grid",isSubjects],
    ["pyqs.html","Question papers","file",isPapers],
    ["saved.html","My Study Desk","bookmark",isDesk]
  ];
  const link = ([href,label,ico,active]) =>
    '<a class="nav-link' + (active ? ' is-active' : '') + '" href="' + url(href) + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(ico) + '<span>' + label + '</span></a>';

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="header-inner">' +
      '<div class="header-leading">' +
        '<button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" data-nav-toggle>' + icon("menu") + '</button>' +
        '<a class="brand" href="' + url("index.html") + '" aria-label="AKTU Academic Index home">' +
          '<span class="brand-symbol">A</span><span class="brand-copy"><strong>AKTU <span>Academic Index</span></strong><small>B.TECH LEARNING SPACE</small></span>' +
        '</a>' +
      '</div>' +
      '<nav class="primary-nav" aria-label="Main navigation">' + navItems.map(link).join("") + '</nav>' +
      '<div class="header-actions">' +
        '<button class="header-search-button" type="button" data-open-global-search aria-label="Search academic index">' + icon("search") + '<span>Search</span><kbd>⌘ K</kbd></button>' +
        '<a class="header-account" href="' + url("login.html") + '">Sign in</a>' +
      '</div>' +
    '</div>';
  document.body.prepend(header);

  const toggle = header.querySelector("[data-nav-toggle]");
  toggle.addEventListener("click",() => {
    const open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
    toggle.innerHTML = icon(open ? "close" : "menu");
  });
  header.querySelectorAll(".primary-nav a").forEach(a => a.addEventListener("click",() => {
    header.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded","false");
    toggle.innerHTML = icon("menu");
  }));

  const overlay = document.createElement("div");
  overlay.className = "global-search-overlay";
  overlay.hidden = true;
  overlay.innerHTML =
    '<button class="global-search-backdrop" type="button" data-close-global-search aria-label="Close search"></button>' +
    '<section class="global-search-panel" role="dialog" aria-modal="true" aria-labelledby="globalSearchTitle">' +
      '<div class="global-search-head"><div><span class="section-kicker">ACADEMIC INDEX</span><h2 id="globalSearchTitle">Find a reference</h2></div>' +
      '<button type="button" data-close-global-search aria-label="Close search">' + icon("close") + '</button></div>' +
      '<label class="global-search-field">' + icon("search") + '<input id="globalSearchInput" type="search" autocomplete="off" placeholder="Search a subject, course code or document"></label>' +
      '<div class="global-search-results" id="globalSearchResults"><p class="search-hint">Search across syllabus documents and subject pages.</p></div>' +
      '<div class="global-search-footer"><span>ESC to close</span><span>Results open in this workspace</span></div>' +
    '</section>';
  document.body.append(overlay);

  const footer = document.createElement("footer");
  footer.className = "app-footer";
  footer.innerHTML =
    '<div class="footer-inner">' +
      '<a class="footer-brand" href="' + url("index.html") + '"><span class="brand-symbol">A</span><span><strong>AKTU Academic Index</strong><small>Independent B.Tech learning space</small></span></a>' +
      '<div class="footer-links"><a href="' + url("syllabus.html") + '">Syllabus</a><a href="' + url("subjects.html") + '">Subjects</a><a href="' + url("pyqs.html") + '">Question papers</a><a href="https://aktu.ac.in" target="_blank" rel="noopener noreferrer">AKTU official website ↗</a></div>' +
      '<p>Academic documents remain the property of their respective issuers. This is an independent student resource index.</p>' +
    '</div>';
  document.body.append(footer);

  if (!document.querySelector('script[data-workspace-script]')) {
    const script = document.createElement("script");
    script.type = "module";
    script.src = url("js/workspace.js?v=lumina-academic-20261224");
    script.dataset.workspaceScript = "true";
    document.body.append(script);
  }
})();
