const search = document.getElementById("subjectQuery");
const items = Array.from(document.querySelectorAll("#subjectDirectory > a"));
const count = document.getElementById("subjectCount");
const empty = document.getElementById("noSubjects");

function filterSubjects() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach(item => {
    const haystack = (item.dataset.search + " " + item.textContent).toLowerCase();
    const matches = haystack.includes(q);
    item.hidden = !matches;
    if (matches) shown++;
  });
  count.textContent = shown + (shown === 1 ? " subject page" : " subject pages");
  empty.hidden = shown !== 0;
}
search.addEventListener("input", filterSubjects);
filterSubjects();