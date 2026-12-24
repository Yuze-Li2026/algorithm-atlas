window.ATLAS = {
  "categories": [
    {
      "id": "code",
      "name": "编程基础",
      "nameEn": "Programming Basics",
      "number": "01",
      "icon": "terminal"
    },
    {
      "id": "basic",
      "name": "基础算法",
      "nameEn": "Core Algorithms",
      "number": "02",
      "icon": "layers"
    },
    {
      "id": "sorting",
      "name": "排序算法",
      "nameEn": "Sorting",
      "number": "03",
      "icon": "sort"
    },
    {
      "id": "search",
      "name": "搜索",
      "nameEn": "Search",
      "number": "04",
      "icon": "search"
    },
    {
      "id": "dp",
      "name": "动态规划",
      "nameEn": "Dynamic Programming",
      "number": "05",
      "icon": "branch"
    },
    {
      "id": "ds",
      "name": "数据结构",
      "nameEn": "Data Structures",
      "number": "06",
      "icon": "box"
    },
    {
      "id": "graph",
      "name": "图论",
      "nameEn": "Graph Theory",
      "number": "07",
      "icon": "network"
    },
    {
      "id": "strings",
      "name": "字符串",
      "nameEn": "Strings",
      "number": "08",
      "icon": "type"
    },
    {
      "id": "geometry",
      "name": "计算几何",
      "nameEn": "Computational Geometry",
      "number": "09",
      "icon": "shape"
    },
    {
      "id": "combi",
      "name": "排列组合",
      "nameEn": "Combinatorics",
      "number": "10",
      "icon": "grid"
    },
    {
      "id": "math",
      "name": "数学",
      "nameEn": "Mathematics",
      "number": "11",
      "icon": "sigma"
    },
    {
      "id": "games",
      "name": "博弈论",
      "nameEn": "Game Theory",
      "number": "12",
      "icon": "game"
    }
  ],
  "topics": [
    {
      "id": "units",
      "category": "code",
      "group": "",
      "groupEn": "",
      "name": "单位换算",
      "nameEn": "Unit Conversion",
      "keywords": "时间单位 毫秒 单位转换",
      "file": "01-code/units.md",
      "marked": true,
      "references": [
        {
          "title": "数论基础：整数除法与取余",
          "url": "https://oi-wiki.org/math/number-theory/basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "时间显示",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P8748",
          "code": "P8748"
        }
      ],
      "template": "# 单位换算\n\n## 参考资料\n\n- [数论基础：整数除法与取余](https://oi-wiki.org/math/number-theory/basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [时间显示](https://www.luogu.com.cn/problem/P8748)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "dates",
      "category": "code",
      "group": "",
      "groupEn": "",
      "name": "日期问题",
      "nameEn": "Date & Calendar Problems",
      "keywords": "闰年 日期枚举 回文日期",
      "file": "01-code/dates.md",
      "marked": true,
      "references": [
        {
          "title": "Python 官方文档：日期类型与闰年规则",
          "url": "https://docs.python.org/zh-cn/3/library/datetime.html#datetime.date",
          "source": "docs.python.org"
        }
      ],
      "problems": [
        {
          "title": "日期问题",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P8651",
          "code": "P8651"
        },
        {
          "title": "回文日期",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P8716",
          "code": "P8716"
        }
      ],
      "template": "# 日期问题\n\n## 参考资料\n\n- [Python 官方文档：日期类型与闰年规则](https://docs.python.org/zh-cn/3/library/datetime.html#datetime.date)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [日期问题](https://www.luogu.com.cn/problem/P8651)\n- [回文日期](https://www.luogu.com.cn/problem/P8716)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "syntax",
      "category": "code",
      "group": "",
      "groupEn": "",
      "name": "编程语法",
      "nameEn": "Programming Syntax",
      "keywords": "输入输出 循环 条件 C++ Python Java",
      "file": "01-code/syntax.md",
      "marked": true,
      "references": [
        {
          "title": "OI Wiki：语言基础",
          "url": "https://oi-wiki.org/lang/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "小玉买文具",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1421",
          "code": "P1421"
        },
        {
          "title": "Weird Algorithm",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1068",
          "code": "1068"
        }
      ],
      "template": "# 编程语法\n\n## 参考资料\n\n- [OI Wiki：语言基础](https://oi-wiki.org/lang/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [小玉买文具](https://www.luogu.com.cn/problem/P1421)\n- [Weird Algorithm](https://cses.fi/problemset/task/1068)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "enumerate",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "枚举",
      "nameEn": "Brute-Force Enumeration",
      "keywords": "暴力 穷举",
      "file": "02-basic/enumerate.md",
      "marked": true,
      "references": [
        {
          "title": "枚举",
          "url": "https://oi-wiki.org/basic/enumerate/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "三连击（升级版）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1618",
          "code": "P1618"
        },
        {
          "title": "组合的输出",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1157",
          "code": "P1157"
        }
      ],
      "template": "# 枚举\n\n## 参考资料\n\n- [枚举](https://oi-wiki.org/basic/enumerate/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [三连击（升级版）](https://www.luogu.com.cn/problem/P1618)\n- [组合的输出](https://www.luogu.com.cn/problem/P1157)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "simulate",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "模拟",
      "nameEn": "Simulation",
      "keywords": "规则模拟",
      "file": "02-basic/simulate.md",
      "marked": true,
      "references": [
        {
          "title": "模拟",
          "url": "https://oi-wiki.org/basic/simulate/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOIP] 生活大爆炸版石头剪刀布",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1328",
          "code": "P1328"
        }
      ],
      "template": "# 模拟\n\n## 参考资料\n\n- [模拟](https://oi-wiki.org/basic/simulate/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOIP\\] 生活大爆炸版石头剪刀布](https://www.luogu.com.cn/problem/P1328)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "prefix",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "前缀和",
      "nameEn": "Prefix Sums",
      "keywords": "区间求和 二维前缀和",
      "file": "02-basic/prefix.md",
      "marked": true,
      "references": [
        {
          "title": "前缀和与差分",
          "url": "https://oi-wiki.org/basic/prefix-sum/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【深进1.例1】求区间和",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P8218",
          "code": "P8218"
        },
        {
          "title": "Subarray Sums II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1661",
          "code": "1661"
        },
        {
          "title": "最大加权矩形",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1719",
          "code": "P1719"
        }
      ],
      "template": "# 前缀和\n\n## 参考资料\n\n- [前缀和与差分](https://oi-wiki.org/basic/prefix-sum/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【深进1.例1】求区间和](https://www.luogu.com.cn/problem/P8218)\n- [Subarray Sums II](https://cses.fi/problemset/task/1661)\n- [最大加权矩形](https://www.luogu.com.cn/problem/P1719)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "difference",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "差分",
      "nameEn": "Difference Arrays",
      "keywords": "区间加 区间修改",
      "file": "02-basic/difference.md",
      "marked": true,
      "references": [
        {
          "title": "前缀和与差分：差分",
          "url": "https://oi-wiki.org/basic/prefix-sum/#差分",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "语文成绩",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2367",
          "code": "P2367"
        },
        {
          "title": "地毯",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3397",
          "code": "P3397"
        }
      ],
      "template": "# 差分\n\n## 参考资料\n\n- [前缀和与差分：差分](https://oi-wiki.org/basic/prefix-sum/#差分)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [语文成绩](https://www.luogu.com.cn/problem/P2367)\n- [地毯](https://www.luogu.com.cn/problem/P3397)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "binary-search",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "二分",
      "nameEn": "Binary Search",
      "keywords": "二分查找 二分答案 lower_bound",
      "file": "02-basic/binary-search.md",
      "marked": true,
      "references": [
        {
          "title": "二分",
          "url": "https://oi-wiki.org/basic/binary/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【深基13.例1】查找",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2249",
          "code": "P2249"
        },
        {
          "title": "[COCI] 砍树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1873",
          "code": "P1873"
        },
        {
          "title": "数列分段 Section II",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1182",
          "code": "P1182"
        }
      ],
      "template": "# 二分\n\n## 参考资料\n\n- [二分](https://oi-wiki.org/basic/binary/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【深基13.例1】查找](https://www.luogu.com.cn/problem/P2249)\n- [\\[COCI\\] 砍树](https://www.luogu.com.cn/problem/P1873)\n- [数列分段 Section II](https://www.luogu.com.cn/problem/P1182)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "radix-convert",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "进制转换",
      "nameEn": "Base Conversion",
      "keywords": "二进制 十六进制 负进制",
      "file": "02-basic/radix-convert.md",
      "marked": true,
      "references": [
        {
          "title": "进位制",
          "url": "https://oi-wiki.org/math/numeral-sys/base/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOIP] 进制转换",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1017",
          "code": "P1017"
        }
      ],
      "template": "# 进制转换\n\n## 参考资料\n\n- [进位制](https://oi-wiki.org/math/numeral-sys/base/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOIP\\] 进制转换](https://www.luogu.com.cn/problem/P1017)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "greedy",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "贪心",
      "nameEn": "Greedy Algorithms",
      "keywords": "区间调度",
      "file": "02-basic/greedy.md",
      "marked": true,
      "references": [
        {
          "title": "贪心",
          "url": "https://oi-wiki.org/basic/greedy/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "凌乱的 yyy / 线段覆盖",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1803",
          "code": "P1803"
        },
        {
          "title": "Tasks and Deadlines",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1630",
          "code": "1630"
        },
        {
          "title": "Movie Festival",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1629",
          "code": "1629"
        }
      ],
      "template": "# 贪心\n\n## 参考资料\n\n- [贪心](https://oi-wiki.org/basic/greedy/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [凌乱的 yyy / 线段覆盖](https://www.luogu.com.cn/problem/P1803)\n- [Tasks and Deadlines](https://cses.fi/problemset/task/1630)\n- [Movie Festival](https://cses.fi/problemset/task/1629)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bitwise",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "位运算",
      "nameEn": "Bit Manipulation",
      "keywords": "位操作 异或 lowbit",
      "file": "02-basic/bitwise.md",
      "marked": true,
      "references": [
        {
          "title": "位操作",
          "url": "https://oi-wiki.org/math/bit/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "136. 只出现一次的数字",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/single-number/",
          "code": "136"
        },
        {
          "title": "Range Xor Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1650",
          "code": "1650"
        }
      ],
      "template": "# 位运算\n\n## 参考资料\n\n- [位操作](https://oi-wiki.org/math/bit/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [136. 只出现一次的数字](https://leetcode.cn/problems/single-number/)\n- [Range Xor Queries](https://cses.fi/problemset/task/1650)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "two-pointer",
      "category": "basic",
      "group": "",
      "groupEn": "",
      "name": "双指针",
      "nameEn": "Two Pointers & Sliding Window",
      "keywords": "滑动窗口 two pointers",
      "file": "02-basic/two-pointer.md",
      "marked": true,
      "references": [
        {
          "title": "双指针",
          "url": "https://oi-wiki.org/misc/two-pointer/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Sum of Two Values",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1640",
          "code": "1640"
        },
        {
          "title": "Playlist",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1141",
          "code": "1141"
        }
      ],
      "template": "# 双指针\n\n## 参考资料\n\n- [双指针](https://oi-wiki.org/misc/two-pointer/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Sum of Two Values](https://cses.fi/problemset/task/1640)\n- [Playlist](https://cses.fi/problemset/task/1141)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bubble-sort",
      "category": "sorting",
      "group": "",
      "groupEn": "",
      "name": "冒泡排序",
      "nameEn": "Bubble Sort",
      "keywords": "冒泡 bubble sort",
      "file": "03-sorting/bubble-sort.md",
      "marked": true,
      "references": [
        {
          "title": "冒泡排序",
          "url": "https://oi-wiki.org/basic/bubble-sort/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Bubble Sort",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_2_A",
          "code": "ALDS1_2_A"
        }
      ],
      "template": "# 冒泡排序\n\n## 参考资料\n\n- [冒泡排序](https://oi-wiki.org/basic/bubble-sort/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Bubble Sort](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_2_A)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "selection-sort",
      "category": "sorting",
      "group": "",
      "groupEn": "",
      "name": "选择排序",
      "nameEn": "Selection Sort",
      "keywords": "selection sort",
      "file": "03-sorting/selection-sort.md",
      "marked": true,
      "references": [
        {
          "title": "选择排序",
          "url": "https://oi-wiki.org/basic/selection-sort/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Selection Sort",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_2_B",
          "code": "ALDS1_2_B"
        }
      ],
      "template": "# 选择排序\n\n## 参考资料\n\n- [选择排序](https://oi-wiki.org/basic/selection-sort/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Selection Sort](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_2_B)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "merge-sort",
      "category": "sorting",
      "group": "",
      "groupEn": "",
      "name": "归并排序",
      "nameEn": "Merge Sort",
      "keywords": "逆序对 merge sort",
      "file": "03-sorting/merge-sort.md",
      "marked": false,
      "references": [
        {
          "title": "归并排序",
          "url": "https://oi-wiki.org/basic/merge-sort/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Merge Sort",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_5_B",
          "code": "ALDS1_5_B"
        },
        {
          "title": "逆序对",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1908",
          "code": "P1908"
        }
      ],
      "template": "# 归并排序\n\n## 参考资料\n\n- [归并排序](https://oi-wiki.org/basic/merge-sort/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Merge Sort](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_5_B)\n- [逆序对](https://www.luogu.com.cn/problem/P1908)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "quick-sort",
      "category": "sorting",
      "group": "",
      "groupEn": "",
      "name": "快速排序",
      "nameEn": "Quicksort",
      "keywords": "快排 quicksort",
      "file": "03-sorting/quick-sort.md",
      "marked": true,
      "references": [
        {
          "title": "快速排序",
          "url": "https://oi-wiki.org/basic/quick-sort/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】排序",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1177",
          "code": "P1177"
        },
        {
          "title": "Quick Sort",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_6_C",
          "code": "ALDS1_6_C"
        }
      ],
      "template": "# 快速排序\n\n## 参考资料\n\n- [快速排序](https://oi-wiki.org/basic/quick-sort/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】排序](https://www.luogu.com.cn/problem/P1177)\n- [Quick Sort](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_6_C)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bucket-sort",
      "category": "sorting",
      "group": "",
      "groupEn": "",
      "name": "桶排序",
      "nameEn": "Bucket Sort",
      "keywords": "分桶 bucket sort",
      "file": "03-sorting/bucket-sort.md",
      "marked": false,
      "references": [
        {
          "title": "桶排序",
          "url": "https://oi-wiki.org/basic/bucket-sort/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "164. 最大间距",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/maximum-gap/",
          "code": "164"
        }
      ],
      "template": "# 桶排序\n\n## 参考资料\n\n- [桶排序](https://oi-wiki.org/basic/bucket-sort/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [164. 最大间距](https://leetcode.cn/problems/maximum-gap/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "dfs",
      "category": "search",
      "group": "",
      "groupEn": "",
      "name": "DFS",
      "nameEn": "Depth-First Search (DFS)",
      "keywords": "深度优先 回溯",
      "file": "04-search/dfs.md",
      "marked": true,
      "references": [
        {
          "title": "DFS（搜索）",
          "url": "https://oi-wiki.org/search/dfs/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "全排列问题",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1706",
          "code": "P1706"
        },
        {
          "title": "走迷宫",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1238",
          "code": "P1238"
        },
        {
          "title": "[USACO] 八皇后 Checker Challenge",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1219",
          "code": "P1219"
        }
      ],
      "template": "# DFS\n\n## 参考资料\n\n- [DFS（搜索）](https://oi-wiki.org/search/dfs/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [全排列问题](https://www.luogu.com.cn/problem/P1706)\n- [走迷宫](https://www.luogu.com.cn/problem/P1238)\n- [\\[USACO\\] 八皇后 Checker Challenge](https://www.luogu.com.cn/problem/P1219)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bfs",
      "category": "search",
      "group": "",
      "groupEn": "",
      "name": "BFS",
      "nameEn": "Breadth-First Search (BFS)",
      "keywords": "广度优先 网格最短路",
      "file": "04-search/bfs.md",
      "marked": true,
      "references": [
        {
          "title": "BFS（搜索）",
          "url": "https://oi-wiki.org/search/bfs/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "马的遍历",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1443",
          "code": "P1443"
        },
        {
          "title": "Labyrinth",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1193",
          "code": "1193"
        },
        {
          "title": "Monsters",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1194",
          "code": "1194"
        }
      ],
      "template": "# BFS\n\n## 参考资料\n\n- [BFS（搜索）](https://oi-wiki.org/search/bfs/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [马的遍历](https://www.luogu.com.cn/problem/P1443)\n- [Labyrinth](https://cses.fi/problemset/task/1193)\n- [Monsters](https://cses.fi/problemset/task/1194)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "pruning",
      "category": "search",
      "group": "",
      "groupEn": "",
      "name": "剪枝",
      "nameEn": "Search Pruning",
      "keywords": "搜索优化 回溯",
      "file": "04-search/pruning.md",
      "marked": true,
      "references": [
        {
          "title": "搜索优化",
          "url": "https://oi-wiki.org/search/opt/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "小木棍",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1120",
          "code": "P1120"
        },
        {
          "title": "Grid Path Description",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1625",
          "code": "1625"
        }
      ],
      "template": "# 剪枝\n\n## 参考资料\n\n- [搜索优化](https://oi-wiki.org/search/opt/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [小木棍](https://www.luogu.com.cn/problem/P1120)\n- [Grid Path Description](https://cses.fi/problemset/task/1625)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "knapsack",
      "category": "dp",
      "group": "背包问题",
      "groupEn": "Knapsack",
      "name": "背包问题",
      "nameEn": "Knapsack Problem",
      "keywords": "背包DP 容量 状态设计",
      "file": "05-dp/knapsack.md",
      "marked": false,
      "references": [
        {
          "title": "背包 DP 基础",
          "url": "https://oi-wiki.org/dp/knapsack/basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "D - Knapsack 1",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_d",
          "code": "dp_d"
        }
      ],
      "template": "# 背包问题\n\n## 参考资料\n\n- [背包 DP 基础](https://oi-wiki.org/dp/knapsack/basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [D - Knapsack 1](https://atcoder.jp/contests/dp/tasks/dp_d)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "knapsack-01",
      "category": "dp",
      "group": "背包问题",
      "groupEn": "Knapsack",
      "name": "01背包",
      "nameEn": "0-1 Knapsack",
      "keywords": "0-1背包 01 knapsack",
      "file": "05-dp/knapsack-01.md",
      "marked": true,
      "references": [
        {
          "title": "0-1 背包",
          "url": "https://oi-wiki.org/dp/knapsack/basic/#0-1-背包",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOIP] 采药",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1048",
          "code": "P1048"
        },
        {
          "title": "E - Knapsack 2",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_e",
          "code": "dp_e"
        }
      ],
      "parent": "knapsack",
      "template": "# 01背包\n\n## 参考资料\n\n- [0-1 背包](https://oi-wiki.org/dp/knapsack/basic/#0-1-背包)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOIP\\] 采药](https://www.luogu.com.cn/problem/P1048)\n- [E - Knapsack 2](https://atcoder.jp/contests/dp/tasks/dp_e)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "knapsack-complete",
      "category": "dp",
      "group": "背包问题",
      "groupEn": "Knapsack",
      "name": "完全背包",
      "nameEn": "Unbounded Knapsack",
      "keywords": "无限背包 零钱兑换",
      "file": "05-dp/knapsack-complete.md",
      "marked": true,
      "references": [
        {
          "title": "完全背包",
          "url": "https://oi-wiki.org/dp/knapsack/basic/#完全背包",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "疯狂的采药",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1616",
          "code": "P1616"
        },
        {
          "title": "Minimizing Coins",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1634",
          "code": "1634"
        },
        {
          "title": "Coin Combinations II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1636",
          "code": "1636"
        }
      ],
      "parent": "knapsack",
      "template": "# 完全背包\n\n## 参考资料\n\n- [完全背包](https://oi-wiki.org/dp/knapsack/basic/#完全背包)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [疯狂的采药](https://www.luogu.com.cn/problem/P1616)\n- [Minimizing Coins](https://cses.fi/problemset/task/1634)\n- [Coin Combinations II](https://cses.fi/problemset/task/1636)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "knapsack-multiple",
      "category": "dp",
      "group": "背包问题",
      "groupEn": "Knapsack",
      "name": "多重背包",
      "nameEn": "Bounded Knapsack",
      "keywords": "有界背包 二进制拆分",
      "file": "05-dp/knapsack-multiple.md",
      "marked": false,
      "references": [
        {
          "title": "多重背包",
          "url": "https://oi-wiki.org/dp/knapsack/basic/#多重背包",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "宝物筛选",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1776",
          "code": "P1776"
        }
      ],
      "parent": "knapsack",
      "template": "# 多重背包\n\n## 参考资料\n\n- [多重背包](https://oi-wiki.org/dp/knapsack/basic/#多重背包)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [宝物筛选](https://www.luogu.com.cn/problem/P1776)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "knapsack-mixed",
      "category": "dp",
      "group": "背包问题",
      "groupEn": "Knapsack",
      "name": "混合背包",
      "nameEn": "Mixed Knapsack",
      "keywords": "混合三类背包",
      "file": "05-dp/knapsack-mixed.md",
      "marked": false,
      "references": [
        {
          "title": "背包 DP 进阶",
          "url": "https://oi-wiki.org/dp/knapsack/advanced/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "樱花",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1833",
          "code": "P1833"
        }
      ],
      "parent": "knapsack",
      "template": "# 混合背包\n\n## 参考资料\n\n- [背包 DP 进阶](https://oi-wiki.org/dp/knapsack/advanced/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [樱花](https://www.luogu.com.cn/problem/P1833)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "knapsack-group",
      "category": "dp",
      "group": "背包问题",
      "groupEn": "Knapsack",
      "name": "分组背包",
      "nameEn": "Grouped Knapsack",
      "keywords": "每组至多取一件",
      "file": "05-dp/knapsack-group.md",
      "marked": false,
      "references": [
        {
          "title": "背包 DP 基础",
          "url": "https://oi-wiki.org/dp/knapsack/basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "通天之分组背包",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1757",
          "code": "P1757"
        }
      ],
      "parent": "knapsack",
      "template": "# 分组背包\n\n## 参考资料\n\n- [背包 DP 基础](https://oi-wiki.org/dp/knapsack/basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [通天之分组背包](https://www.luogu.com.cn/problem/P1757)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "recurrence",
      "category": "dp",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "递推",
      "nameEn": "Recurrence & Linear DP",
      "keywords": "递归 斐波那契 台阶",
      "file": "05-dp/recurrence.md",
      "marked": true,
      "references": [
        {
          "title": "递归与分治",
          "url": "https://oi-wiki.org/basic/divide-and-conquer/",
          "source": "OI Wiki"
        },
        {
          "title": "动态规划基础",
          "url": "https://oi-wiki.org/dp/basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "数楼梯",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1255",
          "code": "P1255"
        },
        {
          "title": "A - Frog 1",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_a",
          "code": "dp_a"
        },
        {
          "title": "[NOIP] 过河卒",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1002",
          "code": "P1002"
        }
      ],
      "template": "# 递推\n\n## 参考资料\n\n- [递归与分治](https://oi-wiki.org/basic/divide-and-conquer/)\n- [动态规划基础](https://oi-wiki.org/dp/basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [数楼梯](https://www.luogu.com.cn/problem/P1255)\n- [A - Frog 1](https://atcoder.jp/contests/dp/tasks/dp_a)\n- [\\[NOIP\\] 过河卒](https://www.luogu.com.cn/problem/P1002)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "memo",
      "category": "dp",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "记忆化搜索",
      "nameEn": "Memoized DFS",
      "keywords": "记搜 记忆化 DFS",
      "file": "05-dp/memo.md",
      "marked": true,
      "references": [
        {
          "title": "记忆化搜索",
          "url": "https://oi-wiki.org/dp/memo/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[SHOI] 滑雪",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1434",
          "code": "P1434"
        }
      ],
      "template": "# 记忆化搜索\n\n## 参考资料\n\n- [记忆化搜索](https://oi-wiki.org/dp/memo/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[SHOI\\] 滑雪](https://www.luogu.com.cn/problem/P1434)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "lcs",
      "category": "dp",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "最长公共子序列-LCS",
      "nameEn": "Longest Common Subsequence (LCS)",
      "keywords": "LCS 序列DP 子序列",
      "file": "05-dp/lcs.md",
      "marked": true,
      "references": [
        {
          "title": "动态规划基础",
          "url": "https://oi-wiki.org/dp/basic/",
          "source": "OI Wiki"
        },
        {
          "title": "Wikipedia：最长公共子序列",
          "url": "https://en.wikipedia.org/wiki/Longest_common_subsequence",
          "source": "en.wikipedia.org"
        }
      ],
      "problems": [
        {
          "title": "1143. 最长公共子序列",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/longest-common-subsequence/",
          "code": "1143"
        },
        {
          "title": "F - LCS",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_f",
          "code": "dp_f"
        },
        {
          "title": "Edit Distance（编辑距离，序列 DP 拓展）",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1639",
          "code": "1639"
        }
      ],
      "template": "# 最长公共子序列-LCS\n\n## 参考资料\n\n- [动态规划基础](https://oi-wiki.org/dp/basic/)\n- [Wikipedia：最长公共子序列](https://en.wikipedia.org/wiki/Longest_common_subsequence)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [1143. 最长公共子序列](https://leetcode.cn/problems/longest-common-subsequence/)\n- [F - LCS](https://atcoder.jp/contests/dp/tasks/dp_f)\n- [Edit Distance（编辑距离，序列 DP 拓展）](https://cses.fi/problemset/task/1639)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "lis",
      "category": "dp",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "最长上升子序列-LIS",
      "nameEn": "Longest Increasing Subsequence (LIS)",
      "keywords": "LIS 最长递增子序列",
      "file": "05-dp/lis.md",
      "marked": true,
      "references": [
        {
          "title": "动态规划基础",
          "url": "https://oi-wiki.org/dp/basic/",
          "source": "OI Wiki"
        },
        {
          "title": "CP-Algorithms：LIS",
          "url": "https://cp-algorithms.com/dynamic_programming/longest_increasing_subsequence.html",
          "source": "cp-algorithms.com"
        }
      ],
      "problems": [
        {
          "title": "Increasing Subsequence",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1145",
          "code": "1145"
        },
        {
          "title": "[NOIP] 导弹拦截",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1020",
          "code": "P1020"
        }
      ],
      "template": "# 最长上升子序列-LIS\n\n## 参考资料\n\n- [动态规划基础](https://oi-wiki.org/dp/basic/)\n- [CP-Algorithms：LIS](https://cp-algorithms.com/dynamic_programming/longest_increasing_subsequence.html)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Increasing Subsequence](https://cses.fi/problemset/task/1145)\n- [\\[NOIP\\] 导弹拦截](https://www.luogu.com.cn/problem/P1020)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "tree-dp",
      "category": "dp",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "树形DP",
      "nameEn": "Tree DP",
      "keywords": "树形动态规划",
      "file": "05-dp/tree-dp.md",
      "marked": true,
      "references": [
        {
          "title": "树形 DP",
          "url": "https://oi-wiki.org/dp/tree/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "没有上司的舞会",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1352",
          "code": "P1352"
        },
        {
          "title": "Tree Matching",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1130",
          "code": "1130"
        }
      ],
      "template": "# 树形DP\n\n## 参考资料\n\n- [树形 DP](https://oi-wiki.org/dp/tree/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [没有上司的舞会](https://www.luogu.com.cn/problem/P1352)\n- [Tree Matching](https://cses.fi/problemset/task/1130)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "reroot",
      "category": "dp",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "换根DP",
      "nameEn": "Rerooting Tree DP",
      "keywords": "换根 树上距离和",
      "file": "05-dp/reroot.md",
      "marked": false,
      "references": [
        {
          "title": "换根 DP",
          "url": "https://oi-wiki.org/dp/tree/#换根-dp",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Tree Distances II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1133",
          "code": "1133"
        },
        {
          "title": "V - Subtree",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_v",
          "code": "dp_v"
        }
      ],
      "template": "# 换根DP\n\n## 参考资料\n\n- [换根 DP](https://oi-wiki.org/dp/tree/#换根-dp)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Tree Distances II](https://cses.fi/problemset/task/1133)\n- [V - Subtree](https://atcoder.jp/contests/dp/tasks/dp_v)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "tree-knapsack",
      "category": "dp",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "树上背包",
      "nameEn": "Tree Knapsack DP",
      "keywords": "依赖背包 树形背包",
      "file": "05-dp/tree-knapsack.md",
      "marked": false,
      "references": [
        {
          "title": "树上背包",
          "url": "https://oi-wiki.org/dp/tree/#树上背包",
          "source": "OI Wiki"
        },
        {
          "title": "背包 DP 进阶",
          "url": "https://oi-wiki.org/dp/knapsack/advanced/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[CTSC] 选课",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2014",
          "code": "P2014"
        },
        {
          "title": "[HAOI] 树上染色",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3177",
          "code": "P3177"
        }
      ],
      "template": "# 树上背包\n\n## 参考资料\n\n- [树上背包](https://oi-wiki.org/dp/tree/#树上背包)\n- [背包 DP 进阶](https://oi-wiki.org/dp/knapsack/advanced/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[CTSC\\] 选课](https://www.luogu.com.cn/problem/P2014)\n- [\\[HAOI\\] 树上染色](https://www.luogu.com.cn/problem/P3177)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "interval-dp",
      "category": "dp",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "区间DP",
      "nameEn": "Interval DP",
      "keywords": "区间合并",
      "file": "05-dp/interval-dp.md",
      "marked": false,
      "references": [
        {
          "title": "区间 DP",
          "url": "https://oi-wiki.org/dp/interval/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOI] 石子合并",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1880",
          "code": "P1880"
        },
        {
          "title": "N - Slimes",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_n",
          "code": "dp_n"
        },
        {
          "title": "[CQOI] 涂色",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4170",
          "code": "P4170"
        }
      ],
      "template": "# 区间DP\n\n## 参考资料\n\n- [区间 DP](https://oi-wiki.org/dp/interval/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOI\\] 石子合并](https://www.luogu.com.cn/problem/P1880)\n- [N - Slimes](https://atcoder.jp/contests/dp/tasks/dp_n)\n- [\\[CQOI\\] 涂色](https://www.luogu.com.cn/problem/P4170)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "state-dp",
      "category": "dp",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "状压DP",
      "nameEn": "Bitmask / State-Compression DP",
      "keywords": "状态压缩 子集DP bitmask",
      "file": "05-dp/state-dp.md",
      "marked": true,
      "references": [
        {
          "title": "状压 DP",
          "url": "https://oi-wiki.org/dp/state/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "O - Matching",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_o",
          "code": "dp_o"
        },
        {
          "title": "[USACO] Corn Fields G",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1879",
          "code": "P1879"
        },
        {
          "title": "Hamiltonian Flights",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1690",
          "code": "1690"
        }
      ],
      "template": "# 状压DP\n\n## 参考资料\n\n- [状压 DP](https://oi-wiki.org/dp/state/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [O - Matching](https://atcoder.jp/contests/dp/tasks/dp_o)\n- [\\[USACO\\] Corn Fields G](https://www.luogu.com.cn/problem/P1879)\n- [Hamiltonian Flights](https://cses.fi/problemset/task/1690)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "digit-dp",
      "category": "dp",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "数位DP",
      "nameEn": "Digit DP",
      "keywords": "数字计数",
      "file": "05-dp/digit-dp.md",
      "marked": true,
      "references": [
        {
          "title": "数位 DP",
          "url": "https://oi-wiki.org/dp/number/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[SCOI] windy 数",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2657",
          "code": "P2657"
        },
        {
          "title": "S - Digit Sum",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_s",
          "code": "dp_s"
        }
      ],
      "template": "# 数位DP\n\n## 参考资料\n\n- [数位 DP](https://oi-wiki.org/dp/number/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[SCOI\\] windy 数](https://www.luogu.com.cn/problem/P2657)\n- [S - Digit Sum](https://atcoder.jp/contests/dp/tasks/dp_s)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "linked-list",
      "category": "ds",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "链表",
      "nameEn": "Linked List",
      "keywords": "单链表 双向链表",
      "file": "06-ds/linked-list.md",
      "marked": false,
      "references": [
        {
          "title": "链表",
          "url": "https://oi-wiki.org/ds/linked-list/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "队列安排",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1160",
          "code": "P1160"
        }
      ],
      "template": "# 链表\n\n## 参考资料\n\n- [链表](https://oi-wiki.org/ds/linked-list/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [队列安排](https://www.luogu.com.cn/problem/P1160)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "stack",
      "category": "ds",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "栈",
      "nameEn": "Stack",
      "keywords": "后进先出 括号栈",
      "file": "06-ds/stack.md",
      "marked": false,
      "references": [
        {
          "title": "栈",
          "url": "https://oi-wiki.org/ds/stack/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "后缀表达式",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1449",
          "code": "P1449"
        },
        {
          "title": "表达式括号匹配",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1739",
          "code": "P1739"
        }
      ],
      "template": "# 栈\n\n## 参考资料\n\n- [栈](https://oi-wiki.org/ds/stack/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [后缀表达式](https://www.luogu.com.cn/problem/P1449)\n- [表达式括号匹配](https://www.luogu.com.cn/problem/P1739)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "queue",
      "category": "ds",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "队列",
      "nameEn": "Queue",
      "keywords": "先进先出 FIFO",
      "file": "06-ds/queue.md",
      "marked": false,
      "references": [
        {
          "title": "队列",
          "url": "https://oi-wiki.org/ds/queue/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Queue",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_3_B",
          "code": "ALDS1_3_B"
        }
      ],
      "template": "# 队列\n\n## 参考资料\n\n- [队列](https://oi-wiki.org/ds/queue/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Queue](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_3_B)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "tree",
      "category": "ds",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "树",
      "nameEn": "Trees & Traversals",
      "keywords": "二叉树 树的遍历",
      "file": "06-ds/tree.md",
      "marked": false,
      "references": [
        {
          "title": "树基础",
          "url": "https://oi-wiki.org/graph/tree-basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Tree Walk",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_7_C",
          "code": "ALDS1_7_C"
        },
        {
          "title": "[NOIP] 求先序排列",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1030",
          "code": "P1030"
        },
        {
          "title": "Tree Diameter",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1131",
          "code": "1131"
        }
      ],
      "template": "# 树\n\n## 参考资料\n\n- [树基础](https://oi-wiki.org/graph/tree-basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Tree Walk](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_7_C)\n- [\\[NOIP\\] 求先序排列](https://www.luogu.com.cn/problem/P1030)\n- [Tree Diameter](https://cses.fi/problemset/task/1131)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "heap",
      "category": "ds",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "堆",
      "nameEn": "Binary Heap & Priority Queue",
      "keywords": "优先队列 二叉堆",
      "file": "06-ds/heap.md",
      "marked": false,
      "references": [
        {
          "title": "二叉堆",
          "url": "https://oi-wiki.org/ds/binary-heap/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】堆",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3378",
          "code": "P3378"
        },
        {
          "title": "[NOIP] 合并果子",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1090",
          "code": "P1090"
        },
        {
          "title": "295. 数据流的中位数",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/find-median-from-data-stream/",
          "code": "295"
        }
      ],
      "template": "# 堆\n\n## 参考资料\n\n- [二叉堆](https://oi-wiki.org/ds/binary-heap/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】堆](https://www.luogu.com.cn/problem/P3378)\n- [\\[NOIP\\] 合并果子](https://www.luogu.com.cn/problem/P1090)\n- [295. 数据流的中位数](https://leetcode.cn/problems/find-median-from-data-stream/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "hash-table",
      "category": "ds",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "哈希表",
      "nameEn": "Hash Table",
      "keywords": "散列表 散列",
      "file": "06-ds/hash-table.md",
      "marked": false,
      "references": [
        {
          "title": "哈希表",
          "url": "https://oi-wiki.org/ds/hash/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "706. 设计哈希映射",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/design-hashmap/",
          "code": "706"
        },
        {
          "title": "Dictionary",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_4_C",
          "code": "ALDS1_4_C"
        }
      ],
      "template": "# 哈希表\n\n## 参考资料\n\n- [哈希表](https://oi-wiki.org/ds/hash/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [706. 设计哈希映射](https://leetcode.cn/problems/design-hashmap/)\n- [Dictionary](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_4_C)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "mo",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "莫队算法",
      "nameEn": "Mo's Algorithm",
      "keywords": "离线区间 根号分治",
      "file": "06-ds/mo.md",
      "marked": false,
      "references": [
        {
          "title": "普通莫队算法",
          "url": "https://oi-wiki.org/misc/mo-algo/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[国家集训队] 小 Z 的袜子",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1494",
          "code": "P1494"
        }
      ],
      "template": "# 莫队算法\n\n## 参考资料\n\n- [普通莫队算法](https://oi-wiki.org/misc/mo-algo/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[国家集训队\\] 小 Z 的袜子](https://www.luogu.com.cn/problem/P1494)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "blocks",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "分块",
      "nameEn": "Square-Root Decomposition",
      "keywords": "块状数组 根号分治",
      "file": "06-ds/blocks.md",
      "marked": false,
      "references": [
        {
          "title": "分块思想",
          "url": "https://oi-wiki.org/ds/decompose/",
          "source": "OI Wiki"
        },
        {
          "title": "块状数组",
          "url": "https://oi-wiki.org/ds/block-array/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "数列分块入门 1",
          "source": "LibreOJ",
          "url": "https://loj.ac/p/6277",
          "code": "6277"
        }
      ],
      "template": "# 分块\n\n## 参考资料\n\n- [分块思想](https://oi-wiki.org/ds/decompose/)\n- [块状数组](https://oi-wiki.org/ds/block-array/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [数列分块入门 1](https://loj.ac/p/6277)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "monotonic-stack",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "单调栈",
      "nameEn": "Monotonic Stack",
      "keywords": "下一个更大元素",
      "file": "06-ds/monotonic-stack.md",
      "marked": true,
      "references": [
        {
          "title": "单调栈",
          "url": "https://oi-wiki.org/ds/monotonic-stack/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】单调栈",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5788",
          "code": "P5788"
        },
        {
          "title": "Nearest Smaller Values",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1645",
          "code": "1645"
        },
        {
          "title": "84. 柱状图中最大的矩形",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/largest-rectangle-in-histogram/",
          "code": "84"
        }
      ],
      "template": "# 单调栈\n\n## 参考资料\n\n- [单调栈](https://oi-wiki.org/ds/monotonic-stack/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】单调栈](https://www.luogu.com.cn/problem/P5788)\n- [Nearest Smaller Values](https://cses.fi/problemset/task/1645)\n- [84. 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "monotonic-queue",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "单调队列",
      "nameEn": "Monotonic Queue",
      "keywords": "滑动窗口 双端队列",
      "file": "06-ds/monotonic-queue.md",
      "marked": true,
      "references": [
        {
          "title": "单调队列",
          "url": "https://oi-wiki.org/ds/monotonic-queue/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "滑动窗口 /【模板】单调队列",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1886",
          "code": "P1886"
        },
        {
          "title": "862. 和至少为 K 的最短子数组",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/shortest-subarray-with-sum-at-least-k/",
          "code": "862"
        }
      ],
      "template": "# 单调队列\n\n## 参考资料\n\n- [单调队列](https://oi-wiki.org/ds/monotonic-queue/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [滑动窗口 /【模板】单调队列](https://www.luogu.com.cn/problem/P1886)\n- [862. 和至少为 K 的最短子数组](https://leetcode.cn/problems/shortest-subarray-with-sum-at-least-k/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "segment-tree",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "线段树",
      "nameEn": "Segment Tree",
      "keywords": "区间更新 懒标记",
      "file": "06-ds/segment-tree.md",
      "marked": true,
      "references": [
        {
          "title": "线段树基础",
          "url": "https://oi-wiki.org/ds/seg/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】线段树 1",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3372",
          "code": "P3372"
        },
        {
          "title": "【模板】线段树 2",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3373",
          "code": "P3373"
        },
        {
          "title": "Subarray Sum Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1190",
          "code": "1190"
        }
      ],
      "template": "# 线段树\n\n## 参考资料\n\n- [线段树基础](https://oi-wiki.org/ds/seg/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】线段树 1](https://www.luogu.com.cn/problem/P3372)\n- [【模板】线段树 2](https://www.luogu.com.cn/problem/P3373)\n- [Subarray Sum Queries](https://cses.fi/problemset/task/1190)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fenwick",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "树状数组",
      "nameEn": "Fenwick Tree (BIT)",
      "keywords": "BIT Fenwick",
      "file": "06-ds/fenwick.md",
      "marked": true,
      "references": [
        {
          "title": "树状数组",
          "url": "https://oi-wiki.org/ds/fenwick/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】树状数组 1",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3374",
          "code": "P3374"
        },
        {
          "title": "【模板】树状数组 2",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3368",
          "code": "P3368"
        },
        {
          "title": "Salary Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1144",
          "code": "1144"
        }
      ],
      "template": "# 树状数组\n\n## 参考资料\n\n- [树状数组](https://oi-wiki.org/ds/fenwick/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】树状数组 1](https://www.luogu.com.cn/problem/P3374)\n- [【模板】树状数组 2](https://www.luogu.com.cn/problem/P3368)\n- [Salary Queries](https://cses.fi/problemset/task/1144)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "sparse-table",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "ST表",
      "nameEn": "Sparse Table (RMQ)",
      "keywords": "稀疏表 RMQ",
      "file": "06-ds/sparse-table.md",
      "marked": true,
      "references": [
        {
          "title": "ST 表",
          "url": "https://oi-wiki.org/ds/sparse-table/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】ST 表",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3865",
          "code": "P3865"
        }
      ],
      "template": "# ST表\n\n## 参考资料\n\n- [ST 表](https://oi-wiki.org/ds/sparse-table/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】ST 表](https://www.luogu.com.cn/problem/P3865)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "dsu",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "并查集",
      "nameEn": "Disjoint Set Union (DSU)",
      "keywords": "DSU 路径压缩",
      "file": "06-ds/dsu.md",
      "marked": true,
      "references": [
        {
          "title": "并查集",
          "url": "https://oi-wiki.org/ds/dsu/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】并查集",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3367",
          "code": "P3367"
        },
        {
          "title": "Road Construction",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1676",
          "code": "1676"
        }
      ],
      "template": "# 并查集\n\n## 参考资料\n\n- [并查集](https://oi-wiki.org/ds/dsu/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】并查集](https://www.luogu.com.cn/problem/P3367)\n- [Road Construction](https://cses.fi/problemset/task/1676)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "weighted-dsu",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "带权并查集",
      "nameEn": "Weighted DSU",
      "keywords": "势能并查集 前缀关系",
      "file": "06-ds/weighted-dsu.md",
      "marked": false,
      "references": [
        {
          "title": "并查集应用",
          "url": "https://oi-wiki.org/topic/dsu-app/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "D - People on a Line",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/abc087/tasks/arc090_b",
          "code": "arc090_b"
        },
        {
          "title": "F - Good Set Query",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/abc328/tasks/abc328_f",
          "code": "abc328_f"
        }
      ],
      "template": "# 带权并查集\n\n## 参考资料\n\n- [并查集应用](https://oi-wiki.org/topic/dsu-app/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [D - People on a Line](https://atcoder.jp/contests/abc087/tasks/arc090_b)\n- [F - Good Set Query](https://atcoder.jp/contests/abc328/tasks/abc328_f)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "relational-dsu",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "种类并查集",
      "nameEn": "Relational DSU",
      "keywords": "扩展域并查集",
      "file": "06-ds/relational-dsu.md",
      "marked": false,
      "references": [
        {
          "title": "并查集应用",
          "url": "https://oi-wiki.org/topic/dsu-app/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOI] 食物链",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2024",
          "code": "P2024"
        },
        {
          "title": "[NOIP] 关押罪犯",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1525",
          "code": "P1525"
        }
      ],
      "template": "# 种类并查集\n\n## 参考资料\n\n- [并查集应用](https://oi-wiki.org/topic/dsu-app/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOI\\] 食物链](https://www.luogu.com.cn/problem/P2024)\n- [\\[NOIP\\] 关押罪犯](https://www.luogu.com.cn/problem/P1525)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "persistent-dsu",
      "category": "ds",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "可持久化并查集",
      "nameEn": "Persistent DSU",
      "keywords": "版本并查集",
      "file": "06-ds/persistent-dsu.md",
      "marked": false,
      "references": [
        {
          "title": "可持久化数据结构",
          "url": "https://oi-wiki.org/ds/persistent/",
          "source": "OI Wiki"
        },
        {
          "title": "并查集",
          "url": "https://oi-wiki.org/ds/dsu/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】可持久化并查集",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3402",
          "code": "P3402"
        }
      ],
      "template": "# 可持久化并查集\n\n## 参考资料\n\n- [可持久化数据结构](https://oi-wiki.org/ds/persistent/)\n- [并查集](https://oi-wiki.org/ds/dsu/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】可持久化并查集](https://www.luogu.com.cn/problem/P3402)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "hld",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "树链剖分",
      "nameEn": "Heavy-Light Decomposition (HLD)",
      "keywords": "重链剖分 HLD",
      "file": "06-ds/hld.md",
      "marked": false,
      "references": [
        {
          "title": "树链剖分",
          "url": "https://oi-wiki.org/graph/hld/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】重链剖分",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3384",
          "code": "P3384"
        }
      ],
      "template": "# 树链剖分\n\n## 参考资料\n\n- [树链剖分](https://oi-wiki.org/graph/hld/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】重链剖分](https://www.luogu.com.cn/problem/P3384)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fenwick-2d",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "二维树状数组",
      "nameEn": "2D Fenwick Tree",
      "keywords": "2D BIT 矩形和",
      "file": "06-ds/fenwick-2d.md",
      "marked": false,
      "references": [
        {
          "title": "树状数组",
          "url": "https://oi-wiki.org/ds/fenwick/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "上帝造题的七分钟",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4514",
          "code": "P4514"
        },
        {
          "title": "Forest Queries II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1739",
          "code": "1739"
        }
      ],
      "template": "# 二维树状数组\n\n## 参考资料\n\n- [树状数组](https://oi-wiki.org/ds/fenwick/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [上帝造题的七分钟](https://www.luogu.com.cn/problem/P4514)\n- [Forest Queries II](https://cses.fi/problemset/task/1739)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "segment-tree-2d",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "二维线段树",
      "nameEn": "2D Segment Tree",
      "keywords": "线段树套线段树",
      "file": "06-ds/segment-tree-2d.md",
      "marked": false,
      "references": [
        {
          "title": "线段树套线段树",
          "url": "https://oi-wiki.org/ds/seg-in-seg/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[POI] TET-Tetris 3D",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3437",
          "code": "P3437"
        }
      ],
      "template": "# 二维线段树\n\n## 参考资料\n\n- [线段树套线段树](https://oi-wiki.org/ds/seg-in-seg/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[POI\\] TET-Tetris 3D](https://www.luogu.com.cn/problem/P3437)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "segment-divide",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "线段树分治",
      "nameEn": "Segment Tree Divide & Conquer",
      "keywords": "动态连通性 可撤销并查集",
      "file": "06-ds/segment-divide.md",
      "marked": false,
      "references": [
        {
          "title": "线段树与离线询问",
          "url": "https://oi-wiki.org/topic/segment-tree-offline/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "二分图 /【模板】线段树分治",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5787",
          "code": "P5787"
        }
      ],
      "template": "# 线段树分治\n\n## 参考资料\n\n- [线段树与离线询问](https://oi-wiki.org/topic/segment-tree-offline/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [二分图 /【模板】线段树分治](https://www.luogu.com.cn/problem/P5787)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "dsu-on-tree",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "树上启发式合并",
      "nameEn": "DSU on Tree (Sack)",
      "keywords": "DSU on tree",
      "file": "06-ds/dsu-on-tree.md",
      "marked": false,
      "references": [
        {
          "title": "树上启发式合并",
          "url": "https://oi-wiki.org/graph/dsu-on-tree/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Lomsat gelral",
          "source": "Codeforces",
          "url": "https://codeforces.com/problemset/problem/600/E",
          "code": "600E"
        }
      ],
      "template": "# 树上启发式合并\n\n## 参考资料\n\n- [树上启发式合并](https://oi-wiki.org/graph/dsu-on-tree/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Lomsat gelral](https://codeforces.com/problemset/problem/600/E)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "lct",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "动态树LCT",
      "nameEn": "Link-Cut Tree (LCT)",
      "keywords": "Link Cut Tree 动态树",
      "file": "06-ds/lct.md",
      "marked": false,
      "references": [
        {
          "title": "Link Cut Tree",
          "url": "https://oi-wiki.org/ds/lct/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】动态树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3690",
          "code": "P3690"
        }
      ],
      "template": "# 动态树LCT\n\n## 参考资料\n\n- [Link Cut Tree](https://oi-wiki.org/ds/lct/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】动态树](https://www.luogu.com.cn/problem/P3690)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "balanced-tree",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "平衡树",
      "nameEn": "Balanced BST",
      "keywords": "Treap Splay 有序集合",
      "file": "06-ds/balanced-tree.md",
      "marked": false,
      "references": [
        {
          "title": "二叉搜索树与平衡树",
          "url": "https://oi-wiki.org/ds/bst/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】普通平衡树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3369",
          "code": "P3369"
        },
        {
          "title": "【模板】文艺平衡树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3391",
          "code": "P3391"
        }
      ],
      "template": "# 平衡树\n\n## 参考资料\n\n- [二叉搜索树与平衡树](https://oi-wiki.org/ds/bst/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】普通平衡树](https://www.luogu.com.cn/problem/P3369)\n- [【模板】文艺平衡树](https://www.luogu.com.cn/problem/P3391)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "virtual-tree",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "虚树",
      "nameEn": "Virtual Tree",
      "keywords": "关键点压缩",
      "file": "06-ds/virtual-tree.md",
      "marked": false,
      "references": [
        {
          "title": "虚树",
          "url": "https://oi-wiki.org/graph/virtual-tree/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[SDOI] 消耗战",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2495",
          "code": "P2495"
        }
      ],
      "template": "# 虚树\n\n## 参考资料\n\n- [虚树](https://oi-wiki.org/graph/virtual-tree/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[SDOI\\] 消耗战](https://www.luogu.com.cn/problem/P2495)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "tree-of-trees",
      "category": "ds",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "树套树",
      "nameEn": "Nested Trees (Tree of Trees)",
      "keywords": "线段树套平衡树",
      "file": "06-ds/tree-of-trees.md",
      "marked": false,
      "references": [
        {
          "title": "线段树套平衡树",
          "url": "https://oi-wiki.org/ds/balanced-in-seg/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】树套树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3380",
          "code": "P3380"
        }
      ],
      "template": "# 树套树\n\n## 参考资料\n\n- [线段树套平衡树](https://oi-wiki.org/ds/balanced-in-seg/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】树套树](https://www.luogu.com.cn/problem/P3380)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "shortest-path",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "最短路问题",
      "nameEn": "Shortest Paths",
      "keywords": "单源最短路 全源最短路",
      "file": "07-graph/shortest-path.md",
      "marked": false,
      "references": [
        {
          "title": "最短路",
          "url": "https://oi-wiki.org/graph/shortest-path/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】单源最短路径（标准版）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4779",
          "code": "P4779"
        },
        {
          "title": "Shortest Routes II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1672",
          "code": "1672"
        }
      ],
      "template": "# 最短路问题\n\n## 参考资料\n\n- [最短路](https://oi-wiki.org/graph/shortest-path/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】单源最短路径（标准版）](https://www.luogu.com.cn/problem/P4779)\n- [Shortest Routes II](https://cses.fi/problemset/task/1672)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "dijkstra",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "Dijkstra",
      "nameEn": "Dijkstra's Algorithm",
      "keywords": "迪杰斯特拉 堆优化 非负权",
      "file": "07-graph/dijkstra.md",
      "marked": true,
      "references": [
        {
          "title": "最短路：Dijkstra",
          "url": "https://oi-wiki.org/graph/shortest-path/#dijkstra-算法",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】单源最短路径（标准版）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4779",
          "code": "P4779"
        },
        {
          "title": "Investigation（最短路计数）",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1202",
          "code": "1202"
        },
        {
          "title": "Flight Discount",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1195",
          "code": "1195"
        }
      ],
      "parent": "shortest-path",
      "template": "# Dijkstra\n\n## 参考资料\n\n- [最短路：Dijkstra](https://oi-wiki.org/graph/shortest-path/#dijkstra-算法)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】单源最短路径（标准版）](https://www.luogu.com.cn/problem/P4779)\n- [Investigation（最短路计数）](https://cses.fi/problemset/task/1202)\n- [Flight Discount](https://cses.fi/problemset/task/1195)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "spfa",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "SPFA",
      "nameEn": "Bellman-Ford / SPFA",
      "keywords": "负权 判负环 队列 Bellman-Ford",
      "file": "07-graph/spfa.md",
      "marked": true,
      "references": [
        {
          "title": "最短路：SPFA",
          "url": "https://oi-wiki.org/graph/shortest-path/#队列优化spfa",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】负环",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3385",
          "code": "P3385"
        }
      ],
      "parent": "shortest-path",
      "template": "# SPFA\n\n## 参考资料\n\n- [最短路：SPFA](https://oi-wiki.org/graph/shortest-path/#队列优化spfa)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】负环](https://www.luogu.com.cn/problem/P3385)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "floyd",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "Floyd",
      "nameEn": "Floyd-Warshall",
      "keywords": "弗洛伊德 全源最短路",
      "file": "07-graph/floyd.md",
      "marked": true,
      "references": [
        {
          "title": "最短路：Floyd",
          "url": "https://oi-wiki.org/graph/shortest-path/#floyd-算法",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Shortest Routes II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1672",
          "code": "1672"
        }
      ],
      "parent": "shortest-path",
      "template": "# Floyd\n\n## 参考资料\n\n- [最短路：Floyd](https://oi-wiki.org/graph/shortest-path/#floyd-算法)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Shortest Routes II](https://cses.fi/problemset/task/1672)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "mst",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "最小生成树",
      "nameEn": "Minimum Spanning Tree (MST)",
      "keywords": "MST 最小生成树",
      "file": "07-graph/mst.md",
      "marked": false,
      "references": [
        {
          "title": "最小生成树",
          "url": "https://oi-wiki.org/graph/mst/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】最小生成树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3366",
          "code": "P3366"
        }
      ],
      "template": "# 最小生成树\n\n## 参考资料\n\n- [最小生成树](https://oi-wiki.org/graph/mst/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】最小生成树](https://www.luogu.com.cn/problem/P3366)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "kruskal",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "Kruskal",
      "nameEn": "Kruskal's Algorithm",
      "keywords": "克鲁斯卡尔 并查集",
      "file": "07-graph/kruskal.md",
      "marked": true,
      "references": [
        {
          "title": "最小生成树：Kruskal",
          "url": "https://oi-wiki.org/graph/mst/#kruskal-算法",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】最小生成树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3366",
          "code": "P3366"
        },
        {
          "title": "Road Reparation",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1675",
          "code": "1675"
        }
      ],
      "parent": "mst",
      "template": "# Kruskal\n\n## 参考资料\n\n- [最小生成树：Kruskal](https://oi-wiki.org/graph/mst/#kruskal-算法)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】最小生成树](https://www.luogu.com.cn/problem/P3366)\n- [Road Reparation](https://cses.fi/problemset/task/1675)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "prim",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "Prim",
      "nameEn": "Prim's Algorithm",
      "keywords": "普里姆 稠密图",
      "file": "07-graph/prim.md",
      "marked": true,
      "references": [
        {
          "title": "最小生成树：Prim",
          "url": "https://oi-wiki.org/graph/mst/#prim-算法",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】最小生成树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3366",
          "code": "P3366"
        },
        {
          "title": "公路修建",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1265",
          "code": "P1265"
        }
      ],
      "parent": "mst",
      "template": "# Prim\n\n## 参考资料\n\n- [最小生成树：Prim](https://oi-wiki.org/graph/mst/#prim-算法)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】最小生成树](https://www.luogu.com.cn/problem/P3366)\n- [公路修建](https://www.luogu.com.cn/problem/P1265)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "components",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "连通块",
      "nameEn": "Connected Components",
      "keywords": "连通分量 Flood Fill",
      "file": "07-graph/components.md",
      "marked": true,
      "references": [
        {
          "title": "图的连通性",
          "url": "https://oi-wiki.org/graph/connectivity/",
          "source": "OI Wiki"
        },
        {
          "title": "DFS（图论）",
          "url": "https://oi-wiki.org/graph/dfs/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Counting Rooms",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1192",
          "code": "1192"
        },
        {
          "title": "Building Roads",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1666",
          "code": "1666"
        }
      ],
      "template": "# 连通块\n\n## 参考资料\n\n- [图的连通性](https://oi-wiki.org/graph/connectivity/)\n- [DFS（图论）](https://oi-wiki.org/graph/dfs/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Counting Rooms](https://cses.fi/problemset/task/1192)\n- [Building Roads](https://cses.fi/problemset/task/1666)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "topological",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "拓扑排序",
      "nameEn": "Topological Sort",
      "keywords": "拓扑序 DAG",
      "file": "07-graph/topological.md",
      "marked": false,
      "references": [
        {
          "title": "拓扑排序",
          "url": "https://oi-wiki.org/graph/topo/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Course Schedule",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1679",
          "code": "1679"
        },
        {
          "title": "杂务",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1113",
          "code": "P1113"
        },
        {
          "title": "[NOIP] 车站分级",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1983",
          "code": "P1983"
        }
      ],
      "template": "# 拓扑排序\n\n## 参考资料\n\n- [拓扑排序](https://oi-wiki.org/graph/topo/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Course Schedule](https://cses.fi/problemset/task/1679)\n- [杂务](https://www.luogu.com.cn/problem/P1113)\n- [\\[NOIP\\] 车站分级](https://www.luogu.com.cn/problem/P1983)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "dfs-order",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "DFS序",
      "nameEn": "DFS Order (Euler Tour)",
      "keywords": "时间戳 子树区间 Euler Tour",
      "file": "07-graph/dfs-order.md",
      "marked": true,
      "references": [
        {
          "title": "DFS（图论）",
          "url": "https://oi-wiki.org/graph/dfs/",
          "source": "OI Wiki"
        },
        {
          "title": "树基础",
          "url": "https://oi-wiki.org/graph/tree-basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Subtree Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1137",
          "code": "1137"
        },
        {
          "title": "Path Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1138",
          "code": "1138"
        }
      ],
      "template": "# DFS序\n\n## 参考资料\n\n- [DFS（图论）](https://oi-wiki.org/graph/dfs/)\n- [树基础](https://oi-wiki.org/graph/tree-basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Subtree Queries](https://cses.fi/problemset/task/1137)\n- [Path Queries](https://cses.fi/problemset/task/1138)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "lca",
      "category": "graph",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "LCA",
      "nameEn": "Lowest Common Ancestor (LCA)",
      "keywords": "最近公共祖先 倍增",
      "file": "07-graph/lca.md",
      "marked": false,
      "references": [
        {
          "title": "最近公共祖先",
          "url": "https://oi-wiki.org/graph/lca/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】最近公共祖先（LCA）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3379",
          "code": "P3379"
        },
        {
          "title": "Distance Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1135",
          "code": "1135"
        }
      ],
      "template": "# LCA\n\n## 参考资料\n\n- [最近公共祖先](https://oi-wiki.org/graph/lca/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】最近公共祖先（LCA）](https://www.luogu.com.cn/problem/P3379)\n- [Distance Queries](https://cses.fi/problemset/task/1135)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bipartite",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "二分图",
      "nameEn": "Bipartite Graphs",
      "keywords": "二部图 染色",
      "file": "07-graph/bipartite.md",
      "marked": false,
      "references": [
        {
          "title": "二分图",
          "url": "https://oi-wiki.org/graph/bi-graph/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Building Teams",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1668",
          "code": "1668"
        }
      ],
      "template": "# 二分图\n\n## 参考资料\n\n- [二分图](https://oi-wiki.org/graph/bi-graph/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Building Teams](https://cses.fi/problemset/task/1668)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bipartite-match",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "最大匹配",
      "nameEn": "Maximum Bipartite Matching",
      "keywords": "二分图匹配 匈牙利算法",
      "file": "07-graph/bipartite-match.md",
      "marked": false,
      "references": [
        {
          "title": "二分图最大匹配",
          "url": "https://oi-wiki.org/graph/graph-matching/bigraph-match/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】二分图最大匹配",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3386",
          "code": "P3386"
        },
        {
          "title": "[ZJOI] 矩阵游戏",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1129",
          "code": "P1129"
        }
      ],
      "parent": "bipartite",
      "template": "# 最大匹配\n\n## 参考资料\n\n- [二分图最大匹配](https://oi-wiki.org/graph/graph-matching/bigraph-match/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】二分图最大匹配](https://www.luogu.com.cn/problem/P3386)\n- [\\[ZJOI\\] 矩阵游戏](https://www.luogu.com.cn/problem/P1129)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bipartite-weight",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "最大权匹配",
      "nameEn": "Maximum Weight Matching (KM)",
      "keywords": "二分图匹配 KM",
      "file": "07-graph/bipartite-weight.md",
      "marked": false,
      "references": [
        {
          "title": "二分图最大权匹配",
          "url": "https://oi-wiki.org/graph/graph-matching/bigraph-weight-match/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】二分图最大权完美匹配",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P6577",
          "code": "P6577"
        }
      ],
      "parent": "bipartite",
      "template": "# 最大权匹配\n\n## 参考资料\n\n- [二分图最大权匹配](https://oi-wiki.org/graph/graph-matching/bigraph-weight-match/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】二分图最大权完美匹配](https://www.luogu.com.cn/problem/P6577)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "euler-tour",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "欧拉回路",
      "nameEn": "Eulerian Path & Circuit",
      "keywords": "欧拉路径 Hierholzer",
      "file": "07-graph/euler-tour.md",
      "marked": false,
      "references": [
        {
          "title": "欧拉图",
          "url": "https://oi-wiki.org/graph/euler/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Mail Delivery",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1691",
          "code": "1691"
        },
        {
          "title": "【模板】欧拉路径",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P7771",
          "code": "P7771"
        }
      ],
      "template": "# 欧拉回路\n\n## 参考资料\n\n- [欧拉图](https://oi-wiki.org/graph/euler/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Mail Delivery](https://cses.fi/problemset/task/1691)\n- [【模板】欧拉路径](https://www.luogu.com.cn/problem/P7771)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "condensation",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "缩点",
      "nameEn": "Graph Condensation (DAG)",
      "keywords": "SCC 缩点 DAG",
      "file": "07-graph/condensation.md",
      "marked": false,
      "references": [
        {
          "title": "强连通分量",
          "url": "https://oi-wiki.org/graph/scc/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】缩点",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3387",
          "code": "P3387"
        }
      ],
      "template": "# 缩点\n\n## 参考资料\n\n- [强连通分量](https://oi-wiki.org/graph/scc/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】缩点](https://www.luogu.com.cn/problem/P3387)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "scc",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "强连通分量",
      "nameEn": "Strongly Connected Components (SCC)",
      "keywords": "SCC 强连通",
      "file": "07-graph/scc.md",
      "marked": false,
      "references": [
        {
          "title": "强连通分量",
          "url": "https://oi-wiki.org/graph/scc/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Planets and Kingdoms",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1683",
          "code": "1683"
        },
        {
          "title": "Strongly Connected Components",
          "source": "Library Checker",
          "url": "https://judge.yosupo.jp/problem/scc",
          "code": ""
        }
      ],
      "template": "# 强连通分量\n\n## 参考资料\n\n- [强连通分量](https://oi-wiki.org/graph/scc/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Planets and Kingdoms](https://cses.fi/problemset/task/1683)\n- [Strongly Connected Components](https://judge.yosupo.jp/problem/scc)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "tarjan",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "Tarjan",
      "nameEn": "Tarjan's Algorithm",
      "keywords": "塔扬 lowlink 强连通",
      "file": "07-graph/tarjan.md",
      "marked": false,
      "references": [
        {
          "title": "强连通分量：Tarjan",
          "url": "https://oi-wiki.org/graph/scc/",
          "source": "OI Wiki"
        },
        {
          "title": "割点和桥",
          "url": "https://oi-wiki.org/graph/cut/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[USACO] The Cow Prom S",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2863",
          "code": "P2863"
        },
        {
          "title": "【模板】割点（割顶）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3388",
          "code": "P3388"
        }
      ],
      "template": "# Tarjan\n\n## 参考资料\n\n- [强连通分量：Tarjan](https://oi-wiki.org/graph/scc/)\n- [割点和桥](https://oi-wiki.org/graph/cut/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[USACO\\] The Cow Prom S](https://www.luogu.com.cn/problem/P2863)\n- [【模板】割点（割顶）](https://www.luogu.com.cn/problem/P3388)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "cut-vertex",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "割点",
      "nameEn": "Articulation Points & Bridges",
      "keywords": "割顶 桥 lowlink",
      "file": "07-graph/cut-vertex.md",
      "marked": false,
      "references": [
        {
          "title": "割点和桥",
          "url": "https://oi-wiki.org/graph/cut/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】割点（割顶）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3388",
          "code": "P3388"
        },
        {
          "title": "[POI] BLO-Blockade",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3469",
          "code": "P3469"
        }
      ],
      "template": "# 割点\n\n## 参考资料\n\n- [割点和桥](https://oi-wiki.org/graph/cut/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】割点（割顶）](https://www.luogu.com.cn/problem/P3388)\n- [\\[POI\\] BLO-Blockade](https://www.luogu.com.cn/problem/P3469)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "difference-constraints",
      "category": "graph",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "差分约束",
      "nameEn": "Difference Constraints",
      "keywords": "不等式 SPFA",
      "file": "07-graph/difference-constraints.md",
      "marked": false,
      "references": [
        {
          "title": "差分约束",
          "url": "https://oi-wiki.org/graph/diff-constraints/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】差分约束算法",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5960",
          "code": "P5960"
        }
      ],
      "template": "# 差分约束\n\n## 参考资料\n\n- [差分约束](https://oi-wiki.org/graph/diff-constraints/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】差分约束算法](https://www.luogu.com.cn/problem/P5960)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "max-flow",
      "category": "graph",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "网络流",
      "nameEn": "Maximum Flow",
      "keywords": "最大流 最小割 Dinic",
      "file": "07-graph/max-flow.md",
      "marked": false,
      "references": [
        {
          "title": "最大流",
          "url": "https://oi-wiki.org/graph/flow/max-flow/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】网络最大流",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3376",
          "code": "P3376"
        },
        {
          "title": "Distinct Routes",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1711",
          "code": "1711"
        },
        {
          "title": "[USACO] Drainage Ditches",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2740",
          "code": "P2740"
        }
      ],
      "template": "# 网络流\n\n## 参考资料\n\n- [最大流](https://oi-wiki.org/graph/flow/max-flow/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】网络最大流](https://www.luogu.com.cn/problem/P3376)\n- [Distinct Routes](https://cses.fi/problemset/task/1711)\n- [\\[USACO\\] Drainage Ditches](https://www.luogu.com.cn/problem/P2740)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "mincost-flow",
      "category": "graph",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "费用流",
      "nameEn": "Min-Cost Max-Flow",
      "keywords": "最小费用最大流 MCMF",
      "file": "07-graph/mincost-flow.md",
      "marked": false,
      "references": [
        {
          "title": "费用流",
          "url": "https://oi-wiki.org/graph/flow/min-cost/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】最小费用最大流",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3381",
          "code": "P3381"
        }
      ],
      "template": "# 费用流\n\n## 参考资料\n\n- [费用流](https://oi-wiki.org/graph/flow/min-cost/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】最小费用最大流](https://www.luogu.com.cn/problem/P3381)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "general-match",
      "category": "graph",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "一般图匹配",
      "nameEn": "General Graph Matching (Blossom)",
      "keywords": "带花树 Blossom",
      "file": "07-graph/general-match.md",
      "marked": false,
      "references": [
        {
          "title": "一般图最大匹配",
          "url": "https://oi-wiki.org/graph/graph-matching/general-match/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】一般图最大匹配",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P6113",
          "code": "P6113"
        }
      ],
      "template": "# 一般图匹配\n\n## 参考资料\n\n- [一般图最大匹配](https://oi-wiki.org/graph/graph-matching/general-match/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】一般图最大匹配](https://www.luogu.com.cn/problem/P6113)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "string-hash",
      "category": "strings",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "字符串哈希",
      "nameEn": "String Hashing",
      "keywords": "滚动哈希 polynomial hash",
      "file": "08-strings/string-hash.md",
      "marked": true,
      "references": [
        {
          "title": "字符串哈希",
          "url": "https://oi-wiki.org/string/hash/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】字符串哈希",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3370",
          "code": "P3370"
        },
        {
          "title": "Palindrome Queries",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2420",
          "code": "2420"
        }
      ],
      "template": "# 字符串哈希\n\n## 参考资料\n\n- [字符串哈希](https://oi-wiki.org/string/hash/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】字符串哈希](https://www.luogu.com.cn/problem/P3370)\n- [Palindrome Queries](https://cses.fi/problemset/task/2420)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "kmp",
      "category": "strings",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "KMP",
      "nameEn": "KMP Pattern Matching",
      "keywords": "前缀函数 next 数组",
      "file": "08-strings/kmp.md",
      "marked": false,
      "references": [
        {
          "title": "前缀函数与 KMP 算法",
          "url": "https://oi-wiki.org/string/kmp/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】KMP",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3375",
          "code": "P3375"
        },
        {
          "title": "[POI] OKR-Periods of Words",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3435",
          "code": "P3435"
        }
      ],
      "template": "# KMP\n\n## 参考资料\n\n- [前缀函数与 KMP 算法](https://oi-wiki.org/string/kmp/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】KMP](https://www.luogu.com.cn/problem/P3375)\n- [\\[POI\\] OKR-Periods of Words](https://www.luogu.com.cn/problem/P3435)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "manacher",
      "category": "strings",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "Manacher",
      "nameEn": "Manacher's Algorithm",
      "keywords": "马拉车 最长回文子串",
      "file": "08-strings/manacher.md",
      "marked": false,
      "references": [
        {
          "title": "Manacher",
          "url": "https://oi-wiki.org/string/manacher/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】Manacher",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3805",
          "code": "P3805"
        }
      ],
      "template": "# Manacher\n\n## 参考资料\n\n- [Manacher](https://oi-wiki.org/string/manacher/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】Manacher](https://www.luogu.com.cn/problem/P3805)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "minimal-rotation",
      "category": "strings",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "最小表示法",
      "nameEn": "Minimal String Rotation",
      "keywords": "最小循环移位 字典序",
      "file": "08-strings/minimal-rotation.md",
      "marked": false,
      "references": [
        {
          "title": "最小表示法",
          "url": "https://oi-wiki.org/string/minimal-string/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "工艺（最小表示法）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1368",
          "code": "P1368"
        }
      ],
      "template": "# 最小表示法\n\n## 参考资料\n\n- [最小表示法](https://oi-wiki.org/string/minimal-string/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [工艺（最小表示法）](https://www.luogu.com.cn/problem/P1368)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "trie",
      "category": "strings",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "字典树",
      "nameEn": "Trie (Prefix Tree)",
      "keywords": "Trie 前缀树",
      "file": "08-strings/trie.md",
      "marked": true,
      "references": [
        {
          "title": "字典树（Trie）",
          "url": "https://oi-wiki.org/string/trie/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】字典树",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P8306",
          "code": "P8306"
        },
        {
          "title": "Word Combinations",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1731",
          "code": "1731"
        },
        {
          "title": "421. 数组中两个数的最大异或值",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/maximum-xor-of-two-numbers-in-an-array/",
          "code": "421"
        }
      ],
      "template": "# 字典树\n\n## 参考资料\n\n- [字典树（Trie）](https://oi-wiki.org/string/trie/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】字典树](https://www.luogu.com.cn/problem/P8306)\n- [Word Combinations](https://cses.fi/problemset/task/1731)\n- [421. 数组中两个数的最大异或值](https://leetcode.cn/problems/maximum-xor-of-two-numbers-in-an-array/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "aho-corasick",
      "category": "strings",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "AC自动机",
      "nameEn": "Aho-Corasick Automaton",
      "keywords": "Aho-Corasick 多模式匹配",
      "file": "08-strings/aho-corasick.md",
      "marked": false,
      "references": [
        {
          "title": "AC 自动机",
          "url": "https://oi-wiki.org/string/ac-automaton/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】AC 自动机（简单版）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3808",
          "code": "P3808"
        },
        {
          "title": "【模板】AC 自动机",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5357",
          "code": "P5357"
        }
      ],
      "template": "# AC自动机\n\n## 参考资料\n\n- [AC 自动机](https://oi-wiki.org/string/ac-automaton/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】AC 自动机（简单版）](https://www.luogu.com.cn/problem/P3808)\n- [【模板】AC 自动机](https://www.luogu.com.cn/problem/P5357)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "suffix-array",
      "category": "strings",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "后缀数组",
      "nameEn": "Suffix Array (SA)",
      "keywords": "SA LCP",
      "file": "08-strings/suffix-array.md",
      "marked": false,
      "references": [
        {
          "title": "后缀数组简介",
          "url": "https://oi-wiki.org/string/sa/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】后缀排序",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3809",
          "code": "P3809"
        }
      ],
      "template": "# 后缀数组\n\n## 参考资料\n\n- [后缀数组简介](https://oi-wiki.org/string/sa/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】后缀排序](https://www.luogu.com.cn/problem/P3809)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "suffix-automaton",
      "category": "strings",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "后缀自动机",
      "nameEn": "Suffix Automaton (SAM)",
      "keywords": "SAM",
      "file": "08-strings/suffix-automaton.md",
      "marked": false,
      "references": [
        {
          "title": "后缀自动机（SAM）",
          "url": "https://oi-wiki.org/string/sam/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】后缀自动机（SAM）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3804",
          "code": "P3804"
        }
      ],
      "template": "# 后缀自动机\n\n## 参考资料\n\n- [后缀自动机（SAM）](https://oi-wiki.org/string/sam/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】后缀自动机（SAM）](https://www.luogu.com.cn/problem/P3804)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "palindrome-tree",
      "category": "strings",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "回文自动机",
      "nameEn": "Palindromic Tree (Eertree)",
      "keywords": "PAM Eertree 回文树",
      "file": "08-strings/palindrome-tree.md",
      "marked": false,
      "references": [
        {
          "title": "回文树",
          "url": "https://oi-wiki.org/string/pam/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】回文自动机（PAM）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5496",
          "code": "P5496"
        }
      ],
      "template": "# 回文自动机\n\n## 参考资料\n\n- [回文树](https://oi-wiki.org/string/pam/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】回文自动机（PAM）](https://www.luogu.com.cn/problem/P5496)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "geometry-basics",
      "category": "geometry",
      "group": "",
      "groupEn": "",
      "name": "基础计算和基本位置关系判定",
      "nameEn": "2D Geometry Primitives",
      "keywords": "向量 点线 线段相交",
      "file": "09-geometry/geometry-basics.md",
      "marked": true,
      "references": [
        {
          "title": "二维计算几何基础",
          "url": "https://oi-wiki.org/geometry/2d/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Line Segment Intersection",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2190",
          "code": "2190"
        },
        {
          "title": "Point in Polygon",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2192",
          "code": "2192"
        }
      ],
      "template": "# 基础计算和基本位置关系判定\n\n## 参考资料\n\n- [二维计算几何基础](https://oi-wiki.org/geometry/2d/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Line Segment Intersection](https://cses.fi/problemset/task/2190)\n- [Point in Polygon](https://cses.fi/problemset/task/2192)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "sweep-line",
      "category": "geometry",
      "group": "",
      "groupEn": "",
      "name": "扫描线",
      "nameEn": "Sweep Line",
      "keywords": "矩形面积并",
      "file": "09-geometry/sweep-line.md",
      "marked": false,
      "references": [
        {
          "title": "扫描线",
          "url": "https://oi-wiki.org/geometry/scanning/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】扫描线",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5490",
          "code": "P5490"
        }
      ],
      "template": "# 扫描线\n\n## 参考资料\n\n- [扫描线](https://oi-wiki.org/geometry/scanning/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】扫描线](https://www.luogu.com.cn/problem/P5490)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "cross-product",
      "category": "geometry",
      "group": "",
      "groupEn": "",
      "name": "叉积",
      "nameEn": "Cross Product & Orientation",
      "keywords": "外积 方向判断",
      "file": "09-geometry/cross-product.md",
      "marked": false,
      "references": [
        {
          "title": "二维计算几何基础",
          "url": "https://oi-wiki.org/geometry/2d/",
          "source": "OI Wiki"
        },
        {
          "title": "内积和外积",
          "url": "https://oi-wiki.org/math/linear-algebra/product/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Point Location Test",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2189",
          "code": "2189"
        },
        {
          "title": "Polygon Area",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2191",
          "code": "2191"
        }
      ],
      "template": "# 叉积\n\n## 参考资料\n\n- [二维计算几何基础](https://oi-wiki.org/geometry/2d/)\n- [内积和外积](https://oi-wiki.org/math/linear-algebra/product/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Point Location Test](https://cses.fi/problemset/task/2189)\n- [Polygon Area](https://cses.fi/problemset/task/2191)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "convex-hull",
      "category": "geometry",
      "group": "",
      "groupEn": "",
      "name": "凸包",
      "nameEn": "Convex Hull",
      "keywords": "Andrew Graham",
      "file": "09-geometry/convex-hull.md",
      "marked": false,
      "references": [
        {
          "title": "凸包",
          "url": "https://oi-wiki.org/geometry/convex-hull/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[USACO] 圈奶牛 /【模板】二维凸包",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2742",
          "code": "P2742"
        },
        {
          "title": "[USACO] Beauty Contest G（凸包直径）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1452",
          "code": "P1452"
        }
      ],
      "template": "# 凸包\n\n## 参考资料\n\n- [凸包](https://oi-wiki.org/geometry/convex-hull/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[USACO\\] 圈奶牛 /【模板】二维凸包](https://www.luogu.com.cn/problem/P2742)\n- [\\[USACO\\] Beauty Contest G（凸包直径）](https://www.luogu.com.cn/problem/P1452)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "combinations",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "排列组合基础计算",
      "nameEn": "Combinatorics Basics",
      "keywords": "组合数 二项式系数",
      "file": "10-combi/combinations.md",
      "marked": true,
      "references": [
        {
          "title": "排列组合",
          "url": "https://oi-wiki.org/math/combinatorics/combination/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Binomial Coefficients",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1079",
          "code": "1079"
        },
        {
          "title": "[NOIP] 组合数问题",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2822",
          "code": "P2822"
        }
      ],
      "template": "# 排列组合基础计算\n\n## 参考资料\n\n- [排列组合](https://oi-wiki.org/math/combinatorics/combination/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Binomial Coefficients](https://cses.fi/problemset/task/1079)\n- [\\[NOIP\\] 组合数问题](https://www.luogu.com.cn/problem/P2822)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "inclusion-exclusion",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "容斥",
      "nameEn": "Inclusion-Exclusion Principle",
      "keywords": "包含排除 子集枚举",
      "file": "10-combi/inclusion-exclusion.md",
      "marked": true,
      "references": [
        {
          "title": "容斥原理",
          "url": "https://oi-wiki.org/math/combinatorics/inclusion-exclusion-principle/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Prime Multiples",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2185",
          "code": "2185"
        },
        {
          "title": "[HAOI] 硬币购物",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1450",
          "code": "P1450"
        }
      ],
      "template": "# 容斥\n\n## 参考资料\n\n- [容斥原理](https://oi-wiki.org/math/combinatorics/inclusion-exclusion-principle/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Prime Multiples](https://cses.fi/problemset/task/2185)\n- [\\[HAOI\\] 硬币购物](https://www.luogu.com.cn/problem/P1450)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "binomial",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "二项式定理",
      "nameEn": "Binomial Theorem",
      "keywords": "二项展开 二项式系数",
      "file": "10-combi/binomial.md",
      "marked": false,
      "references": [
        {
          "title": "排列组合",
          "url": "https://oi-wiki.org/math/combinatorics/combination/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOIP] 计算系数",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1313",
          "code": "P1313"
        }
      ],
      "template": "# 二项式定理\n\n## 参考资料\n\n- [排列组合](https://oi-wiki.org/math/combinatorics/combination/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOIP\\] 计算系数](https://www.luogu.com.cn/problem/P1313)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "lucas",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "卢卡斯定理",
      "nameEn": "Lucas' Theorem",
      "keywords": "Lucas 组合数取模",
      "file": "10-combi/lucas.md",
      "marked": false,
      "references": [
        {
          "title": "卢卡斯定理",
          "url": "https://oi-wiki.org/math/number-theory/lucas/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】卢卡斯定理",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3807",
          "code": "P3807"
        }
      ],
      "template": "# 卢卡斯定理\n\n## 参考资料\n\n- [卢卡斯定理](https://oi-wiki.org/math/number-theory/lucas/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】卢卡斯定理](https://www.luogu.com.cn/problem/P3807)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "derangement",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "错位排列",
      "nameEn": "Derangements",
      "keywords": "错排 derangement",
      "file": "10-combi/derangement.md",
      "marked": false,
      "references": [
        {
          "title": "错位排列",
          "url": "https://oi-wiki.org/math/combinatorics/derangement/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "信封问题",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1595",
          "code": "P1595"
        },
        {
          "title": "Christmas Party",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1717",
          "code": "1717"
        }
      ],
      "template": "# 错位排列\n\n## 参考资料\n\n- [错位排列](https://oi-wiki.org/math/combinatorics/derangement/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [信封问题](https://www.luogu.com.cn/problem/P1595)\n- [Christmas Party](https://cses.fi/problemset/task/1717)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "cantor",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "康托展开",
      "nameEn": "Cantor Expansion",
      "keywords": "全排列排名 Cantor",
      "file": "10-combi/cantor.md",
      "marked": false,
      "references": [
        {
          "title": "置换和排列",
          "url": "https://oi-wiki.org/math/permutation/",
          "source": "OI Wiki"
        },
        {
          "title": "Wikipedia：康托展开",
          "url": "https://zh.wikipedia.org/wiki/康托展开",
          "source": "zh.wikipedia.org"
        }
      ],
      "problems": [
        {
          "title": "【模板】康托展开",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5367",
          "code": "P5367"
        }
      ],
      "template": "# 康托展开\n\n## 参考资料\n\n- [置换和排列](https://oi-wiki.org/math/permutation/)\n- [Wikipedia：康托展开](https://zh.wikipedia.org/wiki/康托展开)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】康托展开](https://www.luogu.com.cn/problem/P5367)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "inverse-cantor",
      "category": "combi",
      "group": "",
      "groupEn": "",
      "name": "逆康托展开",
      "nameEn": "Inverse Cantor Expansion",
      "keywords": "第k个排列 阶乘进制",
      "file": "10-combi/inverse-cantor.md",
      "marked": false,
      "references": [
        {
          "title": "置换和排列",
          "url": "https://oi-wiki.org/math/permutation/",
          "source": "OI Wiki"
        },
        {
          "title": "Wikipedia：康托展开与逆展开",
          "url": "https://zh.wikipedia.org/wiki/康托展开",
          "source": "zh.wikipedia.org"
        }
      ],
      "problems": [
        {
          "title": "60. 排列序列",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/permutation-sequence/",
          "code": "60"
        }
      ],
      "template": "# 逆康托展开\n\n## 参考资料\n\n- [置换和排列](https://oi-wiki.org/math/permutation/)\n- [Wikipedia：康托展开与逆展开](https://zh.wikipedia.org/wiki/康托展开)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [60. 排列序列](https://leetcode.cn/problems/permutation-sequence/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "gcd",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "GCD",
      "nameEn": "Greatest Common Divisor (GCD)",
      "keywords": "最大公约数 欧几里得 辗转相除",
      "file": "11-math/gcd.md",
      "marked": true,
      "references": [
        {
          "title": "最大公约数",
          "url": "https://oi-wiki.org/math/number-theory/gcd/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "1979. 找出数组的最大公约数",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/find-greatest-common-divisor-of-array/",
          "code": "1979"
        },
        {
          "title": "[NOIP] 最大公约数和最小公倍数问题",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1029",
          "code": "P1029"
        }
      ],
      "template": "# GCD\n\n## 参考资料\n\n- [最大公约数](https://oi-wiki.org/math/number-theory/gcd/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [1979. 找出数组的最大公约数](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/)\n- [\\[NOIP\\] 最大公约数和最小公倍数问题](https://www.luogu.com.cn/problem/P1029)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "lcm",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "LCM",
      "nameEn": "Least Common Multiple (LCM)",
      "keywords": "最小公倍数",
      "file": "11-math/lcm.md",
      "marked": true,
      "references": [
        {
          "title": "最大公约数与最小公倍数",
          "url": "https://oi-wiki.org/math/number-theory/gcd/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[NOIP] 最大公约数和最小公倍数问题",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1029",
          "code": "P1029"
        }
      ],
      "template": "# LCM\n\n## 参考资料\n\n- [最大公约数与最小公倍数](https://oi-wiki.org/math/number-theory/gcd/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[NOIP\\] 最大公约数和最小公倍数问题](https://www.luogu.com.cn/problem/P1029)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "primes",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "质数",
      "nameEn": "Prime Numbers",
      "keywords": "素数 质数判定",
      "file": "11-math/primes.md",
      "marked": true,
      "references": [
        {
          "title": "素数",
          "url": "https://oi-wiki.org/math/number-theory/prime/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Prime Numbers",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_1_C",
          "code": "ALDS1_1_C"
        },
        {
          "title": "【模板】线性筛",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3383",
          "code": "P3383"
        }
      ],
      "template": "# 质数\n\n## 参考资料\n\n- [素数](https://oi-wiki.org/math/number-theory/prime/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Prime Numbers](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ALDS1_1_C)\n- [【模板】线性筛](https://www.luogu.com.cn/problem/P3383)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "factorization",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "质因子分解",
      "nameEn": "Prime Factorization",
      "keywords": "质因数分解 试除法 Pollard Rho",
      "file": "11-math/factorization.md",
      "marked": true,
      "references": [
        {
          "title": "素数",
          "url": "https://oi-wiki.org/math/number-theory/prime/",
          "source": "OI Wiki"
        },
        {
          "title": "分解质因数",
          "url": "https://oi-wiki.org/math/number-theory/pollard-rho/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Prime Factorize",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=NTL_1_A",
          "code": "NTL_1_A"
        },
        {
          "title": "Factorize",
          "source": "Library Checker",
          "url": "https://judge.yosupo.jp/problem/factorize",
          "code": ""
        }
      ],
      "template": "# 质因子分解\n\n## 参考资料\n\n- [素数](https://oi-wiki.org/math/number-theory/prime/)\n- [分解质因数](https://oi-wiki.org/math/number-theory/pollard-rho/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Prime Factorize](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=NTL_1_A)\n- [Factorize](https://judge.yosupo.jp/problem/factorize)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "unique-factorization",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "唯一分解定理",
      "nameEn": "Fundamental Theorem of Arithmetic",
      "keywords": "算术基本定理 约数个数",
      "file": "11-math/unique-factorization.md",
      "marked": true,
      "references": [
        {
          "title": "数论基础",
          "url": "https://oi-wiki.org/math/number-theory/basic/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Counting Divisors",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1713",
          "code": "1713"
        },
        {
          "title": "Divisor Analysis",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2182",
          "code": "2182"
        }
      ],
      "template": "# 唯一分解定理\n\n## 参考资料\n\n- [数论基础](https://oi-wiki.org/math/number-theory/basic/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Counting Divisors](https://cses.fi/problemset/task/1713)\n- [Divisor Analysis](https://cses.fi/problemset/task/2182)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fast-power",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "快速幂",
      "nameEn": "Binary Exponentiation",
      "keywords": "二进制幂 模幂",
      "file": "11-math/fast-power.md",
      "marked": true,
      "references": [
        {
          "title": "快速幂",
          "url": "https://oi-wiki.org/math/binary-exponentiation/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】快速幂",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1226",
          "code": "P1226"
        }
      ],
      "template": "# 快速幂\n\n## 参考资料\n\n- [快速幂](https://oi-wiki.org/math/binary-exponentiation/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】快速幂](https://www.luogu.com.cn/problem/P1226)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fermat",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "费马小定理",
      "nameEn": "Fermat's Little Theorem",
      "keywords": "Fermat 素模 逆元",
      "file": "11-math/fermat.md",
      "marked": true,
      "references": [
        {
          "title": "费马小定理与欧拉定理",
          "url": "https://oi-wiki.org/math/number-theory/fermat/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Exponentiation II",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1712",
          "code": "1712"
        },
        {
          "title": "【模板】模意义下的乘法逆元",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3811",
          "code": "P3811"
        }
      ],
      "template": "# 费马小定理\n\n## 参考资料\n\n- [费马小定理与欧拉定理](https://oi-wiki.org/math/number-theory/fermat/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Exponentiation II](https://cses.fi/problemset/task/1712)\n- [【模板】模意义下的乘法逆元](https://www.luogu.com.cn/problem/P3811)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "inverse",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "逆元",
      "nameEn": "Modular Multiplicative Inverse",
      "keywords": "模逆元 费马 exgcd",
      "file": "11-math/inverse.md",
      "marked": true,
      "references": [
        {
          "title": "模逆元",
          "url": "https://oi-wiki.org/math/number-theory/inverse/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】模意义下的乘法逆元",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3811",
          "code": "P3811"
        },
        {
          "title": "[NOIP] 同余方程",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1082",
          "code": "P1082"
        }
      ],
      "template": "# 逆元\n\n## 参考资料\n\n- [模逆元](https://oi-wiki.org/math/number-theory/inverse/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】模意义下的乘法逆元](https://www.luogu.com.cn/problem/P3811)\n- [\\[NOIP\\] 同余方程](https://www.luogu.com.cn/problem/P1082)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "eratosthenes",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "埃氏筛",
      "nameEn": "Sieve of Eratosthenes",
      "keywords": "埃拉托斯特尼筛 筛法",
      "file": "11-math/eratosthenes.md",
      "marked": true,
      "references": [
        {
          "title": "筛法：埃氏筛",
          "url": "https://oi-wiki.org/math/number-theory/sieve/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "204. 计数质数",
          "source": "LeetCode",
          "url": "https://leetcode.cn/problems/count-primes/",
          "code": "204"
        }
      ],
      "template": "# 埃氏筛\n\n## 参考资料\n\n- [筛法：埃氏筛](https://oi-wiki.org/math/number-theory/sieve/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [204. 计数质数](https://leetcode.cn/problems/count-primes/)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "linear-sieve",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "线性筛",
      "nameEn": "Linear (Euler) Sieve",
      "keywords": "欧拉筛 筛法",
      "file": "11-math/linear-sieve.md",
      "marked": true,
      "references": [
        {
          "title": "筛法：线性筛",
          "url": "https://oi-wiki.org/math/number-theory/sieve/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】线性筛",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3383",
          "code": "P3383"
        }
      ],
      "template": "# 线性筛\n\n## 参考资料\n\n- [筛法：线性筛](https://oi-wiki.org/math/number-theory/sieve/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】线性筛](https://www.luogu.com.cn/problem/P3383)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "counting",
      "category": "math",
      "group": "基础",
      "groupEn": "Fundamentals",
      "name": "计数问题",
      "nameEn": "Counting Principles",
      "keywords": "计数原理 方案数",
      "file": "11-math/counting.md",
      "marked": true,
      "references": [
        {
          "title": "排列组合",
          "url": "https://oi-wiki.org/math/combinatorics/combination/",
          "source": "OI Wiki"
        },
        {
          "title": "计数 DP",
          "url": "https://oi-wiki.org/dp/count/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Distributing Apples",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1716",
          "code": "1716"
        },
        {
          "title": "Binomial Coefficients",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1079",
          "code": "1079"
        }
      ],
      "template": "# 计数问题\n\n## 参考资料\n\n- [排列组合](https://oi-wiki.org/math/combinatorics/combination/)\n- [计数 DP](https://oi-wiki.org/dp/count/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Distributing Apples](https://cses.fi/problemset/task/1716)\n- [Binomial Coefficients](https://cses.fi/problemset/task/1079)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "euler-theorem",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "欧拉定理",
      "nameEn": "Euler's Theorem",
      "keywords": "Euler 拓展欧拉定理",
      "file": "11-math/euler-theorem.md",
      "marked": false,
      "references": [
        {
          "title": "费马小定理与欧拉定理",
          "url": "https://oi-wiki.org/math/number-theory/fermat/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】扩展欧拉定理",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5091",
          "code": "P5091"
        }
      ],
      "template": "# 欧拉定理\n\n## 参考资料\n\n- [费马小定理与欧拉定理](https://oi-wiki.org/math/number-theory/fermat/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "totient",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "欧拉函数",
      "nameEn": "Euler's Totient Function",
      "keywords": "Euler phi 互质计数",
      "file": "11-math/totient.md",
      "marked": false,
      "references": [
        {
          "title": "欧拉函数",
          "url": "https://oi-wiki.org/math/number-theory/euler-totient/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Euler's Phi Function",
          "source": "Aizu OJ",
          "url": "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=NTL_1_D",
          "code": "NTL_1_D"
        },
        {
          "title": "[SDOI] 仪仗队",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2158",
          "code": "P2158"
        }
      ],
      "template": "# 欧拉函数\n\n## 参考资料\n\n- [欧拉函数](https://oi-wiki.org/math/number-theory/euler-totient/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Euler's Phi Function](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=NTL_1_D)\n- [\\[SDOI\\] 仪仗队](https://www.luogu.com.cn/problem/P2158)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "exponent-reduction",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "欧拉降幂",
      "nameEn": "Euler Exponent Reduction",
      "keywords": "扩展欧拉定理 幂塔",
      "file": "11-math/exponent-reduction.md",
      "marked": false,
      "references": [
        {
          "title": "费马小定理与欧拉定理",
          "url": "https://oi-wiki.org/math/number-theory/fermat/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】扩展欧拉定理",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P5091",
          "code": "P5091"
        },
        {
          "title": "上帝与集合的正确用法",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4139",
          "code": "P4139"
        }
      ],
      "template": "# 欧拉降幂\n\n## 参考资料\n\n- [费马小定理与欧拉定理](https://oi-wiki.org/math/number-theory/fermat/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091)\n- [上帝与集合的正确用法](https://www.luogu.com.cn/problem/P4139)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "gaussian",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "高斯消元",
      "nameEn": "Gaussian Elimination",
      "keywords": "线性方程组 Gaussian",
      "file": "11-math/gaussian.md",
      "marked": false,
      "references": [
        {
          "title": "高斯消元",
          "url": "https://oi-wiki.org/math/numerical/gauss/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】高斯消元法",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3389",
          "code": "P3389"
        }
      ],
      "template": "# 高斯消元\n\n## 参考资料\n\n- [高斯消元](https://oi-wiki.org/math/numerical/gauss/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】高斯消元法](https://www.luogu.com.cn/problem/P3389)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "matrix-power",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "矩阵快速幂",
      "nameEn": "Matrix Exponentiation",
      "keywords": "线性递推 矩阵乘法",
      "file": "11-math/matrix-power.md",
      "marked": false,
      "references": [
        {
          "title": "快速幂",
          "url": "https://oi-wiki.org/math/binary-exponentiation/",
          "source": "OI Wiki"
        },
        {
          "title": "矩阵",
          "url": "https://oi-wiki.org/math/linear-algebra/matrix/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】矩阵快速幂",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3390",
          "code": "P3390"
        },
        {
          "title": "斐波那契数列",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1962",
          "code": "P1962"
        },
        {
          "title": "Graph Paths I",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1723",
          "code": "1723"
        }
      ],
      "template": "# 矩阵快速幂\n\n## 参考资料\n\n- [快速幂](https://oi-wiki.org/math/binary-exponentiation/)\n- [矩阵](https://oi-wiki.org/math/linear-algebra/matrix/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】矩阵快速幂](https://www.luogu.com.cn/problem/P3390)\n- [斐波那契数列](https://www.luogu.com.cn/problem/P1962)\n- [Graph Paths I](https://cses.fi/problemset/task/1723)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "crt",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "中国剩余定理",
      "nameEn": "Chinese Remainder Theorem (CRT)",
      "keywords": "CRT 孙子定理",
      "file": "11-math/crt.md",
      "marked": false,
      "references": [
        {
          "title": "中国剩余定理",
          "url": "https://oi-wiki.org/math/number-theory/crt/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】中国剩余定理（CRT）/ 曹冲养猪",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1495",
          "code": "P1495"
        },
        {
          "title": "【模板】扩展中国剩余定理（EXCRT）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4777",
          "code": "P4777"
        }
      ],
      "template": "# 中国剩余定理\n\n## 参考资料\n\n- [中国剩余定理](https://oi-wiki.org/math/number-theory/crt/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】中国剩余定理（CRT）/ 曹冲养猪](https://www.luogu.com.cn/problem/P1495)\n- [【模板】扩展中国剩余定理（EXCRT）](https://www.luogu.com.cn/problem/P4777)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "floor-blocks",
      "category": "math",
      "group": "提高",
      "groupEn": "Intermediate",
      "name": "整除分块",
      "nameEn": "Floor Sum / Harmonic Blocks",
      "keywords": "数论分块 向下取整",
      "file": "11-math/floor-blocks.md",
      "marked": false,
      "references": [
        {
          "title": "数论分块",
          "url": "https://oi-wiki.org/math/number-theory/sqrt-decomposition/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "[CQOI] 余数求和",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2261",
          "code": "P2261"
        }
      ],
      "template": "# 整除分块\n\n## 参考资料\n\n- [数论分块](https://oi-wiki.org/math/number-theory/sqrt-decomposition/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [\\[CQOI\\] 余数求和](https://www.luogu.com.cn/problem/P2261)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "generating-function",
      "category": "math",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "生成函数",
      "nameEn": "Generating Functions",
      "keywords": "母函数 OGF EGF",
      "file": "11-math/generating-function.md",
      "marked": false,
      "references": [
        {
          "title": "普通生成函数",
          "url": "https://oi-wiki.org/math/poly/ogf/",
          "source": "OI Wiki"
        },
        {
          "title": "指数生成函数",
          "url": "https://oi-wiki.org/math/poly/egf/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "付公主的背包",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4389",
          "code": "P4389"
        }
      ],
      "template": "# 生成函数\n\n## 参考资料\n\n- [普通生成函数](https://oi-wiki.org/math/poly/ogf/)\n- [指数生成函数](https://oi-wiki.org/math/poly/egf/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [付公主的背包](https://www.luogu.com.cn/problem/P4389)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "mobius",
      "category": "math",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "莫比乌斯反演",
      "nameEn": "Möbius Inversion",
      "keywords": "Möbius 莫比乌斯函数",
      "file": "11-math/mobius.md",
      "marked": false,
      "references": [
        {
          "title": "莫比乌斯反演",
          "url": "https://oi-wiki.org/math/number-theory/mobius/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "YY 的 GCD",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2257",
          "code": "P2257"
        },
        {
          "title": "[POI] ZAP-Queries",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3455",
          "code": "P3455"
        }
      ],
      "template": "# 莫比乌斯反演\n\n## 参考资料\n\n- [莫比乌斯反演](https://oi-wiki.org/math/number-theory/mobius/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [YY 的 GCD](https://www.luogu.com.cn/problem/P2257)\n- [\\[POI\\] ZAP-Queries](https://www.luogu.com.cn/problem/P3455)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fft",
      "category": "math",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "FFT",
      "nameEn": "Fast Fourier Transform (FFT)",
      "keywords": "快速傅里叶变换 多项式乘法",
      "file": "11-math/fft.md",
      "marked": false,
      "references": [
        {
          "title": "快速傅里叶变换",
          "url": "https://oi-wiki.org/math/poly/fft/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】多项式乘法（FFT）",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3803",
          "code": "P3803"
        }
      ],
      "template": "# FFT\n\n## 参考资料\n\n- [快速傅里叶变换](https://oi-wiki.org/math/poly/fft/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】多项式乘法（FFT）](https://www.luogu.com.cn/problem/P3803)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "ntt",
      "category": "math",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "NTT",
      "nameEn": "Number Theoretic Transform (NTT)",
      "keywords": "快速数论变换 多项式乘法",
      "file": "11-math/ntt.md",
      "marked": false,
      "references": [
        {
          "title": "快速数论变换",
          "url": "https://oi-wiki.org/math/poly/ntt/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Convolution（998244353）",
          "source": "Library Checker",
          "url": "https://judge.yosupo.jp/problem/convolution_mod",
          "code": ""
        },
        {
          "title": "【模板】多项式乘法",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P3803",
          "code": "P3803"
        }
      ],
      "template": "# NTT\n\n## 参考资料\n\n- [快速数论变换](https://oi-wiki.org/math/poly/ntt/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Convolution（998244353）](https://judge.yosupo.jp/problem/convolution_mod)\n- [【模板】多项式乘法](https://www.luogu.com.cn/problem/P3803)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fwt",
      "category": "math",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "FWT",
      "nameEn": "Fast Walsh-Hadamard Transform (FWT)",
      "keywords": "快速沃尔什变换 按位卷积",
      "file": "11-math/fwt.md",
      "marked": false,
      "references": [
        {
          "title": "快速沃尔什变换",
          "url": "https://oi-wiki.org/math/poly/fwt/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】快速沃尔什变换",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4717",
          "code": "P4717"
        }
      ],
      "template": "# FWT\n\n## 参考资料\n\n- [快速沃尔什变换](https://oi-wiki.org/math/poly/fwt/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】快速沃尔什变换](https://www.luogu.com.cn/problem/P4717)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "polya",
      "category": "math",
      "group": "进阶",
      "groupEn": "Advanced",
      "name": "Burnside 和 Pólya",
      "nameEn": "Burnside & Pólya Enumeration",
      "keywords": "burnside和polya 波利亚 置换群",
      "file": "11-math/polya.md",
      "marked": false,
      "references": [
        {
          "title": "Pólya 计数",
          "url": "https://oi-wiki.org/math/combinatorics/polya/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】Pólya 定理",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P4980",
          "code": "P4980"
        },
        {
          "title": "Counting Necklaces",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2209",
          "code": "2209"
        }
      ],
      "template": "# Burnside 和 Pólya\n\n## 参考资料\n\n- [Pólya 计数](https://oi-wiki.org/math/combinatorics/polya/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】Pólya 定理](https://www.luogu.com.cn/problem/P4980)\n- [Counting Necklaces](https://cses.fi/problemset/task/2209)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "game",
      "category": "games",
      "group": "",
      "groupEn": "",
      "name": "博弈",
      "nameEn": "Combinatorial Games",
      "keywords": "公平组合游戏 胜负态",
      "file": "12-games/game.md",
      "marked": true,
      "references": [
        {
          "title": "博弈论简介",
          "url": "https://oi-wiki.org/math/game-theory/intro/",
          "source": "OI Wiki"
        },
        {
          "title": "公平组合游戏",
          "url": "https://oi-wiki.org/math/game-theory/impartial-game/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "K - Stones",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_k",
          "code": "dp_k"
        },
        {
          "title": "L - Deque",
          "source": "AtCoder",
          "url": "https://atcoder.jp/contests/dp/tasks/dp_l",
          "code": "dp_l"
        }
      ],
      "template": "# 博弈\n\n## 参考资料\n\n- [博弈论简介](https://oi-wiki.org/math/game-theory/intro/)\n- [公平组合游戏](https://oi-wiki.org/math/game-theory/impartial-game/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [K - Stones](https://atcoder.jp/contests/dp/tasks/dp_k)\n- [L - Deque](https://atcoder.jp/contests/dp/tasks/dp_l)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "nim",
      "category": "games",
      "group": "",
      "groupEn": "",
      "name": "尼姆博弈",
      "nameEn": "Nim Game",
      "keywords": "Nim 异或 拈",
      "file": "12-games/nim.md",
      "marked": false,
      "references": [
        {
          "title": "公平组合游戏：Nim",
          "url": "https://oi-wiki.org/math/game-theory/impartial-game/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "【模板】Nim 游戏",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2197",
          "code": "P2197"
        },
        {
          "title": "取火柴游戏",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P1247",
          "code": "P1247"
        }
      ],
      "template": "# 尼姆博弈\n\n## 参考资料\n\n- [公平组合游戏：Nim](https://oi-wiki.org/math/game-theory/impartial-game/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [【模板】Nim 游戏](https://www.luogu.com.cn/problem/P2197)\n- [取火柴游戏](https://www.luogu.com.cn/problem/P1247)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "bash-game",
      "category": "games",
      "group": "",
      "groupEn": "",
      "name": "巴什博弈",
      "nameEn": "Bash Game",
      "keywords": "Bash 取石子",
      "file": "12-games/bash-game.md",
      "marked": false,
      "references": [
        {
          "title": "公平组合游戏",
          "url": "https://oi-wiki.org/math/game-theory/impartial-game/",
          "source": "OI Wiki"
        },
        {
          "title": "洛谷专栏：巴什博弈",
          "url": "https://www.luogu.com.cn/article/078jjew8",
          "source": "www.luogu.com.cn"
        }
      ],
      "problems": [
        {
          "title": "Public Sale",
          "source": "HDU · VJudge",
          "url": "https://vjudge.net/problem/HDU-2149",
          "code": "2149"
        },
        {
          "title": "Stick Game（取数集合的推广）",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/1729",
          "code": "1729"
        }
      ],
      "template": "# 巴什博弈\n\n## 参考资料\n\n- [公平组合游戏](https://oi-wiki.org/math/game-theory/impartial-game/)\n- [洛谷专栏：巴什博弈](https://www.luogu.com.cn/article/078jjew8)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Public Sale](https://vjudge.net/problem/HDU-2149)\n- [Stick Game（取数集合的推广）](https://cses.fi/problemset/task/1729)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "wythoff",
      "category": "games",
      "group": "",
      "groupEn": "",
      "name": "威佐夫博弈",
      "nameEn": "Wythoff's Game",
      "keywords": "Wythoff 黄金分割",
      "file": "12-games/wythoff.md",
      "marked": false,
      "references": [
        {
          "title": "公平组合游戏",
          "url": "https://oi-wiki.org/math/game-theory/impartial-game/",
          "source": "OI Wiki"
        },
        {
          "title": "洛谷专栏：威佐夫博弈",
          "url": "https://www.luogu.com.cn/article/078jjew8",
          "source": "www.luogu.com.cn"
        }
      ],
      "problems": [
        {
          "title": "取石子游戏",
          "source": "Luogu",
          "url": "https://www.luogu.com.cn/problem/P2252",
          "code": "P2252"
        }
      ],
      "template": "# 威佐夫博弈\n\n## 参考资料\n\n- [公平组合游戏](https://oi-wiki.org/math/game-theory/impartial-game/)\n- [洛谷专栏：威佐夫博弈](https://www.luogu.com.cn/article/078jjew8)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [取石子游戏](https://www.luogu.com.cn/problem/P2252)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "fibonacci-nim",
      "category": "games",
      "group": "",
      "groupEn": "",
      "name": "斐波那契博弈",
      "nameEn": "Fibonacci Nim",
      "keywords": "裴波那契博弈 Fibonacci Nim Zeckendorf",
      "file": "12-games/fibonacci-nim.md",
      "marked": false,
      "references": [
        {
          "title": "Larsson 与 Rubinstein-Salzedo：Fibonacci Nim",
          "url": "https://arxiv.org/abs/1410.0332",
          "source": "arxiv.org"
        }
      ],
      "problems": [
        {
          "title": "取石子游戏",
          "source": "HDU · VJudge",
          "url": "https://vjudge.net/problem/HDU-2516",
          "code": "2516"
        }
      ],
      "template": "# 斐波那契博弈\n\n## 参考资料\n\n- [Larsson 与 Rubinstein-Salzedo：Fibonacci Nim](https://arxiv.org/abs/1410.0332)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [取石子游戏](https://vjudge.net/problem/HDU-2516)\n\n## 易错点与复盘\n\n"
    },
    {
      "id": "sg",
      "category": "games",
      "group": "",
      "groupEn": "",
      "name": "SG定理",
      "nameEn": "Sprague-Grundy (SG) Theorem",
      "keywords": "Sprague-Grundy SG函数 mex",
      "file": "12-games/sg.md",
      "marked": false,
      "references": [
        {
          "title": "公平组合游戏：SG 定理",
          "url": "https://oi-wiki.org/math/game-theory/impartial-game/",
          "source": "OI Wiki"
        }
      ],
      "problems": [
        {
          "title": "Grundy's Game",
          "source": "CSES",
          "url": "https://cses.fi/problemset/task/2207",
          "code": "2207"
        },
        {
          "title": "Fibonacci again and again",
          "source": "HDU · VJudge",
          "url": "https://vjudge.net/problem/HDU-1848",
          "code": "1848"
        }
      ],
      "template": "# SG定理\n\n## 参考资料\n\n- [公平组合游戏：SG 定理](https://oi-wiki.org/math/game-theory/impartial-game/)\n\n## 我的笔记\n\n## 我的代码\n\n## 经典练习\n\n- [Grundy's Game](https://cses.fi/problemset/task/2207)\n- [Fibonacci again and again](https://vjudge.net/problem/HDU-1848)\n\n## 易错点与复盘\n\n"
    }
  ],
  "noteSections": [
    "参考资料",
    "我的笔记",
    "我的代码",
    "经典练习",
    "易错点与复盘"
  ],
  "tree": {
    "units": [
      237,
      618,
      25
    ],
    "dates": [
      249,
      610,
      12
    ],
    "syntax": [
      261,
      609,
      -6
    ],
    "enumerate": [
      154,
      573,
      74
    ],
    "simulate": [
      149,
      587,
      66
    ],
    "prefix": [
      158,
      602,
      28
    ],
    "difference": [
      174,
      592,
      22
    ],
    "binary-search": [
      194,
      583,
      42
    ],
    "radix-convert": [
      184,
      562,
      -88
    ],
    "greedy": [
      179,
      548,
      -46
    ],
    "bitwise": [
      194,
      536,
      76
    ],
    "two-pointer": [
      209,
      524,
      -9
    ],
    "bubble-sort": [
      86,
      547,
      40
    ],
    "selection-sort": [
      96,
      553,
      35
    ],
    "merge-sort": [
      106,
      540,
      42
    ],
    "quick-sort": [
      110,
      518,
      67
    ],
    "bucket-sort": [
      126,
      536,
      27
    ],
    "dfs": [
      32,
      474,
      32
    ],
    "bfs": [
      37,
      459,
      74
    ],
    "pruning": [
      52,
      468,
      27
    ],
    "knapsack": [
      43,
      437,
      -69
    ],
    "knapsack-01": [
      58,
      432,
      -67
    ],
    "knapsack-complete": [
      73,
      429,
      -51
    ],
    "knapsack-multiple": [
      82,
      462,
      32
    ],
    "knapsack-mixed": [
      61,
      395,
      86
    ],
    "knapsack-group": [
      76,
      384,
      -56
    ],
    "recurrence": [
      86,
      376,
      -32
    ],
    "memo": [
      90,
      413,
      74
    ],
    "lcs": [
      102,
      401,
      32
    ],
    "lis": [
      122,
      376,
      -55
    ],
    "tree-dp": [
      134,
      370,
      -24
    ],
    "reroot": [
      144,
      372,
      27
    ],
    "tree-knapsack": [
      128,
      395,
      -34
    ],
    "interval-dp": [
      144,
      400,
      13
    ],
    "state-dp": [
      158,
      405,
      25
    ],
    "digit-dp": [
      172,
      390,
      37
    ],
    "linked-list": [
      76,
      305,
      80
    ],
    "stack": [
      89,
      319,
      28
    ],
    "queue": [
      94,
      272,
      -55
    ],
    "tree": [
      89,
      294,
      -66
    ],
    "heap": [
      108,
      223,
      -67
    ],
    "hash-table": [
      121,
      223,
      -37
    ],
    "mo": [
      129,
      236,
      -58
    ],
    "blocks": [
      134,
      252,
      -62
    ],
    "monotonic-stack": [
      143,
      223,
      -16
    ],
    "monotonic-queue": [
      146,
      211,
      -3
    ],
    "segment-tree": [
      156,
      225,
      20
    ],
    "fenwick": [
      166,
      249,
      5
    ],
    "sparse-table": [
      186,
      235,
      10
    ],
    "dsu": [
      201,
      235,
      43
    ],
    "weighted-dsu": [
      195,
      255,
      46
    ],
    "relational-dsu": [
      175,
      263,
      15
    ],
    "persistent-dsu": [
      184,
      189,
      75
    ],
    "hld": [
      195,
      170,
      -40
    ],
    "fenwick-2d": [
      200,
      185,
      -46
    ],
    "segment-tree-2d": [
      218,
      151,
      -8
    ],
    "segment-divide": [
      218,
      175,
      15
    ],
    "dsu-on-tree": [
      233,
      185,
      -25
    ],
    "lct": [
      250,
      156,
      -22
    ],
    "balanced-tree": [
      257,
      147,
      7
    ],
    "virtual-tree": [
      269,
      158,
      41
    ],
    "tree-of-trees": [
      266,
      174,
      63
    ],
    "shortest-path": [
      373,
      120,
      85
    ],
    "dijkstra": [
      380,
      106,
      -47
    ],
    "spfa": [
      386,
      133,
      80
    ],
    "floyd": [
      397,
      117,
      -51
    ],
    "mst": [
      398,
      102,
      -23
    ],
    "kruskal": [
      408,
      126,
      -40
    ],
    "prim": [
      422,
      113,
      -12
    ],
    "components": [
      422,
      92,
      -4
    ],
    "topological": [
      433,
      113,
      13
    ],
    "dfs-order": [
      444,
      117,
      40
    ],
    "lca": [
      436,
      130,
      21
    ],
    "bipartite": [
      443,
      163,
      15
    ],
    "bipartite-match": [
      474,
      136,
      -31
    ],
    "bipartite-weight": [
      465,
      118,
      -34
    ],
    "euler-tour": [
      465,
      101,
      -31
    ],
    "condensation": [
      479,
      117,
      2
    ],
    "scc": [
      484,
      99,
      23
    ],
    "tarjan": [
      493,
      94,
      24
    ],
    "cut-vertex": [
      490,
      73,
      -27
    ],
    "difference-constraints": [
      501,
      67,
      3
    ],
    "max-flow": [
      511,
      82,
      25
    ],
    "mincost-flow": [
      508,
      105,
      32
    ],
    "general-match": [
      528,
      126,
      69
    ],
    "string-hash": [
      319,
      274,
      -45
    ],
    "kmp": [
      327,
      281,
      -18
    ],
    "manacher": [
      334,
      289,
      -35
    ],
    "minimal-rotation": [
      337,
      308,
      -62
    ],
    "trie": [
      349,
      280,
      8
    ],
    "aho-corasick": [
      362,
      294,
      39
    ],
    "suffix-array": [
      365,
      272,
      30
    ],
    "suffix-automaton": [
      380,
      301,
      21
    ],
    "palindrome-tree": [
      395,
      297,
      47
    ],
    "geometry-basics": [
      498,
      597,
      2
    ],
    "sweep-line": [
      515,
      601,
      -21
    ],
    "cross-product": [
      528,
      592,
      -67
    ],
    "convex-hull": [
      542,
      606,
      -48
    ],
    "combinations": [
      472,
      295,
      -46
    ],
    "inclusion-exclusion": [
      467,
      313,
      -52
    ],
    "binomial": [
      475,
      336,
      -63
    ],
    "lucas": [
      486,
      305,
      22
    ],
    "derangement": [
      486,
      324,
      -15
    ],
    "cantor": [
      500,
      334,
      -15
    ],
    "inverse-cantor": [
      510,
      321,
      18
    ],
    "gcd": [
      529,
      282,
      -46
    ],
    "lcm": [
      530,
      296,
      -72
    ],
    "primes": [
      543,
      284,
      -48
    ],
    "factorization": [
      548,
      310,
      -34
    ],
    "unique-factorization": [
      555,
      266,
      2
    ],
    "fast-power": [
      563,
      284,
      17
    ],
    "fermat": [
      580,
      272,
      -30
    ],
    "inverse": [
      590,
      266,
      4
    ],
    "eratosthenes": [
      598,
      285,
      26
    ],
    "linear-sieve": [
      608,
      273,
      23
    ],
    "counting": [
      613,
      253,
      16
    ],
    "euler-theorem": [
      604,
      300,
      26
    ],
    "totient": [
      619,
      301,
      50
    ],
    "exponent-reduction": [
      601,
      323,
      82
    ],
    "gaussian": [
      624,
      330,
      22
    ],
    "matrix-power": [
      650,
      288,
      -14
    ],
    "crt": [
      645,
      302,
      -37
    ],
    "floor-blocks": [
      652,
      322,
      -41
    ],
    "generating-function": [
      669,
      291,
      7
    ],
    "mobius": [
      678,
      282,
      25
    ],
    "fft": [
      688,
      298,
      61
    ],
    "ntt": [
      703,
      320,
      44
    ],
    "fwt": [
      717,
      325,
      74
    ],
    "polya": [
      709,
      351,
      -46
    ],
    "game": [
      657,
      526,
      14
    ],
    "nim": [
      668,
      536,
      41
    ],
    "bash-game": [
      686,
      538,
      53
    ],
    "wythoff": [
      700,
      564,
      78
    ],
    "fibonacci-nim": [
      688,
      577,
      -69
    ],
    "sg": [
      680,
      586,
      -42
    ]
  }
};
