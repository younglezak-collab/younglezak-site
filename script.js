
const BEATS = [
  {
    year: 2024,
    title: "h0ll0w",
    type: "OFFSALE",
    audio: "assets/beats/h0ll0w.mp3",
    tags: "A minor / 128 BPM"
  }
];

const PRODUCTIONS = [];

const years = [2026, 2025, 2024];
let activeYear = 2024;

const yearSelect = document.querySelector("#year-select");
const beatList = document.querySelector("#beat-list");
const search = document.querySelector("#beat-search");

function safe(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function renderYears() {
  document.querySelectorAll(".year-button").forEach(btn => {
    const year = Number(btn.dataset.year);
    btn.classList.toggle("active", year === activeYear);

    const count = BEATS.filter(b => b.year === year).length;
    btn.querySelector("span").textContent =
      `${count} FILE${count === 1 ? "" : "S"} / OPEN ↗`;
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function renderBeats() {
  document.querySelector("#archive-label").textContent =
    `/BEATS/${activeYear}`;

  const q = search.value.trim().toLowerCase();

  const items = BEATS.filter(b =>
    b.year === activeYear &&
    `${b.title} ${b.type} ${b.tags || ""}`.toLowerCase().includes(q)
  );

  beatList.innerHTML = "";

  if (!items.length) {
    beatList.innerHTML = '<div class="empty">NO FILES</div>';
    return;
  }

  items.forEach((b, i) => {
    const row = document.createElement("article");
    row.className = "beat-row";

    row.innerHTML = `
      <div class="track-num">${String(i + 1).padStart(2, "0")}</div>
      <div class="beat-content">
        <div class="track-title">${safe(b.title)}</div>
        <div class="track-meta">${safe(b.type)} / ${safe(b.tags)}</div>
        ${
          b.audio
            ? `<div class="custom-player">
                 <button class="play-button" type="button" aria-label="Play">▶</button>
                 <span class="player-status">READY</span>
                 <div class="player-track"><div class="player-progress"></div></div>
                 <span class="player-time">0:00</span>
               </div>`
            : ""
        }
      </div>
    `;

    beatList.appendChild(row);

    if (!b.audio) return;

    const player = row.querySelector(".custom-player");
    const audio = new Audio(b.audio);
    audio.preload = "none";

    const playButton = player.querySelector(".play-button");
    const status = player.querySelector(".player-status");
    const progress = player.querySelector(".player-progress");
    const time = player.querySelector(".player-time");

    playButton.addEventListener("click", async () => {
      if (audio.paused) {
        document.querySelectorAll(".custom-player").forEach(other => {
          if (other !== player && other._audio) {
            other._audio.pause();
            other._audio.currentTime = 0;
            other.querySelector(".play-button").textContent = "▶";
            other.querySelector(".player-status").textContent = "READY";
            other.querySelector(".player-progress").style.width = "0%";
            other.querySelector(".player-time").textContent = "0:00";
          }
        });

        try {
          await audio.play();
          playButton.textContent = "Ⅱ";
          status.textContent = "PLAYING";
        } catch {
          status.textContent = "UNAVAILABLE";
        }
      } else {
        audio.pause();
        playButton.textContent = "▶";
        status.textContent = "PAUSED";
      }
    });

    player._audio = audio;

    audio.addEventListener("timeupdate", () => {
      progress.style.width = `${
        audio.duration ? (audio.currentTime / audio.duration) * 100 : 0
      }%`;
      time.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener("ended", () => {
      playButton.textContent = "▶";
      status.textContent = "FINISHED";
      progress.style.width = "0%";
      time.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("error", () => {
      status.textContent = "UNAVAILABLE";
    });
  });
}

function renderProductions() {
  const target = document.querySelector("#production-list");
  target.innerHTML = "";

  PRODUCTIONS.forEach(p => {
    const links = [];

    if (p.streaming) {
      links.push(
        `<a href="${safe(p.streaming)}" target="_blank" rel="noopener noreferrer">STREAMING ↗</a>`
      );
    }

    if (p.genius) {
      links.push(
        `<a href="${safe(p.genius)}" target="_blank" rel="noopener noreferrer">GENIUS ↗</a>`
      );
    }

    const row = document.createElement("article");
    row.className = "production-row";

    row.innerHTML = `
      <div>
        <h3>${safe(p.title)}</h3>
        <p>${safe(p.artist)} / ${safe(p.year)} / ${safe(p.role || "PRODUCER")}</p>
      </div>
      <div class="production-links">${links.join("")}</div>
    `;

    target.appendChild(row);
  });
}

yearSelect.addEventListener("click", e => {
  const btn = e.target.closest("[data-year]");
  if (!btn) return;

  activeYear = Number(btn.dataset.year);
  renderYears();
  renderBeats();
});

search.addEventListener("input", renderBeats);

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Warsaw",
  day: "2-digit",
  month: "2-digit",
  year: "numeric"
});

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Warsaw",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23"
});

const zoneLabel = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Warsaw",
  timeZoneName: "short"
}).formatToParts(new Date())
  .find(p => p.type === "timeZoneName")?.value || "Europe/Warsaw";

function updateClocks() {
  const now = new Date();

  document.querySelector("#local-date").textContent =
    dateFormatter.format(now);

  document.querySelector("#local-time").textContent =
    timeFormatter.format(now);

  document.querySelector("#local-zone").textContent =
    `WARSAW / ${zoneLabel} / LIVE SYSTEM CLOCK`;

  document.querySelector("#footer-year").textContent =
    new Intl.DateTimeFormat("en", {
      year: "numeric",
      timeZone: "Europe/Warsaw"
    }).format(now);

  document.querySelectorAll("[data-clock]").forEach(el => {
    el.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: el.dataset.clock,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(now);
  });

  document.querySelectorAll("[data-date]").forEach(el => {
    el.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: el.dataset.date,
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(now);
  });
}

const playerStyle = document.createElement("style");
playerStyle.textContent = `
.custom-player {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  max-width: 460px;
  font-family: monospace;
  font-size: 11px;
}
.play-button {
  background: transparent;
  color: inherit;
  border: 1px solid currentColor;
  width: 34px;
  height: 30px;
  cursor: pointer;
}
.player-status {
  min-width: 62px;
  letter-spacing: 1px;
}
.player-track {
  flex: 1;
  height: 3px;
  background: currentColor;
  opacity: .3;
  overflow: hidden;
}
.player-progress {
  width: 0%;
  height: 100%;
  background: currentColor;
  opacity: 1;
}
.player-time {
  min-width: 34px;
  text-align: right;
}
`;
document.head.appendChild(playerStyle);

renderYears();
renderBeats();
renderProductions();
updateClocks();
setInterval(updateClocks, 1000);
