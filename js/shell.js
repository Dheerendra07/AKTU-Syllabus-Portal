(() => {
  document.body.classList.add("portal-shell-ready");
  const viewportMeta = document.querySelector('meta[name="viewport"]');
  if (viewportMeta && !viewportMeta.content.includes("viewport-fit=cover")) {
    viewportMeta.content += ", viewport-fit=cover";
  }
  const stylesheet = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).find(link => link.getAttribute("href")?.includes("style.css"));
  if (stylesheet && !stylesheet.href.includes("v=premium20261214")) {
    const href = stylesheet.getAttribute("href");
    stylesheet.setAttribute("href", href + (href.includes("?") ? "&" : "?") + "v=premium20261214");
  }
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const depth = Math.max(0, pathParts.length - 1);
  const base = "../".repeat(depth);
  const url = (path) => base + path;

  // Shared visual layer: presentation-only; page data and interactions stay unchanged.
  if (!document.querySelector('link[data-ios-refresh]')) {
    const visualLayer = document.createElement("link");
    visualLayer.rel = "stylesheet";
    visualLayer.href = url("design-v3.css?v=20261224");
    visualLayer.dataset.iosRefresh = "true";
    document.head.append(visualLayer);
  }
  const current = window.location.pathname.split("/").pop() || "index.html";
  const icons = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    file: '<path d="M6 2.8h8l4 4V21H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    bookmark: '<path d="M6 3.5h12V21l-6-4-6 4z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    arrow: '<path d="M4 12h15M13 5l7 7-7 7"/>',
    "arrow-right": '<path d="M4 12h15M13 5l7 7-7 7"/>',
    "arrow-up-right": '<path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v6H5V6h6"/>',
    "arrow-left": '<path d="M20 12H5m7 7-7-7 7-7"/>',
    arrowUp: '<path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v6H5V6h6"/>',
    external: '<path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v6H5V6h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    left: '<path d="M20 12H5m7 7-7-7 7-7"/>',
    shield: '<path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  if (!document.getElementById("portal-icon-defs")) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    defs.id = "portal-icon-defs";
    defs.setAttribute("aria-hidden", "true");
    defs.classList.add("portal-icon-defs");
    defs.innerHTML = '<defs>' + Object.entries(icons).map(([name, paths]) => '<symbol id="icon-' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + paths + '</symbol>').join("") + '</defs>';
    document.body.prepend(defs);
  }

  const legacyHeader = document.querySelector(".site-header:not([data-portal-shell-header])");
  if (legacyHeader) legacyHeader.remove();
  if (!document.querySelector("[data-portal-shell-header]")) {
    const header = document.createElement("header");
    header.className = "site-header";
    header.dataset.portalShellHeader = "true";
    header.innerHTML = '<div class="container header-inner">' +
      '<a class="brand" href="' + url("index.html") + '" aria-label="AKTU Academic Index home"><span class="brand-symbol"><svg><use href="#icon-book"></use></svg></span><span class="brand-wordmark"><strong>AKTU <i>/</i> Academic Index</strong><small>B.TECH RESOURCE REGISTER</small></span></a>' +
      '<nav class="primary-nav" aria-label="Primary navigation">' +
      '<a href="' + url("index.html") + '"' + (current === "index.html" ? ' aria-current="page"' : '') + '>Overview</a>' +
      '<a href="' + url("syllabus.html") + '"' + (current === "syllabus.html" || current === "document.html" || window.location.pathname.includes("/years/") || (window.location.pathname.includes("/semesters/") && current !== "pyqs-subject.html") ? ' aria-current="page"' : '') + '>Syllabus</a>' +
      '<a href="' + url("subjects.html") + '"' + (current === "subjects.html" || window.location.pathname.includes("/subjects/") ? ' aria-current="page"' : '') + '>Subjects</a>' +
      '<a href="' + url("pyqs.html") + '"' + (current.startsWith("pyqs") || current === "pyqs-subject.html" ? ' aria-current="page"' : '') + '>Question papers</a>' +
      '<a href="' + url("saved.html") + '"' + (current === "saved.html" ? ' aria-current="page"' : '') + '>My Study Desk</a>' +
      '</nav>' +
      '<div class="header-actions"><button class="header-search-button" type="button" data-open-global-search aria-label="Search academic index"><svg><use href="#icon-search"></use></svg><span>Search</span><kbd>⌘ K</kbd></button><a class="header-utility" href="' + url("login.html") + '">Sign in <svg><use href="#icon-external"></use></svg></a></div>' +
      '</div>';
    document.body.prepend(header);
  }

  if (!document.querySelector(".mobile-tab-bar")) {
    const tab = (href, label, icon, active) => '<a href="' + url(href) + '"' + (active ? ' aria-current="page"' : '') + '><svg><use href="#icon-' + icon + '"></use></svg><span>' + label + '</span>' + (label === "Saved" ? '<b id="savedTabCount" hidden></b>' : '') + '</a>';
    const isHome = current === "index.html" || current === "";
    const isSyllabus = current === "syllabus.html" || current === "document.html" || window.location.pathname.includes("/years/") || (window.location.pathname.includes("/semesters/") && current !== "pyqs-subject.html");
    const isSubjects = current === "subjects.html" || window.location.pathname.includes("/subjects/");
    const isPapers = current.startsWith("pyqs") || current === "pyqs-subject.html";
    const isSaved = current === "saved.html";
    const nav = document.createElement("nav");
    nav.className = "mobile-tab-bar";
    nav.setAttribute("aria-label", "Main navigation");
    nav.innerHTML = tab("index.html","Home","home",isHome) + tab("syllabus.html","Syllabus","book",isSyllabus) + tab("subjects.html","Subjects","grid",isSubjects) + tab("pyqs.html","Papers","file",isPapers) + tab("saved.html","Saved","bookmark",isSaved);
    document.body.append(nav);
  }

  if (!document.querySelector(".global-search-overlay")) {
    const overlay = document.createElement("div");
    overlay.className = "global-search-overlay";
    overlay.hidden = true;
    overlay.innerHTML = '<div class="global-search-backdrop" data-close-global-search></div><section class="global-search-panel" role="dialog" aria-modal="true" aria-labelledby="globalSearchTitle"><div class="global-search-head"><h2 id="globalSearchTitle">Search academic index</h2><button type="button" data-close-global-search aria-label="Close search"><svg><use href="#icon-close"></use></svg></button></div><label class="global-search-field"><svg><use href="#icon-search"></use></svg><input id="globalSearchInput" type="search" autocomplete="off" placeholder="Subject, code, topic or document"></label><div class="global-search-results" id="globalSearchResults"><p class="search-hint">Search across syllabus documents and subject pages.</p></div><div class="global-search-footer"><span>ESC to close</span><span>Results open in this workspace</span></div></section>';
    document.body.append(overlay);
  }

  const legacyFooter = document.querySelector(".site-footer:not([data-portal-shell-footer])");
  if (legacyFooter) legacyFooter.remove();
  if (!document.querySelector("[data-portal-shell-footer]")) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.dataset.portalShellFooter = "true";
    footer.innerHTML = '<div class="container footer-top"><a class="footer-brand" href="' + url("index.html") + '">AKTU <span>/</span> Academic Index</a><p>Source-aware access to B.Tech academic references.</p><div><a href="' + url("syllabus.html") + '">Syllabus</a><a href="' + url("subjects.html") + '">Subjects</a><a href="' + url("pyqs.html") + '">Question papers</a><a href="' + url("saved.html") + '">My Study Desk</a><a href="https://aktu.ac.in" target="_blank" rel="noopener noreferrer">AKTU official site ↗</a></div></div><div class="container footer-bottom"><span>Academic documents remain the property of their respective issuers.</span><span>Independent student resource index</span></div>';
    document.body.append(footer);
  }

  if (!document.querySelector('script[data-workspace-script]')) {
    const script = document.createElement("script");
    script.type = "module";
    script.src = url("js/workspace.js?v=premium20261214");
    script.dataset.workspaceScript = "true";
    document.body.append(script);
  }

  // Small, progressive motion system. Content stays visible if observers are unavailable.
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealSelector = "main > section, .desk-panel, .subject-preview, .resource-route, .subject-card, .pyqs-subject-card, .paper-card, .year-card";
    let revealIndex = 0;
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, {threshold:0.12, rootMargin:"0px 0px -28px 0px"});
    const markReveal = root => {
      const nodes = [];
      if (root.nodeType === 1 && root.matches(revealSelector)) nodes.push(root);
      if (root.querySelectorAll) nodes.push(...root.querySelectorAll(revealSelector));
      nodes.forEach(node => {
        if (node.classList.contains("motion-reveal")) return;
        node.classList.add("motion-reveal");
        node.style.setProperty("--motion-delay", (Math.min(revealIndex++ % 5,4) * 45) + "ms");
        revealObserver.observe(node);
      });
    };
    markReveal(document);
    const revealMutations = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === 1) markReveal(node);
      }));
    });
    revealMutations.observe(document.body,{childList:true,subtree:true});
  }

})();