import { documents } from "./documents-data.js";

const form = document.getElementById("batchFinder");
const yearSelect = document.getElementById("academicYear");
const branchSelect = document.getElementById("branch");
const preferenceKey = "aktu:academic-preference:v1";

try {
  const preferences = JSON.parse(localStorage.getItem(preferenceKey) || "{}");
  if (preferences.year && yearSelect) yearSelect.value = preferences.year;
  if (preferences.branch && branchSelect) branchSelect.value = preferences.branch;
} catch (error) {
  console.warn("Academic preferences could not be read.", error);
}

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const selectedYear = yearSelect.value;
    const selectedBranch = branchSelect.value;
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({year:selectedYear,branch:selectedBranch}));
    } catch (error) {
      console.warn("Academic preferences could not be saved.", error);
    }
    const match = documents.find(item => item.year === selectedYear && item.branches.includes(selectedBranch));
    if (match) {
      window.location.href = "document.html?id=" + encodeURIComponent(match.id);
      return;
    }
    const params = new URLSearchParams({year:selectedYear,branch:selectedBranch});
    window.location.href = "syllabus.html?" + params.toString();
  });
}

function updateDeskSummary() {
  try {
    const state = JSON.parse(localStorage.getItem("aktu:study-desk:v1") || "{}");
    const saved = Array.isArray(state.saved) ? state.saved.length : 0;
    const recent = Array.isArray(state.recent) ? state.recent.length : 0;
    const savedEl = document.getElementById("homeSavedCount");
    const recentEl = document.getElementById("homeRecentCount");
    if (savedEl) savedEl.textContent = saved ? saved + (saved === 1 ? " saved reference" : " saved references") : "No saved items yet";
    if (recentEl) recentEl.textContent = recent ? recent + (recent === 1 ? " recently opened item" : " recently opened items") : "Recently opened items appear here";
  } catch (error) {
    console.warn("Study desk summary unavailable.", error);
  }
}
updateDeskSummary();


const yearExplorer = document.getElementById("yearExplorerContent");
const yearExplorerPanel = document.getElementById("yearExplorerPanel");
const yearTabs = Array.from(document.querySelectorAll("[data-year-tab]"));
const yearMeta = {
  "1": {name:"First year", ordinal:"01", semesters:["I","II"]},
  "2": {name:"Second year", ordinal:"02", semesters:["III","IV"]},
  "3": {name:"Third year", ordinal:"03", semesters:["V","VI"]},
  "4": {name:"Fourth year", ordinal:"04", semesters:["VII","VIII"]}
};

function escapeMarkup(value) {
  return String(value).replace(/[&<>"]/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"
  }[character]));
}

function renderYearExplorer(selectedYear) {
  if (!yearExplorer || !yearExplorerPanel) return;
  const meta = yearMeta[selectedYear];
  const doc = documents.find(item => item.year === selectedYear);
  if (!meta || !doc) {
    yearExplorer.innerHTML = '<div class="year-explorer-empty"><strong>Document not listed yet</strong><p>There is no source document currently listed for this year.</p><a href="syllabus.html">View the source register</a></div>';
    return;
  }

  const session = escapeMarkup(doc.session.replace("-", "–"));
  const coverage = escapeMarkup(doc.coverage);
  const source = escapeMarkup(doc.sourceHost);
  const semesterCards = meta.semesters.map((semester, index) => {
    const ordinal = String(index + 1).padStart(2, "0");
    return '<a class="semester-entry-card" href="document.html?id=' + encodeURIComponent(doc.id) + '">' +
      '<div class="semester-entry-top"><span>SEMESTER ' + semester + '</span><span>' + ordinal + ' / 02</span></div>' +
      '<span class="semester-entry-number">' + semester + '</span>' +
      '<h4>Semester ' + semester + '</h4>' +
      '<p>Included in the ' + escapeMarkup(meta.name.toLowerCase()) + ' syllabus document.</p>' +
      '<span class="semester-entry-action">Open year document <svg aria-hidden="true"><use href="#icon-arrow-up-right"></use></svg></span>' +
    '</a>';
  }).join("");

  yearExplorer.innerHTML =
    '<div class="year-explorer-heading">' +
      '<div><p class="section-index">' + meta.ordinal + ' / SELECTED YEAR</p>' +
      '<h3>' + meta.name + '</h3><p>' + coverage + '</p></div>' +
      '<div class="year-session"><span>EFFECTIVE SESSION</span><strong>' + session + '</strong><small>As listed on the source PDF</small></div>' +
    '</div>' +
    '<div class="semester-card-grid">' + semesterCards + '</div>' +
    '<p class="year-source-note"><svg aria-hidden="true"><use href="#icon-info"></use></svg><span>Both semester entries open the same year-level source PDF from ' + source + '. They are not separate semester files.</span></p>';
}

function selectAcademicYear(selectedYear, moveFocus = false) {
  yearTabs.forEach(tab => {
    const active = tab.dataset.yearTab === selectedYear;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && yearExplorerPanel) yearExplorerPanel.setAttribute("aria-labelledby", tab.id);
    if (active && moveFocus) tab.focus();
  });
  renderYearExplorer(selectedYear);
}

yearTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectAcademicYear(tab.dataset.yearTab));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % yearTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + yearTabs.length) % yearTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = yearTabs.length - 1;
    selectAcademicYear(yearTabs[nextIndex].dataset.yearTab, true);
  });
});

if (yearTabs.length) selectAcademicYear("4");
