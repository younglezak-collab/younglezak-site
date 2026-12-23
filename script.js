// YOUNGLEZAK site content
// Add beats by copying an object below. Audio paths are relative to this project.
// Example: audio: "assets/beats/my-beat.mp3"
const BEATS = [
  // Replace these examples with your own beat files and titles.
  { year: 2026, title: "GLASS TEETH (DEMO)", type: "UNRELEASED / DEMO", audio: "", tags: "experimental, trap" },
  { year: 2026, title: "NO SIGNAL", type: "BEAT ARCHIVE", audio: "", tags: "rage, glitch" },
  { year: 2025, title: "DUST IN THE BUFFER", type: "BEAT ARCHIVE", audio: "", tags: "ambient, trap" },
  { year: 2025, title: "REDLINE_04", type: "BEAT ARCHIVE", audio: "", tags: "rage, distorted" },
  { year: 2024, title: "FIRST CONTACT", type: "EARLY ARCHIVE", audio: "", tags: "archive" }
];

const PRODUCTIONS = [
  // Replace placeholder entries with real releases and URLs.
  { title: "YOUR TRACK TITLE", artist: "ARTIST NAME", year: "2026", role: "PRODUCER", streaming: "", genius: "" },
  { title: "ANOTHER RELEASE", artist: "ARTIST NAME", year: "2025", role: "PRODUCER / CO-PRODUCER", streaming: "", genius: "" }
];

const years = [2026, 2025, 2024];
let activeYear = 2026;
const yearCards = document.querySelector("#yearCards");
const beatList = document.querySelector("#beatList");
const archiveLabel = document.querySelector("#archiveLabel");
const search = document.querySelector("#search");

function renderYears() {
  yearCards.innerHTML = "";
  years.forEach((year, i) => {
    const count = BEATS.filter(b => b.year === year).length;
    const button = document.createElement("button");
    button.className = "year-card" + (activeYear === year ? " active" : "");
    button.dataset.ghost = String(year).slice(-2);
    button.innerHTML = `<span class="arrow">↗</span><strong>${year}</strong><small>${count} archive ${count === 1 ? "entry" : "entries"}</small>`;
    button.addEventListener("click", () => { activeYear = year; renderYears(); renderBeats(); });
    yearCards.appendChild(button);
  });
}
function renderBeats() {
  archiveLabel.textContent = `${activeYear} / BEAT ARCHIVE`;
  const q = search.value.trim().toLowerCase();
  const items = BEATS.filter(b => b.year === activeYear && `${b.title} ${b.type} ${b.tags || ""}`.toLowerCase().includes(q));
  beatList.innerHTML = "";
  if (!items.length) {
    beatList.innerHTML = `<div class="empty">NO BEATS FOUND FOR THIS YEAR. ADD YOUR AUDIO AND METADATA IN SCRIPT.JS.</div>`;
    return;
  }
  items.forEach((beat, i) => {
    const row = document.createElement("article");
    row.className = "track";
    const audio = beat.audio ? `<audio controls preload="none" src="${escapeAttr(beat.audio)}">Your browser does not support audio.</audio>` : "";
    row.innerHTML = `<div class="track-no">${String(i + 1).padStart(2, "0")}</div><div><div class="track-title">${escapeHTML(beat.title)}</div><div class="track-meta">${escapeHTML(beat.type || "BEAT")} ${beat.tags ? " / " + escapeHTML(beat.tags) : ""}</div>${audio}</div><div class="track-actions">${beat.audio ? `<a class="iconbtn" href="${escapeAttr(beat.audio)}" download>DOWNLOAD ↧</a>` : `<span class="mono" style="color:#666">AUDIO NOT ADDED</span>`}</div>`;
    beatList.appendChild(row);
  });
}
function renderProductions() {
  const list = document.querySelector("#productionList");
  list.innerHTML = "";
  PRODUCTIONS.forEach((p, i) => {
    const row = document.createElement("article");
    row.className = "production";
    const link = (url, label) => url ? `<a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : `<span style="color:#666">${label}</span>`;
    row.innerHTML = `<div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.artist)} / ${escapeHTML(p.year)} / ${escapeHTML(p.role || "PRODUCTION")}</p></div><div class="prod-links">${link(p.streaming,"STREAMING")}${link(p.genius,"GENIUS")}</div>`;
    list.appendChild(row);
  });
}
function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function escapeAttr(s) { return escapeHTML(s); }
search.addEventListener("input", renderBeats);
document.querySelectorAll("[data-placeholder-link]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); alert("Edit this social link in index.html and add your real profile URL."); }));
document.querySelector("#yearNow").textContent = new Date().getFullYear();
renderYears(); renderBeats(); renderProductions();
