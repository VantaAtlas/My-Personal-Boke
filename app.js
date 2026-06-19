const articles = [
  {
    title: "我的 Boke 从这里开始",
    date: "2026-06-19",
    tags: ["随笔", "项目", "复盘"],
    image: "assets/cover-boke-start.png",
    theme: "light",
    summary:
      "这是一篇开篇文章，用来说明这个 Boke 为什么存在，以及它接下来要怎样慢慢长出来。",
    body: [
      "这个 Boke 是一个给自己留下痕迹的地方。它不急着成为一个完整网站，也不急着拥有复杂功能；它先从能稳定记录开始。",
      "很多事情如果只停留在脑子里，很快就会变成模糊的印象。写下来之后，它们才会变成可以回看、可以复盘、可以继续生长的东西。",
      "这里会优先记录项目从想法到实现的过程、技术学习中的关键理解、工具使用和问题排查、阶段性的复盘，以及一些个人思考。",
      "现在暂时不急着做评论、登录、数据库、复杂主题和自动部署。这个阶段更重要的是让内容先出现，让结构能支撑持续记录。"
    ]
  },
  {
    title: "一个项目开始前，我想先问自己的问题",
    date: "2026-06-19",
    tags: ["项目", "方法"],
    image: "assets/cover-project-planning.png",
    theme: "light",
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
    theme: "dark",
    summary:
      "写作经常不是把成熟结论端出来，而是在记录过程中慢慢看清自己真正想表达什么。",
    body: [
      "我以前很容易等到想法完整之后再写，但很多想法并不会自动完整。它们需要在写的过程中被迫成形。",
      "草稿的意义，就是允许不完整先存在。只要方向清楚，它就已经开始发挥作用。",
      "所以这个博客会保留草稿区，也会允许短文章存在。重要的是持续记录，而不是每一次都写成宏大的长文。",
      "未来回看这些文字时，我更希望看到真实的推进过程，而不是只有最后包装好的答案。"
    ]
  }
];

let activeTag = "全部";

const featureGrid = document.querySelector("#featureGrid");
const articleGrid = document.querySelector("#articleGrid");
const tagFilters = document.querySelector("#tagFilters");
const readerTitle = document.querySelector("#readerTitle");
const readerMeta = document.querySelector("#readerMeta");
const readerBody = document.querySelector("#readerBody");
const articleCount = document.querySelector("#articleCount");
const tagCount = document.querySelector("#tagCount");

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

function openArticle(article) {
  selectArticle(article);
  document.querySelector("#reader").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderFeatured() {
  featureGrid.innerHTML = "";

  articles.forEach((article) => {
    const card = document.createElement("button");
    card.className = `feature-card${article.theme === "dark" ? " is-dark" : ""}`;
    card.type = "button";
    card.innerHTML = `
      <img src="${article.image}" alt="${article.title} 的文章封面" />
      <div class="feature-content">
        <span class="date">${article.date}</span>
        <h3>${article.title}</h3>
        <p class="feature-summary">${article.summary}</p>
        <span class="text-link">阅读文章</span>
      </div>
    `;

    card.addEventListener("click", () => openArticle(article));
    featureGrid.appendChild(card);
  });
}

function getVisibleArticles() {
  if (activeTag === "全部") {
    return articles;
  }

  return articles.filter((article) => article.tags.includes(activeTag));
}

function renderArticles() {
  articleGrid.innerHTML = "";

  getVisibleArticles().forEach((article, index) => {
    const card = document.createElement("button");
    card.className = "article-card";
    card.type = "button";
    card.innerHTML = `
      <img class="card-image" src="${article.image}" alt="${article.title} 的文章封面" />
      <div class="card-body">
        <span class="date">${article.date}</span>
        <h3>${article.title}</h3>
        <p class="card-summary">${article.summary}</p>
        <div class="card-tags">
          ${article.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
        <span class="text-link">查看详情</span>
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
  readerMeta.textContent = `${article.date} · ${article.tags.join(" / ")}`;
  readerBody.innerHTML = article.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

renderStats();
renderTags();
renderFeatured();
renderArticles();
