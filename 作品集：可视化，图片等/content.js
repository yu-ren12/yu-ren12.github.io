// ============================================================
// 这个文件就是你的“个人资料库”，改这里的文字，网页会自动更新。
// 修改时只改冒号后面的内容，引号、逗号请保留。
// ============================================================
const portfolio = {
  // ---------- 基本信息（改成你自己的） ----------
  name: "你的名字",
  shortName: "YOU",
  initials: "YOU",
  title: "求职意向：数据分析 / 数据采集实习生",
  summary: "Python 初学者，正在系统学习数据分析与网页采集。目前已完成显卡价格趋势、CSV 数据大屏、小红书笔记采集、多平台价格监控等多个练手项目，能够独立完成“采集 → 清洗 → 分析 → 可视化”的完整流程。希望找一份数据分析或数据采集方向的实习，把学到的东西用在真实业务里。",
  status: "寻找实习机会",
  school: "XX 大学 · 数据科学与大数据技术（2023 级）",
  location: "中国 · 你的城市",
  email: "your_email@example.com",
  phone: "138-0000-0000",
  wechat: "your_wechat",

  // ---------- 链接（没有就把引号里留空 ""） ----------
  github: "https://github.com/your-name",
  csdn: "https://blog.csdn.net/your-name",
  gitee: "",
  resumeUrl: "",

  // ---------- 首屏数字 ----------
  studyHours: "300+",
  skillCount: "08",

  // ---------- 关于我 ----------
  about: "我是刚接触 Python 不到一年的初学者，优势是肯动手：遇到想弄清楚的数据，就自己去写脚本抓下来、清洗干净、做成图。项目都不大，但每一个都是我从零跑到通，踩过的坑（反爬、编码、字段缺失、图表配置）我都记在笔记里。下一步想补齐 SQL 与统计基础，做出更完整的分析报告。",
  skills: ["Python 基础", "Requests", "Beautiful Soup", "XPath", "DrissionPage", "pandas", "pyecharts", "Excel / CSV", "MySQL 基础", "Git 基础"],

  // ---------- 技能清单（level 是进度条百分比 0–100，按自己情况改） ----------
  skillGroups: [
    { name: "Python 基础语法", level: 70 },
    { name: "网页采集（requests / XPath）", level: 65 },
    { name: "浏览器自动化（DrissionPage）", level: 55 },
    { name: "数据清洗（pandas）", level: 60 },
    { name: "数据可视化（pyecharts / ECharts）", level: 65 },
    { name: "SQL / Excel", level: 45 },
  ],

  // ---------- 教育背景 ----------
  education: [
    {
      when: "2023.09 — 至今",
      title: "XX 大学 · 数据科学与大数据技术（本科）",
      desc: "主修课程：Python 程序设计、数据库原理、概率论与数理统计、数据结构。专业课平均分 85+，正在准备数据分析相关证书。",
    },
    {
      when: "2024.03 — 2024.08",
      title: "Python 数据分析 · 系统课程（线上）",
      desc: "系统学习 Python 基础、爬虫、pandas 数据处理与 pyecharts 可视化，完成 6 个课后实战项目。",
    },
  ],

  // ---------- 证书与荣誉 ----------
  honors: [
    "计算机二级（Python）· 已通过",
    "校级“数据采集与分析”实训 · 优秀学员",
    "CSDN 技术博客 · 累计发布 10+ 篇学习笔记",
  ],

  // ---------- 项目经历（简历主体，3 条就够） ----------
  experiences: [
    {
      title: "多平台商品价格监控与自动提醒",
      meta: "个人项目 · 2024.06 — 2024.07",
      stack: "Python · DrissionPage · XPath · 定时任务",
      points: [
        "用 DrissionPage 驱动浏览器绕过登录与动态渲染，抓取 3 个电商平台的商品价格与库存，单次采集 200+ 条。",
        "把历史价格写入 CSV，按“低于目标价”规则筛选并推送提醒，替代每天手动比价。",
        "处理了反爬与页面结构变动问题，脚本连续运行 2 周无中断。",
      ],
    },
    {
      title: "小红书笔记采集与页面还原",
      meta: "课程实战 · 2024.05",
      stack: "Python · requests · XPath",
      points: [
        "分析请求参数与分页规律，采集笔记标题、作者、点赞数与图片链接，共 300+ 条。",
        "用 pandas 去重、补全缺失字段，导出结构化 CSV。",
        "将采集结果还原成高保真小红书风格页面，验证数据字段与前端展示的对应关系。",
      ],
    },
    {
      title: "闲鱼显卡价格趋势分析看板",
      meta: "个人项目 · 2024.04",
      stack: "Python · pandas · ECharts",
      points: [
        "采集多月份显卡商品数据，清洗品牌、型号、价格等字段，统一商品命名口径。",
        "用 ECharts 制作趋势看板，呈现各品牌价格走势、在售数量与热度对比。",
        "从数据中发现矿卡退潮后中端卡价格回落更快的现象，并写入分析结论。",
      ],
    },
  ],

  // ---------- 作品集卡片（link 指向具体页面或截图） ----------
  projects: [
    {
      category: "analysis", number: "01", title: "闲鱼显卡价格趋势",
      description: "多月份闲鱼显卡商品数据可视化看板，呈现各品牌价格走势、在售数量与市场热度对比。",
      tags: ["pandas", "ECharts", "价格分析"],
      link: "Portfolio/价格趋势.html", accent: "blue",
      bgImage: "Portfolio/bgimgs/显卡价格趋势.png",
    },
    {
      category: "analysis", number: "02", title: "CSV 数据可视化大屏",
      description: "读取 CSV 自动生成数据大屏，支持数据筛选与图表切换，覆盖考研、招聘、电商等多套样例数据。",
      tags: ["pandas", "pyecharts", "Dashboard"],
      link: "Portfolio/csv自动化大屏/CSV自动大屏.html", accent: "cyan",
      bgImage: "Portfolio/bgimgs/数据大屏.png",
    },
    {
      category: "analysis", number: "03", title: "程序员私活数据大屏",
      description: "接单平台数据可视化大屏，展示项目类型分布、报价趋势与技术栈热度排行。",
      tags: ["ECharts", "Data Viz", "Dashboard"],
      link: "Portfolio/index.html", accent: "coral",
      bgImage: "Portfolio/bgimgs/程序员私活数据大屏.png",
    },
    {
      category: "crawler", number: "04", title: "小红书笔记采集",
      description: "采集小红书笔记内容，清洗后还原成高保真笔记页面，支持瀑布流布局与图片卡片预览。",
      tags: ["requests", "XPath", "pandas"],
      link: "Portfolio/模拟小红书笔记.html", accent: "pink",
      bgImage: "Portfolio/bgimgs/小红书笔记.png",
    },
    {
      category: "crawler", number: "05", title: "贝壳二手房数据采集",
      description: "按城区与价格区间抓取二手房挂牌信息，字段清洗后导出 Excel，用于价格对比分析。",
      tags: ["requests", "XPath", "反爬策略"],
      link: "Portfolio/bgimgs/贝壳二手房.png", accent: "mint",
      bgImage: "Portfolio/bgimgs/贝壳二手房.png",
    },
    {
      category: "automation", number: "06", title: "多平台价格监控提醒",
      description: "Python 脚本定时监控各商城商品价格，达到目标价自动微信提醒，替代每天手动比价。",
      tags: ["DrissionPage", "定时任务", "自动化"],
      link: "Portfolio/多平台价格监控.png", accent: "yellow",
      bgImage: "Portfolio/多平台价格监控.png",
    },
  ],
};
