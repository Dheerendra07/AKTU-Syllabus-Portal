import { documents } from "./documents-data.js";

const STORAGE_KEY = "aktu:study-desk:v1";
const SUBJECTS = [
  ["Artificial Intelligence","subjects/artificial-intelligence.html","BCS701 · Computer science"],
  ["Cloud Computing","subjects/cloud-computing.html","Computer science"],
  ["Departmental Elective IV","subjects/departmental-elective-4.html","Elective"],
  ["Electrical & Electronics Lab","subjects/electrical-electronics-lab.html","Laboratory"],
  ["Electrical & Electronics Engineering","subjects/electrical-electronics.html","Engineering"],
  ["Engineering Chemistry","subjects/engineering-chemistry.html","Engineering"],
  ["Engineering Graphics & Workshop Lab","subjects/engineering-graphics-workshop-lab.html","Laboratory"],
  ["Engineering Mathematics-I","subjects/engineering-mathematics-1.html","BAS103 · Engineering"],
  ["Physics / Chemistry Lab","subjects/engineering-physics-chemistry-lab.html","Laboratory"],
  ["Engineering Physics","subjects/engineering-physics.html","Engineering"],
  ["Environment & Ecology","subjects/environment-and-ecology.html","Foundation"],
  ["Environment & Soft Skills","subjects/environment-softskill.html","Foundation"],
  ["Fundamentals of Electrical Engineering","subjects/fundamentals-electrical-engineering.html","Engineering"],
  ["Fundamentals of Electronics Engineering","subjects/fundamentals-electronics-engineering.html","Engineering"],
  ["Open Elective II","subjects/open-elective-2.html","Elective"],
  ["Physics & Chemistry","subjects/physics-chemistry.html","Engineering"],
  ["Programming for Problem Solving","subjects/programming-for-problem-solving.html","Programming"],
  ["Programming Lab","subjects/programming-lab.html","Laboratory"],
  ["Soft Skills","subjects/soft-skills.html","Professional development"]
];

const readState = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      saved: Array.isArray(value.saved) ? value.saved : [],
      recent: Array.isArray(value.recent) ? value.recent : [],
      tasks: Array.isArray(value.tasks) ? value.tasks : []
    };
  } catch {
    return {saved:[],recent:[],tasks:[]};
  }
};
const writeState = state => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateSavedBadge(state.saved.length);
    updateHomeSummary(state);
    return true;
  } catch (error) {
    console.error("Study desk storage unavailable:", error);
    return false;
  }
};
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[ch]));
const icon = name => '<svg aria-hidden="true"><use href="#icon-' + name + '"></use></svg>';
const pathDepth = window.location.pathname.split("/").filter(Boolean).length - 1;
const rootPrefix = "../".repeat(Math.max(0,pathDepth));
const rootUrl = path => rootPrefix + path;

function updateSavedBadge(count) {
  const badge = document.getElementById("savedTabCount");
  if (!badge) return;
  badge.textContent = count > 99 ? "99+" : String(count);
  badge.hidden = count < 1;
}
function updateHomeSummary(state = readState()) {
  const savedEl = document.getElementById("homeSavedCount");
  const recentEl = document.getElementById("homeRecentCount");
  if (savedEl) savedEl.textContent = state.saved.length ? state.saved.length + (state.saved.length === 1 ? " saved reference" : " saved references") : "No saved items yet";
  if (recentEl) recentEl.textContent = state.recent.length ? state.recent.length + (state.recent.length === 1 ? " recently opened item" : " recently opened items") : "Recently opened items appear here";
}
function makeSavedItem(item) {
  return {
    id:item.id,
    type:item.type,
    title:item.title,
    url:item.url,
    meta:item.meta || "",
    savedAt:Date.now()
  };
}
function isSaved(id) {
  return readState().saved.some(item => item.id === id);
}
function toggleSaved(item) {
  const state = readState();
  const idx = state.saved.findIndex(entry => entry.id === item.id);
  let saved;
  if (idx >= 0) {
    state.saved.splice(idx,1);
    saved = false;
  } else {
    state.saved.unshift(makeSavedItem(item));
    saved = true;
  }
  state.saved = state.saved.slice(0,100);
  writeState(state);
  refreshSaveButtons();
  renderSavedPage();
  return saved;
}
function refreshSaveButtons() {
  document.querySelectorAll("[data-save-document]").forEach(button => {
    const id = button.dataset.saveDocument;
    const saved = isSaved("document:" + id);
    button.setAttribute("aria-pressed", String(saved));
    const text = button.querySelector("span");
    if (text) text.textContent = saved ? "Saved" : "Save";
    const use = button.querySelector("use");
    if (use) use.setAttribute("href", "#icon-bookmark");
  });
  document.querySelectorAll("[data-save-resource]").forEach(button => {
    const saved = isSaved(button.dataset.saveResource);
    button.setAttribute("aria-pressed", String(saved));
    button.textContent = saved ? "Saved to desk" : "Save to My Study Desk";
  });
}
function trackRecent(item) {
  const state = readState();
  state.recent = [makeSavedItem(item), ...state.recent.filter(entry => entry.id !== item.id)].slice(0,12);
  writeState(state);
}
function addSubjectSaveControl() {
  const path = window.location.pathname;
  if (!path.includes("/subjects/") || path.endsWith("subjects.html")) return;
  const heading = document.querySelector(".semester-header h1, main h1");
  if (!heading || document.querySelector("[data-save-resource]")) return;
  const title = heading.textContent.trim();
  const url = path.replace(/^\//,"");
  const id = "subject:" + url;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "save-resource-button page-save-button";
  button.dataset.saveResource = id;
  button.dataset.saveTitle = title;
  button.dataset.saveUrl = url;
  button.dataset.saveType = "subject";
  button.dataset.saveMeta = "Subject reference";
  button.innerHTML = icon("bookmark") + '<span>Save to My Study Desk</span>';
  button.querySelector("span").textContent = "Save to My Study Desk";
  const headerSection = heading.closest(".semester-header") || heading.parentElement;
  headerSection.append(button);
  trackRecent({id,title,url,type:"subject",meta:"Subject reference"});
}
function addDocumentSaveControl() {
  if (document.body.dataset.page !== "document") return;
  const params = new URLSearchParams(window.location.search);
  const doc = documents.find(item => item.id === params.get("id"));
  const actions = document.querySelector(".reader-actions");
  if (!doc || !actions || actions.querySelector("[data-save-resource]")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button button-light page-save-button";
  button.dataset.saveResource = "document:" + doc.id;
  button.dataset.saveTitle = doc.title;
  button.dataset.saveUrl = "document.html?id=" + encodeURIComponent(doc.id);
  button.dataset.saveType = "document";
  button.dataset.saveMeta = doc.session.replace("-","–") + " · " + doc.semesters;
  button.innerHTML = icon("bookmark") + '<span>Save to My Study Desk</span>';
  actions.append(button);
  trackRecent({id:"document:"+doc.id,title:doc.title,url:"document.html?id="+encodeURIComponent(doc.id),type:"document",meta:doc.session.replace("-","–")+" · "+doc.semesters});
}
function addDirectorySaveActions() {
  const list = document.getElementById("subjectDirectory");
  if (!list) return;
  list.querySelectorAll(":scope > a").forEach(link => {
    if (link.dataset.saveAdded) return;
    link.dataset.saveAdded = "true";
    const title = link.querySelector("strong")?.textContent.trim() || link.textContent.trim();
    const path = link.getAttribute("href");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "directory-save";
    button.setAttribute("aria-label","Save " + title);
    button.dataset.saveResource = "subject:" + path;
    button.dataset.saveTitle = title;
    button.dataset.saveUrl = path;
    button.dataset.saveType = "subject";
    button.dataset.saveMeta = "Subject reference";
    button.innerHTML = icon("bookmark");
    const wrapper = document.createElement("div");
    wrapper.className = "subject-directory-item";
    link.parentNode.insertBefore(wrapper, link);
    wrapper.append(link, button);
  });
}

function renderSavedPage() {
  const savedList = document.getElementById("savedResourceList");
  const recentList = document.getElementById("recentResourceList");
  const savedCount = document.getElementById("savedResourceCount");
  if (!savedList || !recentList) return;
  const state = readState();
  savedCount.textContent = state.saved.length + (state.saved.length === 1 ? " saved" : " saved");
  const renderItems = (items, emptyText, savedMode) => {
    if (!items.length) return '<div class="desk-empty">' + emptyText + '</div>';
    return items.map(item => '<article class="desk-item">' +
      '<span class="desk-item-icon">' + icon(item.type === "document" ? "file" : "book") + '</span>' +
      '<div class="desk-item-copy"><a href="' + escapeHtml(rootUrl(item.url)) + '">' + escapeHtml(item.title) + '</a><small>' + escapeHtml(item.meta || (item.type === "document" ? "Syllabus document" : "Subject reference")) + '</small></div>' +
      (savedMode ? '<div class="desk-item-actions"><button type="button" data-remove-saved="' + escapeHtml(item.id) + '" aria-label="Remove saved item">' + icon("close") + '</button></div>' : '') +
      '</article>').join("");
  };
  savedList.innerHTML = renderItems(state.saved,"No saved references yet. Use “Save to My Study Desk” on a syllabus or subject page to keep it here.",true);
  recentList.innerHTML = renderItems(state.recent,"Recently opened syllabus documents and subjects will appear here.",false);
  renderTasks(state);
}
function renderTasks(state = readState()) {
  const list = document.getElementById("taskList");
  const count = document.getElementById("taskCount");
  if (!list) return;
  const pending = state.tasks.filter(task => !task.done).length;
  count.textContent = pending + " remaining · " + state.tasks.length + " total";
  if (!state.tasks.length) {
    list.innerHTML = '<div class="desk-empty">Your revision list is clear. Add one small topic you want to work on next.</div>';
    return;
  }
  list.innerHTML = state.tasks.map(task => '<div class="task-item' + (task.done ? ' is-complete' : '') + '">' +
    '<input type="checkbox" data-task-toggle="' + escapeHtml(task.id) + '" id="task-' + escapeHtml(task.id) + '"' + (task.done ? ' checked' : '') + '>' +
    '<label for="task-' + escapeHtml(task.id) + '">' + escapeHtml(task.title) + (task.date ? '<small>Due ' + escapeHtml(task.date) + '</small>' : '') + '</label>' +
    '<button type="button" data-task-delete="' + escapeHtml(task.id) + '" aria-label="Delete task">×</button></div>').join("");
}
function setupTasks() {
  const form = document.getElementById("taskForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const titleInput = document.getElementById("taskTitle");
    const dateInput = document.getElementById("taskDate");
    const title = titleInput.value.trim();
    if (!title) return;
    const state = readState();
    state.tasks.unshift({id: "task-" + Date.now() + "-" + Math.random().toString(36).slice(2,7),title,date:dateInput.value,done:false});
    state.tasks = state.tasks.slice(0,50);
    writeState(state);
    titleInput.value = "";
    dateInput.value = "";
    renderTasks(state);
    titleInput.focus();
  });
  document.getElementById("taskList").addEventListener("change", event => {
    const id = event.target.dataset.taskToggle;
    if (!id) return;
    const state = readState();
    const task = state.tasks.find(item => item.id === id);
    if (task) task.done = event.target.checked;
    writeState(state);
    renderTasks(state);
  });
  document.getElementById("taskList").addEventListener("click", event => {
    const button = event.target.closest("[data-task-delete]");
    if (!button) return;
    const state = readState();
    state.tasks = state.tasks.filter(task => task.id !== button.dataset.taskDelete);
    writeState(state);
    renderTasks(state);
  });
}
function setupGlobalSearch() {
  const overlay = document.querySelector(".global-search-overlay");
  const input = document.getElementById("globalSearchInput");
  const results = document.getElementById("globalSearchResults");
  if (!overlay || !input || !results) return;
  const open = () => {
    overlay.hidden = false;
    document.body.classList.add("search-open");
    input.value = "";
    renderSearch("");
    window.setTimeout(() => input.focus(), 35);
  };
  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove("search-open");
  };
  document.querySelectorAll("[data-open-global-search]").forEach(button => button.addEventListener("click",open));
  overlay.querySelectorAll("[data-close-global-search]").forEach(button => button.addEventListener("click",close));
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault(); open();
    }
    if (event.key === "Escape" && !overlay.hidden) close();
  });
  input.addEventListener("input",() => renderSearch(input.value));
  function renderSearch(value) {
    const query = value.trim().toLowerCase();
    const sourceDocs = documents.map(doc => ({
      title:doc.title,
      meta:doc.session.replace("-","–") + " · " + doc.semesters + " · " + doc.sourceHost,
      url:"document.html?id="+encodeURIComponent(doc.id),
      type:"document"
    }));
    const aliases = {
      "Artificial Intelligence":["AI","A.I.","machine learning","intelligent systems","BCS701"],
      "Engineering Mathematics-I":["maths","maths 1","mathematics 1","BAS103"],
      "Engineering Physics":["physics","BAS101"],
      "Engineering Chemistry":["chemistry","BAS102"],
      "Programming for Problem Solving":["PPS","C programming","BCS101"],
      "Fundamentals of Electrical Engineering":["electrical","BEE101"],
      "Fundamentals of Electronics Engineering":["electronics","BEC101"],
      "Environment & Ecology":["EVS","BAS104"],
      "Soft Skills":["communication skills","BAS105"],
      "Cloud Computing":["cloud","distributed computing"]
    };
    const sourceSubjects = SUBJECTS.map(([title,url,meta]) => ({title,meta,url,type:"subject",aliases:aliases[title] || []}));
    const all = [...sourceDocs,...sourceSubjects];
    const normalize = text => String(text).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
    const normalizedQuery = normalize(query);
    const matches = query ? all.filter(item => {
      const searchable = normalize([item.title,item.meta,...(item.aliases || [])].join(" "));
      return searchable.includes(normalizedQuery) ||
        normalizedQuery.split(" ").every(token => searchable.split(" ").some(word => word.startsWith(token)));
    }).slice(0,10) : [];
    if (!query) {
      results.innerHTML = '<p class="search-hint">Search by subject, course code, branch or effective session.</p>';
      return;
    }
    if (!matches.length) {
      results.innerHTML = '<p class="search-hint">No matching academic references. Try another course name or code.</p>';
      return;
    }
    results.innerHTML = matches.map(item => '<a class="global-search-result" href="'+escapeHtml(rootUrl(item.url))+'"><span class="result-symbol">'+icon(item.type==="document"?"file":"book")+'</span><span class="result-copy"><strong>'+escapeHtml(item.title)+'</strong><small>'+escapeHtml(item.meta)+'</small></span>'+icon("arrowUp")+'</a>').join("");
  }
}

document.addEventListener("click", event => {
  const saveDoc = event.target.closest("[data-save-document]");
  const saveResource = event.target.closest("[data-save-resource]");
  const remove = event.target.closest("[data-remove-saved]");
  if (saveDoc) {
    const doc = documents.find(item => item.id === saveDoc.dataset.saveDocument);
    if (doc) toggleSaved({id:"document:"+doc.id,type:"document",title:doc.title,url:"document.html?id="+encodeURIComponent(doc.id),meta:doc.session.replace("-","–")+" · "+doc.semesters});
  } else if (saveResource) {
    const btn = saveResource;
    const id = btn.dataset.saveResource;
    const saved = toggleSaved({id,type:btn.dataset.saveType || "subject",title:btn.dataset.saveTitle || "Saved reference",url:btn.dataset.saveUrl || window.location.pathname,meta:btn.dataset.saveMeta || "Academic reference"});
    btn.setAttribute("aria-pressed",String(saved));
    const label = btn.querySelector("span");
    if (label) label.textContent = saved ? "Saved to My Study Desk" : "Save to My Study Desk";
  } else if (remove) {
    const state = readState();
    state.saved = state.saved.filter(item => item.id !== remove.dataset.removeSaved);
    writeState(state);
    refreshSaveButtons();
    renderSavedPage();
  }
});

function init() {
  const state = readState();
  updateSavedBadge(state.saved.length);
  updateHomeSummary(state);
  addDocumentSaveControl();
  addSubjectSaveControl();
  addDirectorySaveActions();
  renderSavedPage();
  setupTasks();
  setupGlobalSearch();
  refreshSaveButtons();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true});
else init();
