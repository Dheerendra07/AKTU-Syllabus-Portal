import { documents } from "./documents-data.js";

const list = document.getElementById("documentList");
const search = document.getElementById("documentSearch");
const year = document.getElementById("yearFilter");
const branch = document.getElementById("branchFilter");
const session = document.getElementById("sessionFilter");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");

const esc = (value) => String(value).replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

function documentRow(doc) {
  return '<article class="register-row">' +
    '<div class="register-year"><span class="year-ordinal">' + esc(doc.year.padStart(2,"0")) + '</span><span>' + esc(doc.level) + '</span></div>' +
    '<div class="register-document"><a href="document.html?id=' + encodeURIComponent(doc.id) + '">' + esc(doc.title) + '</a><p>' + esc(doc.coverage) + '</p></div>' +
    '<div class="register-session"><strong>' + esc(doc.session.replace("-", "–")) + '</strong><span>Effective session</span></div>' +
    '<div class="register-semesters"><span>' + esc(doc.semesters) + '</span><small>Semesters</small></div>' +
    '<div class="register-source"><span>' + esc(doc.sourceHost) + '</span><div class="register-actions"><a href="' + esc(doc.url) + '" target="_blank" rel="noopener noreferrer">Source PDF <svg><use href="#icon-arrow-up-right"></use></svg></a><button class="save-resource-button" type="button" data-save-document="' + esc(doc.id) + '" aria-label="Save ' + esc(doc.title) + '" title="Save to My Study Desk"><svg><use href="#icon-bookmark"></use></svg><span>Save</span></button></div></div>' +
    '</article>';
}

function render() {
  const q = (search.value || "").trim().toLowerCase();
  const selectedYear = year.value;
  const selectedBranch = branch.value;
  const selectedSession = session.value;
  const filtered = documents.filter(doc => {
    const haystack = [doc.id, doc.year, doc.title, doc.shortTitle, doc.coverage, doc.sourceHost, doc.session, doc.semesters, doc.level, doc.publisher, doc.sourceNote, doc.fileName, ...(doc.branches || [])].join(" ").toLowerCase();
    return (!q || haystack.includes(q)) &&
      (!selectedYear || doc.year === selectedYear) &&
      (!selectedBranch || doc.branches.includes(selectedBranch)) &&
      (!selectedSession || doc.session === selectedSession);
  });
  list.innerHTML = filtered.map(documentRow).join("");
  count.textContent = filtered.length + (filtered.length === 1 ? " document" : " documents");
  empty.hidden = filtered.length !== 0;
  list.hidden = filtered.length === 0;
}
[search, year, branch, session].forEach(el => el.addEventListener(el === search ? "input" : "change", render));
document.getElementById("clearFilters").addEventListener("click", () => {
  search.value = ""; year.value = ""; branch.value = ""; session.value = ""; render();
});
const params = new URLSearchParams(window.location.search);
if (params.has("q")) search.value = params.get("q");
if (params.has("year")) year.value = params.get("year");
if (params.has("branch")) branch.value = params.get("branch");
render();