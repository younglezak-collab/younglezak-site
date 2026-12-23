
const BEATS = [
  {
    year: 2024,
    title: "h0ll0w",
    type: "OFFSALE",
    audio: "assets/beats/h0ll0w.mp3",
    tags: "Am / 128 BPM"
  }
];

const PRODUCTIONS = [
  {
    title: "TRACK",
    artist: "Ferro",
    year: 2025,
    date: "09 JUL 2025",
    role: "PRODUCER",
    streaming: "https://open.spotify.com/album/2K0pWRQ0ijbssyh0375FG3",
    spotifyEmbed: "https://open.spotify.com/embed/album/2K0pWRQ0ijbssyh0375FG3",
    genius: "https://genius.com/Ferroypv-track-lyrics"
  },
  {
    title: "DRILL",
    artist: "Ferro",
    year: 2025,
    date: "16 MAY 2025",
    role: "PRODUCER",
    streaming: "https://open.spotify.com/track/5NKIPa895NFo7ZkMil78sW",
    spotifyEmbed: "https://open.spotify.com/embed/track/5NKIPa895NFo7ZkMil78sW",
    genius: "https://genius.com/Ferroypv-drill-lyrics"
  }
];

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
    const label = btn.querySelector("span");

    if (label) {
      label.textContent =
        `${count} FILE${count === 1 ? "" : "S"} / OPEN ↗`;
    }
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
    `${b.title} ${b.type} ${b.tags || ""}`
      .toLowerCase()
      .includes(q)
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
      <div class="track-num">
        ${String(i + 1).padStart(2, "0")}
      </div>

      <div class="beat-content">
        <div class="track-title">${safe(b.title)}</div>
        <div class="track-meta">${safe(b.tags || "")}</div>

        ${
          b.audio
            ? `<div class="custom-player">
                 <button class="play-button"
                         type="button"
                         aria-label="Play">▶</button>
                 <span class="player-status">READY</span>
                 <input class="player-seek"
                        type="range"
                        min="0"
                        max="1000"
                        value="0"
                        step="1"
                        aria-label="Pozycja utworu">
                 <span class="player-time">0:00 / 0:00</span>
               </div>`
            : ""
        }
      </div>

      <div class="beat-status">${safe(b.type)}</div>
    `;

    beatList.appendChild(row);

    if (!b.audio) return;

    const player = row.querySelector(".custom-player");
    const audio = new Audio(b.audio);
    audio.preload = "metadata";

    const playButton = player.querySelector(".play-button");
    const status = player.querySelector(".player-status");
    const seek = player.querySelector(".player-seek");
    const time = player.querySelector(".player-time");

    function updateTime() {
      time.textContent =
        `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;

      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        seek.value = String(
          Math.round((audio.currentTime / audio.duration) * 1000)
        );
      }
    }

    playButton.addEventListener("click", async () => {
      if (audio.paused) {
        document.querySelectorAll(".custom-player").forEach(other => {
          if (other !== player && other._audio) {
            other._audio.pause();
            other.querySelector(".play-button").textContent = "▶";
            other.querySelector(".player-status").textContent = "PAUSED";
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

    seek.addEventListener("input", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime =
          (Number(seek.value) / 1000) * audio.duration;
        updateTime();
      }
    });

    audio.addEventListener("loadedmetadata", updateTime);
    audio.addEventListener("timeupdate", updateTime);

    audio.addEventListener("ended", () => {
      playButton.textContent = "▶";
      status.textContent = "FINISHED";
      seek.value = "0";
      updateTime();
    });

    audio.addEventListener("error", () => {
      status.textContent = "UNAVAILABLE";
    });

    player._audio = audio;
  });
}

function renderProductions() {
  const target = document.querySelector("#production-list");
  target.innerHTML = "";

  PRODUCTIONS.forEach(p => {
    const links = [];

    if (p.streaming) {
      links.push(
        `<a href="${safe(p.streaming)}"
            target="_blank"
            rel="noopener noreferrer">SPOTIFY ↗</a>`
      );
    }

    if (p.genius) {
      links.push(
        `<a href="${safe(p.genius)}"
            target="_blank"
            rel="noopener noreferrer">GENIUS ↗</a>`
      );
    }

    const row = document.createElement("article");
    row.className = "production-row";

    row.innerHTML = `
      <div class="production-info">
        <h3>${safe(p.title)}</h3>
        <p>
          ${safe(p.artist)}
          / ${safe(p.date || p.year)}
          / ${safe(p.role || "PRODUCER")}
        </p>
      </div>

      <div class="production-links">
        ${links.join("")}
      </div>

      ${
        p.spotifyEmbed
          ? `<iframe
               class="spotify-embed"
               style="border-radius:12px; margin-top:12px;"
               src="${safe(p.spotifyEmbed)}"
               width="100%"
               height="152"
               frameborder="0"
               allowfullscreen
               allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
               loading="lazy">
             </iframe>`
          : ""
      }
    `;

    target.appendChild(row);
  });
}

if (yearSelect) {
  yearSelect.addEventListener("click", e => {
    const btn = e.target.closest("[data-year]");
    if (!btn) return;

    activeYear = Number(btn.dataset.year);

    renderYears();
    renderBeats();
  });
}

if (search) {
  search.addEventListener("input", renderBeats);
}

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
})
  .formatToParts(new Date())
  .find(p => p.type === "timeZoneName")?.value || "Europe/Warsaw";

function updateClocks() {
  const now = new Date();

  const localDate = document.querySelector("#local-date");
  const localTime = document.querySelector("#local-time");
  const localZone = document.querySelector("#local-zone");
  const footerYear = document.querySelector("#footer-year");

  if (localDate) localDate.textContent = dateFormatter.format(now);
  if (localTime) localTime.textContent = timeFormatter.format(now);

  if (localZone) {
    localZone.textContent =
      `WARSAW / ${zoneLabel} / LIVE SYSTEM CLOCK`;
  }

  if (footerYear) {
    footerYear.textContent =
      new Intl.DateTimeFormat("en", {
        year: "numeric",
        timeZone: "Europe/Warsaw"
      }).format(now);
  }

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
  max-width: 560px;
  font-family: monospace;
  font-size: 11px;
}

.play-button {
  flex-shrink: 0;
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

.player-seek {
  flex: 1;
  min-width: 50px;
  height: 3px;
  margin: 0;
  accent-color: #b7ff00;
  cursor: pointer;
}

.player-time {
  min-width: 78px;
  text-align: right;
  white-space: nowrap;
}

.beat-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.beat-content {
  flex: 1;
  min-width: 0;
}

.beat-status {
  flex-shrink: 0;
  align-self: center;
  font-family: monospace;
  font-size: 11px;
  letter-spacing: 1.5px;
  color: #b7ff00;
  text-align: right;
}

.spotify-embed {
  display: block;
  border: 0;
  max-width: 100%;
}

@media (max-width: 600px) {
  .custom-player {
    flex-wrap: wrap;
    gap: 8px;
  }

  .player-seek {
    order: 3;
    flex-basis: 100%;
  }

  .beat-status {
    font-size: 10px;
  }
}
`;

document.head.appendChild(playerStyle);

renderYears();
renderBeats();
renderProductions();
updateClocks();

setInterval(updateClocks, 1000);
