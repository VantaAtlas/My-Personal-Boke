# Boke

这是我的个人 Boke，用来沉淀文章、想法、项目记录、学习笔记和阶段性复盘。

它先从一个 Markdown 内容库开始。当前重点不是搭一个复杂系统，而是建立一个可以长期写、长期整理、长期迁移的个人内容空间。

## 定位

这个 Boke 适合记录：

- 技术学习和实践过程
- 项目开发记录
- 工具使用心得
- 阶段复盘
- 个人思考和随笔

当前不急着做：

- 后台管理系统
- 评论系统
- 数据库
- 复杂主题
- 自动部署

## 目录结构

```text
Boke/
├── README.md
├── Boke项目规划.md
├── 写作规范.md
├── content/
│   └── 2026-06-19-我的Boke从这里开始.md
├── drafts/
├── templates/
│   └── article.md
└── assets/
```

## 使用方式

1. 新文章先从 `templates/article.md` 复制模板。
2. 未完成内容放在 `drafts/`。
3. 准备长期保存或发布的文章放在 `content/`。
4. 图片、截图和附件放在 `assets/`。
5. 重要结构调整先更新 `Boke项目规划.md`。

## Web 预览

当前已经有一个纯静态 Web 博客版本：

```text
index.html
styles.css
app.js
assets/hero-writing-desk.png
assets/cover-boke-start.png
assets/cover-project-planning.png
assets/cover-writing-drafts.png
Music/
music-player.js
```

当前页面风格调整为大图入口式博客：首页使用大幅视觉区和文章图片模块，每张图片可以进入对应博客内容，整体偏简洁、留白、产品展示感。

## BGM 音乐

音乐文件放在 `Music/` 目录。当前默认 BGM 使用：

```text
Music/bgm-main.m4a
```

由于 GitHub Pages 是纯静态托管，网页不能自动扫描目录。新增音乐后，需要在 `music-player.js` 的 `bgmTracks` 数组里补一条：

```js
{
  title: "显示在播放器里的歌名",
  src: "Music/文件名.m4a"
}
```

可以直接双击 `index.html` 预览。

如果想用本地服务预览，并且当前机器有 Node，也可以在项目目录执行：

```powershell
node server.js
```

然后访问：

```text
http://localhost:4173
```

## 当前阶段

当前处于 MVP 阶段：

- 已完成项目规划。
- 已建立基础目录。
- 已提供文章模板。
- 已创建第一篇开篇文章。
- 已创建静态 Web 博客首页。

下一阶段建议先连续写 3 篇内容，再决定是否升级为静态博客网站。
