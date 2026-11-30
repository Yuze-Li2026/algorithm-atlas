# 算法知识图谱

[打开网页版](https://yuze-li2026.github.io/algorithm-atlas/)

可交互的算法学习图谱，覆盖 12 个分支和 135 个知识点。每个知识点有一篇 Markdown 笔记模板、专题参考资料及 1–2 道经典练习。

- 按知识点、算法简称或题号搜索，可筛选红标与学习状态。
- 笔记按「参考资料、我的笔记、我的代码、经典练习、易错点与复盘」排列，支持编辑、预览和 `.md` 导入导出。
- 笔记和学习状态保存在当前浏览器。电脑与手机之间可通过「笔记备份」导出和导入。
- [浏览 135 篇 Markdown 模板](notes)，可以用任意文本编辑器或 Markdown 编辑器填写。

## 本地运行

双击 `docs/index.html` 即可使用。图谱和笔记可离线打开，外部资料和题目需要联网。

编辑 `catalog.txt` 后，在仓库根目录运行 `node build.mjs`。脚本更新网站数据，并生成本地缺少的模板。运行 `node offline.mjs` 可生成单文件离线版 `out/算法知识图谱.html`。

GitHub Pages 从 `main` 分支的 `docs/` 发布。项目使用静态 HTML、CSS 和 JavaScript。

## 许可证

项目代码采用 [MIT 许可证](LICENSE)。Markdown 预览库 Marked 的许可见 [Marked 许可证](docs/marked-LICENSE.md)。外部资料与题目由对应平台提供。
