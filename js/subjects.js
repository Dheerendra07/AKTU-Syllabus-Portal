const search = document.getElementById("subjectQuery");
const directory = document.getElementById("subjectDirectory");
const count = document.getElementById("subjectCount");
const empty = document.getElementById("noSubjects");

function filterSubjects() {
  if (!search || !directory) return;
  const q = search.value.trim().toLowerCase();
  const items = Array.from(directory.querySelectorAll("a[data-search]"));
  let shown = 0;
  items.forEach(item => {
    const haystack = ((item.dataset.search || "") + " " + item.textContent).toLowerCase();
    const matches = haystack.includes(q);
    const row = item.closest(".subject-directory-item") || item;
    row.hidden = !matches;
    if (matches) shown++;
  });
  if (count) count.textContent = shown + (shown === 1 ? " subject page" : " subject pages");
  if (empty) empty.hidden = shown !== 0;
}
search?.addEventListener("input",filterSubjects);
filterSubjects();
