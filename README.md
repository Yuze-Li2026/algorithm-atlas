# DivCon (algorithm-atlas) — Interactive Data Structures & Algorithms Atlas

> **English** · [中文](README.zh-CN.md) · [Open Live Web App (GitHub Pages)](https://yuze-li2026.github.io/algorithm-atlas/) · [Download Android APK & Windows MSI](https://github.com/Yuze-Li2026/algorithm-atlas/releases/latest)

[![Live PWA](https://img.shields.io/badge/Live%20PWA-GitHub%20Pages-0f766e.svg)](https://yuze-li2026.github.io/algorithm-atlas/)
[![CI](https://github.com/Yuze-Li2026/algorithm-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/Yuze-Li2026/algorithm-atlas/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Yuze-Li2026/algorithm-atlas?color=9a3412)](https://github.com/Yuze-Li2026/algorithm-atlas/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-1b3b6f.svg)](LICENSE)

An offline-capable interactive **Data Structures & Algorithms** knowledge graph covering **12 branches and 135 topics**, combining structured Markdown note templates, curated classic practice problems (Luogu, CSES, LeetCode, AOJ), an interactive skill-tree view, and built-in **spaced repetition** (1 / 3 / 7 / 14 / 30 day review intervals).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divcon-12-branches-dark.svg" />
  <img src="assets/divcon-12-branches.svg" alt="DivCon 12-Branch 135-Topic Algorithm Atlas" width="100%" />
</picture>

## 12 Algorithm & Data Structure Branches (135 Topics)

| # | Branch | Representative Topics |
| --- | --- | --- |
| 01 | Programming Foundations | Language basics, unit conversion, date problems |
| 02 | Core Algorithms | Enumeration, simulation, prefix sum & difference, binary search, greedy, bit manipulation, two pointers |
| 03 | Sorting | Bubble, selection, merge sort (inversions), quicksort, bucket sort |
| 04 | Search | DFS & backtracking, BFS & grid shortest paths, search pruning |
| 05 | Dynamic Programming | Linear DP, Knapsack family, interval DP, tree DP, bitmask DP |
| 06 | Data Structures | Stack, queue, heap, Disjoint Set Union (DSU), Fenwick Tree (BIT), Segment Tree |
| 07 | Graph Theory | Shortest paths, MST, topological sort, SCC, bipartite graphs |
| 08 | Strings (9) | String hashing, KMP, Manacher, Trie, Aho-Corasick, Suffix Array, Suffix Automaton |
| 09 | Computational Geometry | Cross products, convex hull, sweep line |
| 10 | Combinatorics (7) | Counting principles, inclusion-exclusion, Binomial & Lucas theorem, derangements, Cantor expansion |
| 11 | Mathematics | Number theory, GCD/extended GCD, fast exponentiation, prime sieves |
| 12 | Game Theory | Bash game, Nim game, Sprague-Grundy (SG) theorem |

## Key Features

- **Interactive Skill Tree & Fast Search**: Search by topic name, abbreviation, or problem ID; track mastery status visually across 135 leaves.
- **Structured Markdown Notes**: 135 ready-to-edit templates under `notes/` with `.md` and JSON backup import/export.
- **Spaced Repetition Review**: Built-in active recall loop scheduling reviews at 1, 3, 7, 14, and 30 days.
- **Offline Web PWA + Native Desktop/Mobile**: Works directly at https://yuze-li2026.github.io/algorithm-atlas/, or install signed **Android APK** / **Windows x64 MSI** from Releases.

## Related Open-Source CS & AI Self-Study Projects

Part of an interconnected open-source Computer Science & AI self-study curriculum:

| Stage | Repository | Topic & Format |
| --- | --- | --- |
| Math Foundation | [discrete-mathematics](https://github.com/Yuze-Li2026/discrete-mathematics) | MIT 6.042J (Fall 2010) 25-lecture Chinese notes, exercises, cheatsheet & Python verifier |
| Math Foundation | [linear-algebra-map](https://github.com/Yuze-Li2026/linear-algebra-map) | MIT 18.06 (Gilbert Strang) 30-concept Obsidian knowledge graph & prerequisite DAG |
| Algorithms & DS | [algorithm-atlas](https://github.com/Yuze-Li2026/algorithm-atlas) | DivCon interactive algorithm atlas (12 branches, 135 topics, spaced repetition, Web/Android/Windows) |
| Statistical ML | [stat-learning-numpy](https://github.com/Yuze-Li2026/stat-learning-numpy) | Pure-NumPy from-scratch implementations of Li Hang's *Statistical Learning Method* (19 chapters) |
| Modern ML & LLM | [machine-learning-dojo](https://github.com/Yuze-Li2026/machine-learning-dojo) | 15 interactive pure-NumPy ML & Transformer/Micro-GPT units with live computation visualizations |

## License

Released under the [MIT License](LICENSE).
