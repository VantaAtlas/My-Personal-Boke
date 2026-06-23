const articles = [
  {
    title: "PMSM FOC 控制链路整理",
    date: "整理中",
    tags: ["Motor Control", "FOC", "PMSM"],
    image: "assets/cover-boke-start.png",
    summary:
      "准备梳理 Clarke / Park 变换、电流环、速度环、SVPWM 和调试过程中的关键判断。",
    body: [
      "这篇文章会作为 FOC 控制框架的总览入口。",
      "计划从坐标变换、电流采样、PI 控制、SVPWM 输出和运行状态切换几个层面拆解。",
      "目标不是堆公式，而是把工程实现中真正容易出问题的边界条件记录下来。"
    ]
  },
  {
    title: "STM32 实时任务与外设调试笔记",
    date: "整理中",
    tags: ["Embedded", "STM32", "Debug"],
    image: "assets/cover-project-planning.png",
    summary:
      "记录定时器、ADC、PWM、串口和中断调试中遇到的问题，以及排查思路。",
    body: [
      "这篇文章会整理 STM32 工程中常见外设调试路径。",
      "重点关注实时性、采样时序、状态观测和问题复现。",
      "后续会补充实际项目中的配置片段和排查记录。"
    ]
  },
  {
    title: "Qt 串口调试助手设计记录",
    date: "整理中",
    tags: ["Qt", "Tools", "Serial"],
    image: "assets/cover-writing-drafts.png",
    summary:
      "记录一个用于嵌入式调试的串口工具思路，包括通信、日志、参数面板和可视化入口。",
    body: [
      "这篇文章会记录 Qt 串口调试助手的界面结构和通信逻辑。",
      "它会更偏工程工具设计，而不是单纯的界面展示。",
      "后续会补充协议解析、日志保存和参数调试相关设计。"
    ]
  }
];

const techStack = [
  {
    title: "Motor Control",
    items: ["PMSM", "FOC", "SVPWM", "Current Loop", "Speed Loop", "Encoder"]
  },
  {
    title: "Embedded",
    items: ["STM32", "C/C++", "Timer", "ADC", "PWM", "Interrupt"]
  },
  {
    title: "System",
    items: ["Real-Time System", "State Machine", "Driver Layer", "Control Task", "Debug Flow"]
  },
  {
    title: "Tools",
    items: ["Qt", "Serial Tool", "GitHub Pages", "AI Coding", "Git"]
  }
];

const featuredProjects = [
  {
    title: "FOC 控制框架设计",
    type: "Motor Control",
    href: "#reader",
    summary: "围绕 PMSM FOC 的控制链路拆解，关注采样、坐标变换、电流环、SVPWM 和状态管理。",
    tags: ["PMSM", "FOC", "SVPWM"]
  },
  {
    title: "Qt 串口调试助手",
    type: "Engineering Tool",
    href: "#reader",
    summary: "用于嵌入式调试的桌面工具设想，包含串口通信、日志记录、参数调试和数据观察。",
    tags: ["Qt", "Serial", "Debug"]
  },
  {
    title: "GitHub Pages 个人博客系统",
    type: "Portfolio Site",
    href: "#profile",
    summary: "轻量静态作品集博客，用于沉淀项目、文章、技术栈和个人工程实践记录。",
    tags: ["Static Site", "GitHub Pages", "Portfolio"]
  }
];

let activeTag = "全部";

const articleGrid = document.querySelector("#articleGrid");
const projectGrid = document.querySelector("#projectGrid");
const techGrid = document.querySelector("#techGrid");
const tagFilters = document.querySelector("#tagFilters");
const readerTitle = document.querySelector("#readerTitle");
const readerMeta = document.querySelector("#readerMeta");
const readerBody = document.querySelector("#readerBody");
const articleCount = document.querySelector("#articleCount");
const clockHour = document.querySelector("#clockHour");
const clockMinute = document.querySelector("#clockMinute");
const clockSecond = document.querySelector("#clockSecond");
const liveDate = document.querySelector("#liveDate");
const calendarTitle = document.querySelector("#calendarTitle");
const calendarToday = document.querySelector("#calendarToday");
const calendarGrid = document.querySelector("#calendarGrid");
const lunarToday = document.querySelector("#lunarToday");
const holidayToday = document.querySelector("#holidayToday");

const solarFestivals = {
  "1-1": "元旦",
  "2-14": "情人节",
  "3-8": "妇女节",
  "5-1": "劳动节",
  "6-1": "儿童节",
  "10-1": "国庆节",
  "12-25": "圣诞节"
};

const lunarFestivals = {
  "正月-1": "春节",
  "正月-15": "元宵节",
  "二月-2": "龙抬头",
  "五月-5": "端午节",
  "七月-7": "七夕",
  "八月-15": "中秋节",
  "九月-9": "重阳节",
  "腊月-8": "腊八节",
  "腊月-23": "小年"
};

const lunarDayNames = [
  "",
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "廿一",
  "廿二",
  "廿三",
  "廿四",
  "廿五",
  "廿六",
  "廿七",
  "廿八",
  "廿九",
  "三十"
];

function getAllTags() {
  return ["全部", ...new Set(articles.flatMap((article) => article.tags))];
}

function renderStats() {
  articleCount.textContent = String(articles.length);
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

function renderProjects() {
  projectGrid.innerHTML = "";

  featuredProjects.forEach((project) => {
    const card = document.createElement("a");
    card.className = "project-card";
    card.href = project.href;
    card.innerHTML = `
      <span class="project-type">${project.type}</span>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="card-tags">
        ${project.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
      </div>
      <span class="project-link">查看详情</span>
    `;
    projectGrid.appendChild(card);
  });
}

function renderTechStack() {
  techGrid.innerHTML = "";

  techStack.forEach((group) => {
    const card = document.createElement("article");
    card.className = "tech-card";
    card.innerHTML = `
      <h3>${group.title}</h3>
      <div class="tech-tags">
        ${group.items.map((item) => `<span>${item}</span>`).join("")}
      </div>
    `;
    techGrid.appendChild(card);
  });
}

function selectArticle(article) {
  readerTitle.textContent = article.title;
  readerMeta.textContent = `${article.date} / ${article.tags.join(" / ")}`;
  readerBody.innerHTML = article.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

function updateClock() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  })
    .formatToParts(now)
    .reduce((result, part) => {
      result[part.type] = part.value;
      return result;
    }, {});

  clockHour.textContent = parts.hour;
  clockMinute.textContent = parts.minute;
  clockSecond.textContent = parts.second;
  liveDate.textContent = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(now);
}

function getBeijingDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "numeric",
    day: "numeric"
  })
    .formatToParts(date)
    .reduce((result, part) => {
      result[part.type] = Number(part.value);
      return result;
    }, {});

  return {
    year: parts.year,
    month: parts.month,
    day: parts.day
  };
}

function getLunarInfo(date) {
  const formatted = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
  const yearMarkerIndex = formatted.lastIndexOf("\u5e74");
  const monthAndDay = yearMarkerIndex >= 0 ? formatted.slice(yearMarkerIndex + 1) : formatted;
  const match = monthAndDay.match(/^(.+?)(\d+)日?$/);
  const monthName = match ? match[1] : "";
  const day = match ? Number(match[2]) : 0;

  return {
    monthName,
    day,
    dayName: lunarDayNames[day] || `${day}日`,
    label: monthName && day ? `农历${monthName}${lunarDayNames[day] || `${day}日`}` : "农历读取中"
  };
}

function createBeijingDate(year, monthIndex, day) {
  return new Date(Date.UTC(year, monthIndex, day, 4));
}

function getHolidayInfo(date, lunarInfo) {
  const { month, day } = getBeijingDateParts(date);
  const names = [];
  const solarName = solarFestivals[`${month}-${day}`];
  const lunarName = lunarFestivals[`${lunarInfo.monthName}-${lunarInfo.day}`];

  if (solarName) {
    names.push(solarName);
  }

  if (lunarName) {
    names.push(lunarName);
  }

  return names;
}

function renderCalendar() {
  const beijingToday = getBeijingDateParts();
  const year = beijingToday.year;
  const month = beijingToday.month - 1;
  const today = beijingToday.day;
  const todayDate = createBeijingDate(year, month, today);
  const firstDay = createBeijingDate(year, month, 1);
  const daysInMonth = createBeijingDate(year, month + 1, 0).getUTCDate();
  const daysInPrevMonth = createBeijingDate(year, month, 0).getUTCDate();
  const mondayFirstOffset = (firstDay.getUTCDay() + 6) % 7;
  const totalCells = Math.ceil((mondayFirstOffset + daysInMonth) / 7) * 7;
  const todayLunar = getLunarInfo(todayDate);
  const todayHolidays = getHolidayInfo(todayDate, todayLunar);

  calendarTitle.textContent = `${year} 年 ${month + 1} 月`;
  calendarToday.textContent = `${month + 1} 月 ${today} 日`;
  lunarToday.textContent = todayLunar.label;
  holidayToday.textContent = todayHolidays.length > 0 ? todayHolidays.join(" / ") : "今日无节日";
  calendarGrid.innerHTML = "";

  Array.from({ length: totalCells }).forEach((_, index) => {
    const day = document.createElement("span");
    day.className = "calendar-day";
    const dayNumberNode = document.createElement("strong");
    const lunarNode = document.createElement("small");
    let cellDate;
    let dayNumber;

    if (index < mondayFirstOffset) {
      dayNumber = daysInPrevMonth - mondayFirstOffset + index + 1;
      cellDate = createBeijingDate(year, month - 1, dayNumber);
      day.classList.add("is-muted");
    } else if (index >= mondayFirstOffset + daysInMonth) {
      dayNumber = index - mondayFirstOffset - daysInMonth + 1;
      cellDate = createBeijingDate(year, month + 1, dayNumber);
      day.classList.add("is-muted");
    } else {
      dayNumber = index - mondayFirstOffset + 1;
      cellDate = createBeijingDate(year, month, dayNumber);

      if (dayNumber === today) {
        day.classList.add("is-today");
        day.setAttribute("aria-current", "date");
      }
    }

    const lunarInfo = getLunarInfo(cellDate);
    const holidays = getHolidayInfo(cellDate, lunarInfo);
    dayNumberNode.textContent = String(dayNumber);
    lunarNode.textContent = holidays[0] || lunarInfo.dayName;

    if (holidays.length > 0) {
      day.classList.add("is-festival");
      day.title = `${holidays.join(" / ")}，${lunarInfo.label}`;
    } else {
      day.title = lunarInfo.label;
    }

    day.append(dayNumberNode, lunarNode);
    calendarGrid.appendChild(day);
  });
}

renderStats();
renderTags();
renderArticles();
renderProjects();
renderTechStack();
updateClock();
renderCalendar();
setInterval(updateClock, 1000);
setInterval(renderCalendar, 60 * 60 * 1000);
