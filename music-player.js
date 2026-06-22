const bgmTracks = [
  {
    title: "友谊号 巡游主题歌",
    src: "Music/bgm-main.m4a"
  }
];

const musicCard = document.querySelector(".music-card");
const audioPlayer = document.querySelector("#audioPlayer");
const trackTitle = document.querySelector("#trackTitle");
const trackList = document.querySelector("#trackList");
const playPause = document.querySelector("#playPause");
const prevTrack = document.querySelector("#prevTrack");
const nextTrack = document.querySelector("#nextTrack");
const randomTrack = document.querySelector("#randomTrack");
const musicProgress = document.querySelector("#musicProgress");
const currentTime = document.querySelector("#currentTime");
const durationTime = document.querySelector("#durationTime");

let activeTrackIndex = 0;
let hasUserStartedAudio = false;

function formatDuration(seconds) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function updateMusicProgress() {
  currentTime.textContent = formatDuration(audioPlayer.currentTime);
  durationTime.textContent = formatDuration(audioPlayer.duration);

  if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
    musicProgress.value = String((audioPlayer.currentTime / audioPlayer.duration) * 100);
  } else {
    musicProgress.value = "0";
  }
}

function renderTrackList() {
  trackList.innerHTML = "";

  if (bgmTracks.length === 0) {
    trackTitle.textContent = "还没有配置 BGM";
    trackList.textContent = "把音乐放进 Music 目录后，在 music-player.js 里添加一条配置。";
    return;
  }

  bgmTracks.forEach((track, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `track-item${index === activeTrackIndex ? " is-active" : ""}`;
    item.textContent = track.title;
    item.title = track.title;
    item.addEventListener("click", () => setActiveTrack(index, true));
    trackList.appendChild(item);
  });
}

function setActiveTrack(index, shouldPlay = false) {
  if (bgmTracks.length === 0) {
    return;
  }

  activeTrackIndex = (index + bgmTracks.length) % bgmTracks.length;
  audioPlayer.src = bgmTracks[activeTrackIndex].src;
  trackTitle.textContent = bgmTracks[activeTrackIndex].title;
  musicProgress.value = "0";
  currentTime.textContent = "0:00";
  durationTime.textContent = "0:00";
  renderTrackList();

  if (shouldPlay) {
    playCurrentTrack();
  }
}

function playCurrentTrack() {
  return audioPlayer.play().then(() => {
    hasUserStartedAudio = true;
  }).catch(() => {});
}

function playRandomTrack() {
  if (bgmTracks.length === 0) {
    trackTitle.textContent = "还没有配置 BGM";
    return;
  }

  if (bgmTracks.length === 1) {
    setActiveTrack(0, true);
    return;
  }

  let nextIndex = activeTrackIndex;
  while (nextIndex === activeTrackIndex) {
    nextIndex = Math.floor(Math.random() * bgmTracks.length);
  }

  setActiveTrack(nextIndex, true);
}

function bindMusicPlayer() {
  playPause.addEventListener("click", () => {
    if (bgmTracks.length === 0) {
      trackTitle.textContent = "还没有配置 BGM";
      return;
    }

    if (audioPlayer.paused) {
      playCurrentTrack();
    } else {
      audioPlayer.pause();
    }
  });

  musicCard.addEventListener("click", (event) => {
    if (event.target.closest("button") || event.target.closest("input")) {
      return;
    }

    if (audioPlayer.paused) {
      playCurrentTrack();
    }
  });

  document.addEventListener(
    "pointerdown",
    () => {
      if (!hasUserStartedAudio && audioPlayer.paused) {
        playCurrentTrack();
      }
    },
    { once: true }
  );

  prevTrack.addEventListener("click", () => setActiveTrack(activeTrackIndex - 1, true));
  nextTrack.addEventListener("click", () => setActiveTrack(activeTrackIndex + 1, true));
  randomTrack.addEventListener("click", playRandomTrack);
  audioPlayer.addEventListener("ended", playRandomTrack);
  audioPlayer.addEventListener("play", () => {
    playPause.textContent = "暂停";
  });
  audioPlayer.addEventListener("pause", () => {
    playPause.textContent = "播放";
  });
  audioPlayer.addEventListener("error", () => {
    trackTitle.textContent = "BGM 加载失败";
  });
  audioPlayer.addEventListener("loadedmetadata", updateMusicProgress);
  audioPlayer.addEventListener("timeupdate", updateMusicProgress);
  musicProgress.addEventListener("input", () => {
    if (!Number.isFinite(audioPlayer.duration) || audioPlayer.duration <= 0) {
      return;
    }

    audioPlayer.currentTime = (Number(musicProgress.value) / 100) * audioPlayer.duration;
  });
}

renderTrackList();
setActiveTrack(0, false);
bindMusicPlayer();
playCurrentTrack();
window.addEventListener("pageshow", () => {
  if (audioPlayer.paused) {
    playCurrentTrack();
  }
});
