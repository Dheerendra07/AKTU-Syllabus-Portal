import { documents } from "./documents-data.js";

const form = document.getElementById("batchFinder");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const selectedYear = document.getElementById("academicYear").value;
    const selectedBranch = document.getElementById("branch").value;
    const match = documents.find(item => item.year === selectedYear && item.branches.includes(selectedBranch));
    if (match) {
      window.location.href = "document.html?id=" + encodeURIComponent(match.id);
      return;
    }
    const params = new URLSearchParams({year:selectedYear,branch:selectedBranch});
    window.location.href = "syllabus.html?" + params.toString();
  });
}