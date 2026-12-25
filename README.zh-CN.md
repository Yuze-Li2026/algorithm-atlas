# 算法知识图谱（algorithm-atlas）

> [English](README.md) · **中文** · [在线网页版 (GitHub Pages)](https://yuze-li2026.github.io/algorithm-atlas/) · [下载客户端 (Release)](https://github.com/Yuze-Li2026/algorithm-atlas/releases/latest)

[![Live PWA](https://img.shields.io/badge/Live%20PWA-GitHub%20Pages-0f766e.svg)](https://yuze-li2026.github.io/algorithm-atlas/)
[![CI](https://github.com/Yuze-Li2026/algorithm-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/Yuze-Li2026/algorithm-atlas/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Yuze-Li2026/algorithm-atlas?color=9a3412)](https://github.com/Yuze-Li2026/algorithm-atlas/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-1b3b6f.svg)](LICENSE)

可交互的算法学习图谱，覆盖 12 个分支和 135 个知识点。每个知识点有一篇 Markdown 笔记模板、专题参考资料及 1–3 道经典练习。

- 按知识点、算法简称或题号搜索，可筛选红标与学习状态。
- 「学习树」把知识点映射到 135 片叶子。将知识点标记为「已掌握」即可点亮对应叶子；选择分类可以放大枝条。树形视图中搜索可直接定位到叶子。
- 笔记按「参考资料、我的笔记、我的代码、经典练习、易错点与复盘」排列，支持编辑、预览和 `.md` 导入导出。
- 「复习」自动收集写过笔记、标为学习中或已掌握的知识点。每轮先回想，再查看笔记。「再看一次」安排 1 天后复习，「记住了」将间隔逐步延长到 3、7、14、30 天。
- 笔记、学习状态和复习计划保存在当前浏览器。电脑端用「笔记备份」导出 JSON，手机端打开同一入口导入。文件不方便传输时可以复制和粘贴备份文本。
- 导入支持旧版图谱的 JSON，写入前会显示记录数量和冲突。默认保留有冲突的本机记录，确认勾选后可覆盖。
- 浏览器暂时无法写入时，未保存的草稿仍可在当前标签页编辑。关闭或刷新前，可下载该篇 `.md` 或导出整份备份。
- [浏览 135 篇 Markdown 模板](notes)，可以用任意文本编辑器或 Markdown 编辑器填写。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divcon-12-branches-dark.svg" />
  <img src="assets/divcon-12-branches.svg" alt="Algorithm Atlas 12-Branch 135-Topic Knowledge Map" width="100%" />
</picture>

## 覆盖的 12 大算法与数据结构分支（135 知识点）

| # | 知识分支 | 代表性主题 |
| --- | --- | --- |
| 01 | 编程基础 | 语法基础、单位换算、日期处理 |
| 02 | 基础算法 | 枚举、模拟、前缀和与差分、二分查找、贪心、位运算、双指针 |
| 03 | 排序算法 | 冒泡、选择、归并排序（逆序对）、快速排序、桶排序 |
| 04 | 搜索 | DFS / 回溯、BFS / 网格最短路、剪枝优化 |
| 05 | 动态规划 | 线性 DP、背包问题、区间 DP、树形 DP、状压 DP |
| 06 | 数据结构 | 栈与队列、链表、堆、并查集、树状数组、线段树 |
| 07 | 图论 | 最短路、最小生成树、拓扑排序、强连通分量、二分图 |
| 08 | 字符串（9） | 字符串哈希、KMP、Manacher、字典树、AC 自动机、后缀数组、后缀自动机 |
| 09 | 计算几何 | 向量叉积、凸包、扫描线 |
| 10 | 排列组合（7） | 排列组合基础、容斥原理、二项式定理、卢卡斯定理、错位排列、康托展开 |
| 11 | 数学 | 数论、欧几里得与扩展欧几里得、快速幂、素数筛、线性代数基础 |
| 12 | 博弈论 | 巴什博弈、尼姆博弈、SG 函数 |

## 安装客户端

- 网页首页的「下载客户端」直接提供 Android APK 和 Windows x64 MSI。
- **Android** 使用签名 APK，支持 Android 8.0 及以上和兼容的 Android System WebView。
- **Windows** 使用 x64 MSI，按当前用户安装。应用在独立窗口打开，使用系统的 Microsoft Edge WebView2 Runtime。
- 客户端自带图谱、学习树、搜索和笔记所用的资源，首次启动即可离线使用。网页版和客户端各自保存数据，可通过「笔记备份」导出和导入同一格式的 JSON。
- [客户端构建说明](native/README.md)

## 网页离线使用

- 支持离线缓存的浏览器在首次联网打开并完成缓存后，可以离线使用图谱、搜索、笔记和复习。访问外部题库和参考资料需要联网。

## 本地运行

双击 `docs/index.html` 即可使用。图谱和笔记可离线打开，外部资料和题目需要联网。

编辑 `catalog.txt` 后，在仓库根目录运行 `node build.mjs`。脚本更新网站数据，并生成本地缺少的模板。增删知识点时，同步更新 `tree-layout.json` 中对应的叶子位置。运行 `node offline.mjs` 可生成单文件离线版 `out/DivCon.html`。旧单文件版中的记录可通过「笔记备份」迁移。

GitHub Pages 从 `main` 分支的 `docs/` 发布。修改网站文件后，运行 `node build.mjs` 生成带新缓存版本的 `docs/sw.js`，并将它和网站文件一起提交。

发布新版客户端时，同步更新 `docs/index.html` 下载窗口里的版本、两个安装包直链和发行页链接。

## 关联开源 CS & AI 自学体系

以下开源项目共同构成从**数学基础 → 算法与数据结构 → 统计学习 → 现代机器学习与大模型核心**的完整自学路径：

| 学习阶段 | 开源仓库 | 核心内容与形态 |
| --- | --- | --- |
| 数学基础 | [discrete-mathematics](https://github.com/Yuze-Li2026/discrete-mathematics) | MIT 6.042J 离散数学 25 讲中文讲义、速查表、习题与 Python 校验脚本 |
| 数学基础 | [linear-algebra-map](https://github.com/Yuze-Li2026/linear-algebra-map) | MIT 18.06（Gilbert Strang）线性代数 30 篇 Obsidian 知识图谱与前置依赖有向图 |
| 算法与数据结构 | [algorithm-atlas](https://github.com/Yuze-Li2026/algorithm-atlas) | 交互式算法与数据结构知识图谱（12 分支、135 知识点、间隔复习、Web / Android / Windows） |
| 统计学习 | [stat-learning-numpy](https://github.com/Yuze-Li2026/stat-learning-numpy) | 李航《统计学习方法》（第 2 版）19 章纯 NumPy 从零复现、推导笔记与测试套件 |
| 现代 ML 与 LLM | [machine-learning-dojo](https://github.com/Yuze-Li2026/machine-learning-dojo) | 15 个递进式纯 NumPy 实操单元（线性回归至 Micro-GPT）与 Pyodide 在线计算可视化 |

## 许可证

项目代码采用 [MIT 许可证](LICENSE)。Markdown 预览库 Marked 的许可见 [Marked 许可证](docs/marked-LICENSE.md)。外部资料与题目由对应平台提供。
