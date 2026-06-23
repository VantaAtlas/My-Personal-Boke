const profileConfig = {
  avatar: "assets/avatar.jpg",
  badge: "Embedded Software Engineer",
  title: "MAX",
  subtitle: "VantaAtlas / Embedded Software Engineer",
  slogan: "Motor Control · FOC · STM32 · System Software",
  description:
    "我目前主要关注嵌入式软件、电机控制和工程化开发。平时喜欢研究 PMSM FOC、STM32、C/C++、Qt 以及 AI Coding 等方向，也会把项目实践、问题排查和技术理解整理成文章。这个博客会逐步沉淀为技术记录和个人作品集。",
  english: "Building reliable embedded software through clear logic and continuous refinement.",
  tags: ["Embedded Software", "Motor Control", "PMSM FOC", "STM32", "C/C++", "Qt", "AI Coding"],
  actions: [
    {
      label: "查看项目",
      href: "#projects"
    },
    {
      label: "阅读文章",
      href: "#posts"
    },
    {
      label: "GitHub 主页",
      href: "https://github.com/VantaAtlas",
      external: true
    }
  ]
};

function renderProfile(config) {
  const avatar = document.querySelector("#profileAvatar");
  const badge = document.querySelector("#profileBadge");
  const title = document.querySelector("#profileTitle");
  const subtitle = document.querySelector("#profileSubtitle");
  const slogan = document.querySelector("#profileSlogan");
  const description = document.querySelector("#profileDescription");
  const english = document.querySelector("#profileEnglish");
  const tags = document.querySelector("#profileTags");
  const actions = document.querySelector("#profileActions");

  if (avatar) {
    avatar.src = config.avatar;
  }

  if (badge) {
    badge.textContent = config.badge;
  }
  title.textContent = config.title;
  subtitle.textContent = config.subtitle;
  slogan.textContent = config.slogan;
  description.textContent = config.description;
  english.textContent = config.english;

  tags.innerHTML = config.tags.map((tag) => `<span>${tag}</span>`).join("");
  actions.innerHTML = config.actions
    .map((action) => {
      const target = action.external ? ' target="_blank" rel="noreferrer"' : "";
      return `<a href="${action.href}"${target}>${action.label}</a>`;
    })
    .join("");
}

renderProfile(profileConfig);
