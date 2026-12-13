import { documents } from "./documents-data.js";

const params = new URLSearchParams(window.location.search);
const requested = params.get("id");
const doc = documents.find(item => item.id === requested);
const title = document.getElementById("documentTitle");
const subtitle = document.getElementById("documentSubtitle");
const metadata = document.getElementById("documentMetadata");
const viewer = document.getElementById("pdfViewer");
const source = document.getElementById("openSource");
const sourceSecondary = document.getElementById("openSourceSecondary");
const filename = document.getElementById("pdfFilename");

if (!doc) {
  title.textContent = "Document not found";
  subtitle.textContent = "This document is not part of the current syllabus register.";
  metadata.innerHTML = "";
  viewer.remove();
  source.hidden = true;
  sourceSecondary.hidden = true;
  filename.textContent = "No source selected";
} else {
  document.title = doc.title + " — AKTU Academic Index";
  title.textContent = doc.title;
  subtitle.textContent = doc.coverage;
  filename.textContent = doc.fileName;
  [source, sourceSecondary].forEach(link => { link.href = doc.url; });
  viewer.src = doc.url + "#view=FitH";
  viewer.title = doc.title + " — external PDF preview";
  metadata.innerHTML = [
    ["Effective session", doc.session.replace("-", "–")],
    ["Coverage", doc.semesters],
    ["Source host", doc.sourceHost],
    ["Source type", doc.sourceType]
  ].map(([key, value]) => '<div><span>' + key + '</span><strong>' + value + '</strong></div>').join("");
  const notice = document.querySelector(".reader-notice p");
  notice.textContent = doc.sourceNote + " The file opens from " + doc.sourceHost + "; no copy is stored in this project. Confirm the scheme with your college for your admission batch.";
}