/* 简体中文 — 简历内容 */
window.CV_I18N = window.CV_I18N || {};
window.CV_I18N.zh = {
  meta: { label: "中文", short: "中", htmlLang: "zh-CN" },

  ui: {
    x: { export: "导出简历", pdf: "导出 PDF (A4)", excel: "导出 Excel", period: "时间", role: "职位", company: "公司", details: "工作内容", project: "项目", client: "客户", desc: "简介", group: "类别", skill: "技能", school: "学校 / 颁发机构", info: "信息", overview: "概览", summary: "职业目标", fullname: "姓名", position: "职位", location: "地区", working: "正在生成文件…", fail: "无法生成文件。请在本机打开网站（非预览）后重试。", focus: "当前方向", stack: "常用技术" },
    nav: { about: "简介", experience: "工作经历", projects: "项目", skills: "技能", education: "教育", contact: "联系" },
    hello: "你好，我是",
    contactMe: "联系我",
    seeProjects: "查看项目",
    present: "至今",
    contribution: "主要贡献",
    tech: "技术栈",
    certs: "证书",
    phone: "电话", email: "邮箱", address: "地址", dob: "出生日期", facebook: "Facebook",
    contactTitle: "一起打造下一个产品",
    contactText: "欢迎洽谈网站、移动应用、企业系统或 AI 自动化相关项目。",
    copy: "复制", copied: "已复制",
    footer: "多语言个人简历网站。",
    settings: {
      title: "外观设置", language: "语言", mode: "颜色模式",
      auto: "自动", light: "浅色", dark: "深色",
      accent: "主题色", custom: "自定义", highlight: "点缀色", font: "字体",
      effects: "动效", reveal: "滚动渐入", typing: "终端打字效果",
      glow: "鼠标光晕", tilt: "卡片 3D 倾斜", background: "动态背景", progress: "滚动进度条", marquee: "技术滚动条",
      sections: "显示的板块", privacy: "联系信息",
      reset: "恢复默认", export: "复制配置",
      exportHint: "将此内容粘贴到 config.js，即可把当前选择设为默认。",
      saved: "已保存在此浏览器", close: "关闭"
    }
  },

  profile: {
    name: "Nguyễn Hoàng Phương",
    title: "高级全栈 PHP 及移动应用开发工程师",
    location: "越南胡志明市",
    address: "越南胡志明市新泰协坊 HT45 路 66/17/11 号",
    summary: "高级全栈开发工程师，拥有 6 年以上 Web 应用（PHP、Laravel、WordPress Core、Node.js、Python）、移动应用（React Native/Expo）及企业软件（物流系统、欧莱雅 WMS 仓储管理、教育科技）开发经验。热衷于数据库性能优化、RESTful API 架构设计、大型系统运维，并善用 AI 实现自动化、加速软件开发流程。"
  },

  stats: [
    { value: "6+", label: "年开发经验" },
    { value: "4", label: "个代表性企业项目" },
    { value: "100K+", label: "所运营平台的月访问量" }
  ],

  terminal: [
    { cmd: "whoami", out: "Nguyễn Hoàng Phương · 高级全栈开发工程师" },
    { cmd: "cat stack.txt", out: "PHP · Laravel · React Native · Next.js · Node.js · Python · MySQL · Redis · Docker · Nginx · RabbitMQ" },
    { cmd: "ls projects/", out: "wms-loreal  azexpress  cambridge-edtech  heo-vang-app  nexusfarm" },
    { cmd: "echo $FOCUS", out: "企业 AI 自动化 · AI 辅助编程 · 大规模系统" }
  ],

  experience: [
    {
      role: "高级全栈开发工程师 & 系统专家",
      company: "自由职业 & Web / App 平台管理",
      from: "10/2025", to: "",
      points: [
        "目前正在研究并构建面向企业的 AI 自动化解决方案：梳理业务流程，集成大语言模型 (LLM) 与 AI Agent，自动完成重复性工作，减少人工操作，提升运营效率。",
        "AI 与自动化：积极将 AI 融入分析与编码流程（AI 辅助编程）。使用 Python 与 ADB 设计大规模 Android 设备控制系统（NexusFarm）；利用 Cython/PyArmor 保护源代码，防止反编译。",
        "移动应用与联盟营销（Heo Vàng）：使用 React Native (Expo) 与 Next.js 构建电商返现移动应用；基于 PHP Laravel 与 JWT 开发 RESTful API 后端。",
        "教育科技软件（cambridge.org.vn）：设计并开发门户网站、学习管理系统，实现教学资料数字化及在线学习路径跟踪。",
        "高流量 Web 平台运维：运营新闻 / 小说阅读网站（truyenye.com、caotruyen.vip），月访问量达数十万；优化 Redis 缓存与 MySQL 索引。"
      ]
    },
    {
      role: "技术组长 – 高级 Web 及移动应用开发工程师",
      company: "All Zones AZExpress 股份公司 (azexpress.com.vn)",
      from: "2021", to: "10/2025",
      points: [
        "带领 AZExpress Web 与移动开发团队：与运营部门梳理需求、拆分任务、分配工作并跟踪每个迭代进度。",
        "负责系统架构设计，制定编码规范、Git 流程（分支、Pull Request）及团队代码评审机制。",
        "指导新入职开发人员，负责版本发布质量、测试与生产环境部署。",
        "担任欧莱雅越南及业务、运营部门的技术对接人，负责故障处理与系统性能优化。",
        "为大型企业客户部署并运维系统：欧莱雅、Bản Việt 银行、汇丰银行 (HSBC)、HDBank、Saigon Co.op。",
        "对接 247Post、Viettel Post、VNPost 等承运商 API：创建运单、查询物流轨迹，并将配送状态同步回系统。",
        "快递软件（AZExpress）：使用 PHP Laravel、MySQL 及移动应用开发快递调度核心系统，包括订单路由、实时运单查询及自动运费计算。",
        "仓储与库存管理软件（欧莱雅 WMS）：主导开发 Web 管理后台与移动应用，满足战略合作伙伴欧莱雅越南的严格仓储管理要求。集成条码/二维码扫描、库存盘点及实时数据同步。",
        "开发用于物流运营与客户互动的内部移动应用及 Web 应用。"
      ]
    },
    {
      role: "Web 开发工程师",
      company: "Fado 越南（电子商务平台）",
      from: "2020", to: "2021",
      points: [
        "参与 Fado 越南电子商务平台开发，负责使用 PHP (Laravel) 与 MySQL 实现后端。",
        "开发商品、分类、规格变体与库存模块，以及购物车、下单流程和订单状态管理（下单、确认、发货、取消/退款）。",
        "开发 RESTful API（JWT 认证），为网站和移动应用提供服务。",
        "对接支付网关与物流承运商，并将支付与运单状态同步回系统。",
        "实现促销活动、优惠码、客户账户，以及订单与营收报表管理后台。",
        "优化 MySQL 查询与索引，并使用 Redis 缓存商品数据，保证高并发访问下页面加载速度。"
      ]
    },
    {
      role: "PHP 开发实习生",
      company: "Qualient 越南有限公司",
      from: "09/2018", to: "05/2019",
      points: [
        "参与基于 PHP Laravel 与 WordPress 的电商及新闻网站项目开发。"
      ]
    }
  ],

  projects: [
    {
      name: "仓储管理系统（WMS）Web 与 App",
      client: "客户：欧莱雅 (L'Oréal)",
      years: "2021 – 2025",
      desc: "为欧莱雅集团提供的专业入库、出库及库存管理解决方案。",
      contribution: "构建完整的 Web 应用与库存盘点移动应用，支持欧莱雅产品二维码/条码扫描及最低库存预警。",
      tech: ["PHP (Laravel API)", "React Native", "MySQL", "Redis", "Bootstrap", "Chart.js"]
    },
    {
      name: "教育与培训管理平台",
      client: "cambridge.org.vn",
      years: "2023 – 2024",
      desc: "集培训管理、学习资源与教育交流于一体的平台。",
      contribution: "设计数据库架构，集成课程管理，实现符合 UX/UI 标准的学习路径查询。",
      tech: ["PHP (Laravel / WordPress Custom)", "MySQL", "JavaScript", "HTML5/CSS3"]
    },
    {
      name: "快递管理 Web 与 App 系统",
      client: "AZExpress",
      years: "2021 – 2025",
      desc: "为 azexpress.com.vn 打造的快递调度与运单查询系统。",
      contribution: "实现运单自动生成、路由规划、按地区计算运费及物流轨迹查询；对接 247Post、Viettel Post、VNPost 的 API。",
      tech: ["PHP (Laravel)", "RESTful API", "MySQL", "React Native / Mobile App"]
    },
    {
      name: "电商购物返现移动应用",
      client: "Heo Vàng App",
      years: "2024 – 2025",
      desc: "跨平台购物返现应用，并结合基础设施成本优化（FinOps）。",
      contribution: "开发移动应用（React Native/Expo）及返现处理 API，完成打包并符合 Google Play 规范。",
      tech: ["React Native", "Expo", "Next.js", "PHP (Laravel API)", "JWT", "MySQL"]
    }
  ],

  skills: [
    { group: "AI 与自动化", icon: "spark", wide: true, items: ["企业 AI 自动化解决方案", "AI Agent 与工作流自动化", "LLM API 集成", "AI 辅助编程", "Python 脚本", "设备群自动化 (ADB)", "代码安全 (PyArmor/Nuitka)"] },
    { group: "后端与 API", icon: "server", items: ["PHP (Laravel, CodeIgniter)", "Node.js (REST API / 实时通信)", "Python (后端 / 脚本)", "WordPress 定制开发", "RESTful API / JWT", "OOP / MVC 架构"] },
    { group: "移动应用与前端", icon: "phone", items: ["React Native / Expo", "Next.js / Vue.js", "HTML5 / CSS3 / JavaScript", "Bootstrap / Tailwind CSS"] },
    { group: "软件解决方案", icon: "box", items: ["物流 / 快递系统", "承运商 API 对接 (247Post, Viettel Post, VNPost)", "仓储管理系统 (WMS)", "教育科技平台"] },
    { group: "数据库与存储", icon: "db", items: ["MySQL / MariaDB 查询优化", "MySQL 主从复制", "索引 / 分区", "MongoDB", "Elasticsearch 全文检索", "自动备份与恢复"] },
    { group: "基础设施与 DevOps", icon: "cloud", items: ["Linux 服务器 (Ubuntu / CentOS)", "Docker / Docker Compose", "Nginx 反向代理 / 负载均衡", "CI/CD (GitHub Actions / GitLab CI)", "Cloudflare CDN / WAF / SSL", "AWS (EC2, S3) / VPS / 对象存储"] },
    { group: "大型系统运维（高并发与可扩展）", icon: "gauge", wide: true, items: ["Redis 缓存 / 会话 / 限流", "队列与 Worker (Laravel Queue, RabbitMQ, Supervisor)", "水平扩展 / 无状态 API", "读写分离", "WebSocket / 实时同步", "Cron 定时任务", "监控：Prometheus / Grafana / Sentry", "集中日志与告警", "安全：防 DDoS、防火墙、Fail2ban"] },
    { group: "多用户并发系统的数据架构", icon: "db", wide: true, items: ["按负载设计范式化 / 反范式化表结构", "事务与隔离级别", "乐观锁 / 悲观锁", "幂等键（防重复提交）", "分库分表与分区", "读副本与连接池", "Cache-aside / Write-through 缓存策略", "事件驱动 / Outbox 模式", "多租户数据模型", "RBAC 权限 / 审计日志"] }
  ],

  education: [
    { school: "胡志明市工贸高等专科学校", detail: "专业：信息技术", years: "08/2017 – 09/2020", note: "优秀毕业" }
  ],

  certs: [
    { name: "英语 Aptis B1", issuer: "英国文化协会 (British Council)", year: "2019" }
  ]
};
