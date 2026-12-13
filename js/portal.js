import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

const finder = document.getElementById("semesterFinder");
if (finder) {
  const routes = {
    first: { odd: "semesters/first-year-odd.html", even: "semesters/first-year-even.html" },
    second: { odd: "semesters/second-year-odd.html", even: "semesters/second-year-even.html" },
    third: { odd: "semesters/third-year-odd.html", even: "semesters/third-year-even.html" },
    fourth: { odd: "semesters/fourth-year-odd.html", even: "semesters/fourth-year-even.html" }
  };
  finder.addEventListener("submit", event => {
    event.preventDefault();
    const year = document.getElementById("yearSelect")?.value;
    const semester = document.getElementById("semesterSelect")?.value;
    const target = routes[year]?.[semester];
    const message = document.getElementById("finderMessage");
    if (!target) {
      if (message) message.textContent = "Please choose a valid year and semester.";
      return;
    }
    window.location.href = target;
  });
}

const search = document.getElementById("subjectSearch");
const cards = Array.from(document.querySelectorAll("[data-subject-card]"));
const empty = document.getElementById("searchEmpty");
if (search && cards.length) {
  search.addEventListener("input", () => {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      const match = (card.dataset.search || card.textContent).toLowerCase().includes(term);
      card.hidden = !match;
      if (match) count++;
    });
    if (empty) empty.hidden = count !== 0;
  });
}

const login = document.getElementById("loginNav");
const logout = document.getElementById("logoutBtn");
if (login && logout) {
  onAuthStateChanged(auth, user => {
    login.hidden = Boolean(user);
    logout.hidden = !user;
  });
  logout.addEventListener("click", async () => {
    logout.disabled = true;
    logout.textContent = "Signing out…";
    try { await signOut(auth); }
    catch (error) {
      console.error("Sign out failed:", error);
      logout.textContent = "Try again";
      logout.disabled = false;
    }
  });
}
