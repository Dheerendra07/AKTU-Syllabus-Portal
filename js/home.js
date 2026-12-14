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
