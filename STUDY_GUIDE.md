# Algorithm Atlas: 学习路线与验收 / Study route

本仓库是学习索引与笔记工具，不是完整算法教材。以正确性证明、复杂度分析、实现和独立练习为主，以交互图谱为辅。准备机器学习系统或科研的学生应先掌握通用基础，再根据研究需求探索竞赛专题。

## 必修路线

主教材选用 [MIT 6.006 Introduction to Algorithms (Spring 2020)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)。[课程资源索引](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/resource-index/) 按周组织讲义、习题、作业与测验；以它作为正式课程主线，而非自行按竞赛算法数量堆积学习任务。本地知识点通过 [网页版](https://yuze-li2026.github.io/algorithm-atlas/) 或 [catalog.txt](catalog.txt) 查找。

| 阶段 | 课程资源 | 必做能力验收 |
| --- | --- | --- |
| 0 先修诊断 | MIT 6.006 Problem Set 0；[MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/) | 基础代码、归纳证明、渐近量级；能独立完成先修题 |
| 1 数据结构、排序、哈希 | MIT 6.006 讲次 1–5 | 动态数组、排序、哈希冲突；写明操作语义及最坏、期望或摊还复杂度的区别 |
| 2 树与优先队列 | MIT 6.006 讲次 6–8 | 实现二叉搜索树操作及堆，解释平衡约束；完成对应原课作业 |
| 3 图算法 | MIT 6.006 讲次 9–14 | 邻接表、DFS/BFS、DAG 路径、Bellman–Ford、Dijkstra，证明适用条件；独立测试不连通、重边、负权和负环 |
| 4 动态规划与复杂性 | MIT 6.006 讲次 15–19 | 给出状态、递推、求解顺序、初始条件、时间和空间复杂度；区分多项式与伪多项式 |
| 5 进阶设计 | [Jeff Erickson, Algorithms, 2019](https://jeffe.cs.illinois.edu/teaching/algorithms/) | 递归、回溯、动态规划、贪心、最短路、网络流及归约；在原书题目中选择未见题证明 |

阶段 1–4 不仅做在线判题，也按原课 [Assignments](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/assignments/) 与 [Resource Index](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/resource-index/) 完成书面题并做测验。先独立解题，再对照原课解答。阶段 5 原书假设读者已经熟悉离散数学和基本数据结构；不能跳过基础。

## 实现练习

以下为 [CSES Problem Set](https://cses.fi/problemset/) 上已有题目，按目标选择而不是按数量打卡。题面、测试及提交服务在原站；这里不复制。

| 主题 | 题目 |
| --- | --- |
| 排序、二分、双指针 | Sorting and Searching: Distinct Numbers, Sum of Two Values, Factory Machines |
| 哈希、前缀和 | Sorting and Searching: Subarray Sums II |
| 二叉树与遍历 | Tree Algorithms: Tree Diameter, Subordinates |
| BFS、拓扑序、最短路 | Graph Algorithms: Message Route, Course Schedule, Shortest Routes I, Cycle Finding |
| 动态规划 | Dynamic Programming: Book Shop, Edit Distance, Increasing Subsequence |
| 并查集和生成树 | Graph Algorithms: Road Construction, Road Reparation |
| 进阶流网络 | Graph Algorithms: Download Speed, School Dance |

MIT 6.006 使用 Python；选择其他编程语言时仍应通过同样的正确性和复杂度要求。保留一份简单的暴力算法和小规模随机对拍测试，附随机种子和可复现命令。提交在线判题成功只能验证该题的有限测试，不构成算法一般正确性的证明。

## 统一验收标准

- 合上资料从问题规格推导算法，说明不变量或递推以及终止性。
- 纸面给出时间、空间复杂度与成立条件。
- 独立实现，在适用情况下测试空输入、最小规模、重复元素、极端值和随机小样本；对拍失败时保存反例。
- 独立解决一道变式题，隔一段时间重做。只看完解释、复制代码或标记叶子不算掌握。

可用笔记模板记录：问题规格、原始资料定位、正确性证明、复杂度、代码与复现命令、测试反例、难点、复测结果。不要预填完成状态或成绩。涉及项目作品的实际实现和报告必须由学习者自己完成。

## 选修与缺口

现有 135 个知识点包含大量竞赛专题（数论、博弈、几何、进阶数据结构等）。先满足必修验收，再按实际需要选读；它们不等于 CS 算法基础的全部。系统方向还需计算机组成、操作系统、并行计算、体系结构及性能测量；机器学习方向需概率统计、线性代数、优化及模型实验。该索引不声称覆盖这些内容。

## 资料及审查

- MIT OCW 6.006：Spring 2020，主线与考核依据；[MIT OCW 使用条款](https://ocw.mit.edu/pages/privacy-and-terms-of-use/) 为 BY-NC-SA 4.0，并保留单独标注的例外。
- Jeff Erickson: Algorithms，2019 年第一版，作者网站提供教材及练习；遵循作者标注的许可与引用要求。
- CSES 及现有竞赛网站提供题目；本仓库仅链接外部资料，不重新许可其内容。
- 本仓库使用 MIT 许可的自身代码。新内容审查与路线整理使用 AI 辅助，外部教材不是 AI 生成。本项目不是上述院校的官方课程；未进行所有 135 个节点的逐项人工评审。

维护者新增知识点时应提供来源章节、前置依赖、练习与验证方法。目录测试只能验证结构和构建，不等同于知识正确性。
