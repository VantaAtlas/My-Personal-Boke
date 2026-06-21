const articles = [
  {
    title: "我的 Boke 从这里开始",
    date: "2026-06-19",
    tags: ["随笔", "项目", "复盘"],
    image: "assets/cover-boke-start.png",
    summary:
      "这是一篇开篇文章，用来说明这个 Boke 为什么存在，以及它接下来要怎样慢慢长出来。",
    body: [
      "这个 Boke 是一个给自己留下痕迹的地方。它不急着成为一个完整网站，也不急着拥有复杂功能；它先从能稳定记录开始。",
      "很多事情如果只停留在脑子里，很快就会变成模糊的印象。写下来之后，它们才会变成可以回看、可以复盘、可以继续生长的东西。",
      "这里会优先记录项目从想法到实现的过程、技术学习中的关键理解、工具使用和问题排查、阶段性的复盘，以及一些个人思考。",
      "现在暂时不急着做评论、登录、数据库和复杂主题。这个阶段更重要的是让内容先出现，让结构能支撑持续记录。"
    ]
  },
  {
    title: "一个项目开始前，我想先问自己的问题",
    date: "2026-06-19",
    tags: ["项目", "方法"],
    image: "assets/cover-project-planning.png",
    summary:
      "把项目开始前最容易被跳过的问题写下来，帮助后续开发少一点返工，多一点确定感。",
    body: [
      "每个项目刚开始时，都很容易被兴奋感推着往前走。但真正决定项目能不能顺利推进的，常常是那些一开始没有问清楚的问题。",
      "我想先确认目标是什么、边界在哪里、第一版最小闭环是什么，以及哪些事情现在不值得做。",
      "当这些问题被写下来之后，开发就不只是堆功能，而是沿着一个能被验证的方向前进。",
      "这个 Boke 也会按这样的方式长出来：先有内容闭环，再考虑展示、部署和自动化。"
    ]
  },
  {
    title: "写作不是整理完才开始",
    date: "2026-06-19",
    tags: ["写作", "随笔"],
    image: "assets/cover-writing-drafts.png",
    summary:
      "写作经常不是把成熟结论端出来，而是在记录过程中慢慢看清自己真正想表达什么。",
    body: [
      "我以前很容易等到想法完整之后再写，但很多想法并不会自动完整。它们需要在写的过程中被迫成形。",
      "草稿的意义，就是允许不完整先存在。只要方向清楚，它就已经开始发挥作用。",
      "所以这个博客会保留草稿区，也会允许短文章存在。重要的是持续记录，而不是每一次都写成宏大的长文。",
      "未来回看这些文字时，我更希望看到真实的推进过程，而不只是最后包装好的答案。"
    ]
  }
];

let activeTag = "全部";

const articleGrid = document.querySelector("#articleGrid");
const tagFilters = document.querySelector("#tagFilters");
const readerTitle = document.querySelector("#readerTitle");
const readerMeta = document.querySelector("#readerMeta");
const readerBody = document.querySelector("#readerBody");
const articleCount = document.querySelector("#articleCount");
const tagCount = document.querySelector("#tagCount");
const liveTime = document.querySelector("#liveTime");
const liveDate = document.querySelector("#liveDate");
const calendarTitle = document.querySelector("#calendarTitle");
const calendarToday = document.querySelector("#calendarToday");
const calendarGrid = document.querySelector("#calendarGrid");
const musicInput = document.querySelector("#musicInput");
const audioPlayer = document.querySelector("#audioPlayer");
const trackTitle = document.querySelector("#trackTitle");
const trackList = document.querySelector("#trackList");
const playPause = document.querySelector("#playPause");
const prevTrack = document.querySelector("#prevTrack");
const nextTrack = document.querySelector("#nextTrack");
const randomTrack = document.querySelector("#randomTrack");

let tracks = [];
let activeTrackIndex = -1;

function getAllTags() {
  return ["全部", ...new Set(articles.flatMap((article) => article.tags))];
}

function renderStats() {
  articleCount.textContent = String(articles.length);
  tagCount.textContent = String(getAllTags().length - 1);
}

function renderTags() {
  tagFilters.innerHTML = "";

  getAllTags().forEach((tag) => {
    const button = document.createElement("button");
    button.className = `tag-button${tag === activeTag ? " is-active" : ""}`;
    button.type = "button";
    button.textContent = tag;
    button.addEventListener("click", () => {
      activeTag = tag;
      renderTags();
      renderArticles();
    });
    tagFilters.appendChild(button);
  });
}

function getVisibleArticles() {
  if (activeTag === "全部") {
    return articles;
  }

  return articles.filter((article) => article.tags.includes(activeTag));
}

function openArticle(article) {
  selectArticle(article);
  document.querySelector("#reader").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderArticles() {
  articleGrid.innerHTML = "";

  getVisibleArticles().forEach((article, index) => {
    const card = document.createElement("button");
    card.className = "post-card";
    card.type = "button";
    card.innerHTML = `
      <img src="${article.image}" alt="${article.title} 的文章封面" />
      <div class="post-body">
        <span class="post-meta">${article.date}</span>
        <h3>${article.title}</h3>
        <p class="post-summary">${article.summary}</p>
        <div class="card-tags">
          ${article.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
      </div>
    `;

    card.addEventListener("click", () => openArticle(article));
    articleGrid.appendChild(card);

    if (index === 0) {
      selectArticle(article);
    }
  });
}

function selectArticle(article) {
  readerTitle.textContent = article.title;
  readerMeta.textContent = `${article.date} / ${article.tags.join(" / ")}`;
  readerBody.innerHTML = article.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

function updateClock() {
  const now = new Date();
  liveTime.textContent = new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(now);
  liveDate.textContent = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(now);
}

function renderCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const mondayFirstOffset = (firstDay.getDay() + 6) % 7;
  const totalCells = Math.ceil((mondayFirstOffset + daysInMonth) / 7) * 7;

  calendarTitle.textContent = `${year} 年 ${month + 1} 月`;
  calendarToday.textContent = `${month + 1} 月 ${today} 日`;
  calendarGrid.innerHTML = "";

  Array.from({ length: totalCells }).forEach((_, index) => {
    const day = document.createElement("span");
    day.className = "calendar-day";

    if (index < mondayFirstOffset) {
      day.textContent = String(daysInPrevMonth - mondayFirstOffset + index + 1);
      day.classList.add("is-muted");
    } else if (index >= mondayFirstOffset + daysInMonth) {
      day.textContent = String(index - mondayFirstOffset - daysInMonth + 1);
      day.classList.add("is-muted");
    } else {
      const dayNumber = index - mondayFirstOffset + 1;
      day.textContent = String(dayNumber);

      if (dayNumber === today) {
        day.classList.add("is-today");
        day.setAttribute("aria-current", "date");
      }
    }

    calendarGrid.appendChild(day);
  });
}

function cleanupTrackUrls() {
  tracks.forEach((track) => URL.revokeObjectURL(track.url));
}

function renderTrackList() {
  trackList.innerHTML = "";

  if (tracks.length === 0) {
    trackList.textContent = "选择 mp3、wav、m4a 等音频文件后显示歌单。";
    return;
  }

  tracks.forEach((track, index) => {
    const item = document.createElement("div");
    item.className = `track-item${index === activeTrackIndex ? " is-active" : ""}`;
    item.textContent = track.name;
    item.title = track.name;
    trackList.appendChild(item);
  });
}

function setActiveTrack(index, shouldPlay = false) {
  if (tracks.length === 0) {
    return;
  }

  activeTrackIndex = (index + tracks.length) % tracks.length;
  audioPlayer.src = tracks[activeTrackIndex].url;
  trackTitle.textContent = tracks[activeTrackIndex].name;
  renderTrackList();

  if (shouldPlay) {
    playCurrentTrack();
  }
}

function playCurrentTrack() {
  audioPlayer.play().catch(() => {
    trackTitle.textContent = "浏览器需要你手动点击播放";
  });
}

function playRandomTrack() {
  if (tracks.length === 0) {
    trackTitle.textContent = "请先选择音乐文件";
    return;
  }

  if (tracks.length === 1) {
    setActiveTrack(0, true);
    return;
  }

  let nextIndex = activeTrackIndex;
  while (nextIndex === activeTrackIndex) {
    nextIndex = Math.floor(Math.random() * tracks.length);
  }

  setActiveTrack(nextIndex, true);
}

function bindMusicPlayer() {
  musicInput.addEventListener("change", (event) => {
    cleanupTrackUrls();
    tracks = Array.from(event.target.files)
      .filter((file) => file.type.startsWith("audio/"))
      .map((file) => ({
        name: file.name.replace(/\.[^/.]+$/, ""),
        url: URL.createObjectURL(file)
      }));

    if (tracks.length === 0) {
      activeTrackIndex = -1;
      audioPlayer.removeAttribute("src");
      trackTitle.textContent = "还没有选择音乐";
      renderTrackList();
      return;
    }

    setActiveTrack(Math.floor(Math.random() * tracks.length), false);
  });

  playPause.addEventListener("click", () => {
    if (tracks.length === 0) {
      trackTitle.textContent = "请先选择音乐文件";
      return;
    }

    if (audioPlayer.paused) {
      playCurrentTrack();
    } else {
      audioPlayer.pause();
    }
  });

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
}

renderStats();
renderTags();
renderArticles();
updateClock();
renderCalendar();
renderTrackList();
bindMusicPlayer();
setInterval(updateClock, 1000);
