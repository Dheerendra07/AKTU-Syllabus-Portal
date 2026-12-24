import { documents } from "./documents-data.js";

const root = document.getElementById("academicSpaces");
const query = document.getElementById("dashboardSearch");
const colors = ["green","blue","orange","coral"];
const yearPages = {"1":"first-year.html","2":"second-year.html","3":"third-year.html","4":"fourth-year.html"};
const romans = {
  "I–II":["I","II"],
  "III–IV":["III","IV"],
  "V–VI":["V","VI"],
  "VII–VIII":["VII","VIII"]
};

const safe = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[char]));

function renderSpaces(searchValue = "") {
  if (!root) return;
  const term = searchValue.trim().toLowerCase();
  const visible = documents.filter(doc => {
    const haystack = [doc.level,doc.title,doc.shortTitle,doc.session,doc.coverage,...doc.branches].join(" ").toLowerCase();
    return !term || haystack.includes(term);
  });
  root.innerHTML = visible.map((doc,index) => {
    const originalIndex = documents.indexOf(doc);
    const semesters = romans[doc.semesters] || doc.semesters.split(/[–-]/);
    const romanA = semesters[0] || "I";
    const romanB = semesters[1] || "II";
    const yearNumber = String(Number(doc.year)).padStart(2,"0");
    const documentUrl = "document.html?id=" + encodeURIComponent(doc.id);
    const session = safe(doc.session.replace("-","–"));
    const yearPage = "years/" + (yearPages[doc.year] || "first-year.html");
    const level = safe(doc.level);
    const cover = safe(doc.shortTitle);
    const host = safe(doc.sourceHost);
    return '<article class="space-card">' +
      '<div class="space-card-top space-card-top--' + colors[originalIndex % colors.length] + '" data-index="' + yearNumber + '">' +
        '<div class="space-card-type"><span>ACADEMIC YEAR / ' + yearNumber + '</span><span>' + session + '</span></div>' +
        '<div><h3>' + level + '</h3><p>SEMESTERS ' + safe(doc.semesters) + '</p></div>' +
      '</div>' +
      '<div class="space-card-body">' +
        '<span class="space-next-label">NEXT ACTION</span>' +
        '<span class="space-next-title">' + cover + '</span>' +
        '<div class="space-semester-actions">' +
          '<a href="' + yearPage + '">Explore year <svg><use href="#icon-arrow-up-right"></use></svg></a>' +
          '<a href="' + documentUrl + '">Source PDF <svg><use href="#icon-file"></use></svg></a>' +
        '</div>' +
        '<div class="space-card-foot"><svg><use href="#icon-file"></use></svg><span>' + host + '</span></div>' +
      '</div>' +
    '</article>';
  }).join("");
  if (!visible.length) {
    root.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><h2>No learning space found</h2><p>Try a year, branch or session name.</p></div>';
  }
}

renderSpaces();
query?.addEventListener("input",() => renderSpaces(query.value));

try {
  const state = JSON.parse(localStorage.getItem("aktu:study-desk:v1") || "{}");
  const saved = Array.isArray(state.saved) ? state.saved.length : 0;
  const metric = document.getElementById("dashboardSavedMetric");
  if (metric) metric.textContent = String(saved);
} catch (error) {
  console.warn("Study Desk summary unavailable.",error);
}
