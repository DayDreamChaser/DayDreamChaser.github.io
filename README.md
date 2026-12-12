# DayDreamChaser · Personal Tech Hub

个人技术知识、研究、项目与博客网站。Docusaurus + TypeScript + Markdown，GitHub Pages 发布。

## 本地开发

```powershell
npm.cmd ci
npm.cmd start
npm.cmd run typecheck
npm.cmd run build
node --test tests/site.test.mjs
npm.cmd run serve
```

## 内容目录

- `docs/`：数学基础、AI / Agent、计算机与软件系统、物理世界工程；新增 Markdown 自动进入侧边栏。
- `src/pages/research.md`：研究索引。
- `src/pages/projects.md`：项目索引。
- `blog/` 中的文章和交互演示自动进入首页、文章列表、归档和标签页。全站搜索索引在 `npm.cmd run build` 时生成，用 `npm.cmd run serve` 验证。
- `src/data/catalog.ts` 维护公开仓库，首页与项目索引共用。
- `static/reports/`、`static/demos/`：已审核的独立 HTML 报告与演示。
- `static/legacy/`、`static/2024/`：原 Hexo 网站历史内容。

## 编辑旧文章

按标题或网址末段的 `slug` 在 `blog/` 找到对应的 `.md` 或 `.mdx` 文件，直接修改正文。保留文件名中的日期、已有的 `date` 和 `slug`，以维持发布时间和原网址。首页和 Posts 优先展示文件头的 `description`，修改正文后记得同步更新。运行 `npm.cmd start` 可在本地预览，`build/` 下的文件会在下次构建时重新生成。

旧 Hexo 网址仍由静态文件提供。例如，更新 RocketMQ 教程时编辑 [整理版](blog/2024-12-12-rocketmq.md)，保留指向旧址 `/2024/12/12/first-blog-241212/` 的原文链接。只有需要更正历史页面本身时才编辑[旧版 HTML](static/2024/12/12/first-blog-241212/index.html)。若文章仅有旧站版本，可参照此例在 `blog/` 新建整理版，注明出处和原日期，保留旧站存档。

## 导入已有 HTML 报告

1. 确认 HTML、内嵌数据、脚本及附件均可公开。将主文件保存为 `static/reports/主题/index.html`，把图片、CSS、JS 等资源一并放入该主题目录，保持相对路径（如 `./images/result.png`），替换本机路径。
2. 新建 `blog/YYYY-MM-DD-主题.md`，按实际日期和主题命名。以下示例对应 `static/reports/matrix-product/index.html`，复制时同步修改链接、标题、唯一的 `slug` 和分类。

```markdown
---
title: 用 NumPy 理解矩阵乘法
slug: matrix-product
domains: [mathematics]
tags: [numpy, algebra]
description: 通过二维数组示例比较矩阵乘法与逐元素乘法。
---

报告用 NumPy 的 `@` 和 `*` 对比矩阵乘法与逐元素乘法，展示输入形状如何决定输出维度，并解释维度不匹配时的报错。

<!-- truncate -->

[打开完整报告](pathname:///reports/matrix-product/)
```

独立 HTML 可直接通过 `/reports/matrix-product/` 访问，保留原有样式和脚本。对应的 Markdown 文章负责进入首页、Posts、归档和标签页，站内搜索可检索文章正文中的概述。独立 HTML 全文不会随链接进入索引。如需统一主题和全文搜索，将正文整理为 Markdown 或 MDX 写入同一篇文章。

用 `npm.cmd start` 预览文章，从正文打开报告，检查图片、样式和交互。停止开发服务后，依次执行 `npm.cmd run build` 和 `npm.cmd run serve`，用概述中的关键词验证搜索结果，并检查标签页。

## 首页分类

在文章的 Markdown 或 MDX 文件头加入以下字段。标签在 `blog/tags.yml` 中定义。

```yaml
domains: [ai, mathematics]
kind: article
tags: [deep-learning, numpy, algebra]
```

横向可选 `ai`、`computing`、`physical`、`mathematics`，一篇文章可属于多个方向。纵向分为技术文章（默认 `article`）、思考与洞察（`insight`）、项目展示（`demo`）和项目代码（公开仓库）。例如 `/?domain=ai&type=code` 会直接打开人工智能方向的项目代码。

## 发布

合并至 master 后，GitHub Actions 构建并部署。首次需要在 GitHub Settings → Pages 选择 GitHub Actions。开发分支仅执行构建检查。不得将私有知识库原始资料或公司资料直接复制到此公开仓库。
