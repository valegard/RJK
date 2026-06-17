const STREAM_URL = "https://example.com/stream.mp3"; // <- TU PODMIENISZ

const audio = document.getElementById("stream");
const btn = document.getElementById("playBtn");
const status = document.getElementById("status");

audio.src = STREAM_URL;

btn.addEventListener("click", async () => {
  if (audio.paused) {
    await audio.play();
    status.textContent = "LIVE";
    btn.textContent = "⏸ STOP";
    document.getElementById("logo").classList.add("live");
  } else {
    audio.pause();
    status.textContent = "OFFLINE";
    btn.textContent = "▶ SŁUCHAJ NA ŻYWO";
    document.getElementById("logo").classList.remove("live");
  }
});

// MOCK DATA (API-ready placeholders)
document.getElementById("nowPlaying").innerText =
  "Konstanty Radio – stream live";

document.getElementById("news").innerHTML =
  "• moduł gotowy pod CMS";

document.getElementById("env").innerHTML =
  "• pogoda API-ready<br>• pyłki API-ready";

document.getElementById("artists").innerHTML =
  "• artyści lokalni (CMS-ready)";