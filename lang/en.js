/* English — CV content. Copy this file to add a new language. */
window.CV_I18N = window.CV_I18N || {};
window.CV_I18N.en = {
  meta: { label: "English", short: "EN", htmlLang: "en" },

  ui: {
    x: { export: "Export CV", pdf: "Export PDF (A4)", excel: "Export Excel", period: "Period", role: "Position", company: "Company", details: "Responsibilities", project: "Project", client: "Client", desc: "Description", group: "Group", skill: "Skills", school: "School / Issuer", info: "Details", overview: "Overview", summary: "Career objective", fullname: "Full name", position: "Position", location: "Location", working: "Creating file…", fail: "Could not create the file. Open the site from your computer (not the preview) and try again.", focus: "Current focus", stack: "Everyday stack" },
    nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", contact: "Contact" },
    hello: "Hi, I'm",
    contactMe: "Get in touch",
    seeProjects: "View projects",
    present: "Present",
    contribution: "Contribution",
    tech: "Tech stack",
    certs: "Certificates",
    phone: "Phone", email: "Email", address: "Address", dob: "Date of birth", facebook: "Facebook",
    contactTitle: "Let's build the next product together",
    contactText: "Happy to talk about web, mobile app, enterprise systems or AI-driven automation projects.",
    copy: "Copy", copied: "Copied",
    footer: "Built as a multilingual CV website.",
    settings: {
      title: "Appearance settings", language: "Language", mode: "Colour mode",
      auto: "Auto", light: "Light", dark: "Dark",
      accent: "Accent colour", custom: "Custom", highlight: "Highlight colour", font: "Font",
      effects: "Effects", reveal: "Slide in on scroll", typing: "Typing terminal",
      glow: "Cursor glow", tilt: "3D card tilt", background: "Animated background", progress: "Scroll progress bar", marquee: "Scrolling tech strip",
      sections: "Visible sections", privacy: "Contact details",
      reset: "Reset to defaults", export: "Copy config",
      exportHint: "Paste this into config.js to make the current choices the default.",
      saved: "Saved in this browser", close: "Close"
    }
  },

  profile: {
    name: "Nguyen Hoang Phuong",
    title: "Senior Full-Stack PHP & Mobile App Developer",
    location: "Ho Chi Minh City, Vietnam",
    address: "66/17/11 HT45 Street, Tan Thoi Hiep Ward, Ho Chi Minh City",
    summary: "Senior Full-Stack developer with 6+ years of experience building web applications (PHP, Laravel, WordPress Core, Node.js, Python), mobile apps (React Native/Expo) and enterprise software (logistics systems, a WMS for L'Oréal, EdTech). Passionate about database performance tuning, RESTful API architecture, running large-scale systems and applying AI to automate and speed up software delivery."
  },

  stats: [
    { value: "6+", label: "years of experience" },
    { value: "4", label: "flagship enterprise projects" },
    { value: "100K+", label: "monthly traffic on platforms operated" }
  ],

  terminal: [
    { cmd: "whoami", out: "Nguyen Hoang Phuong · Senior Full-Stack Developer" },
    { cmd: "cat stack.txt", out: "PHP · Laravel · React Native · Next.js · Node.js · Python · MySQL · Redis · Docker · Nginx · RabbitMQ" },
    { cmd: "ls projects/", out: "wms-loreal  azexpress  cambridge-edtech  heo-vang-app  nexusfarm" },
    { cmd: "echo $FOCUS", out: "Business AI automation · AI-assisted coding · large-scale systems" }
  ],

  experience: [
    {
      role: "Senior Full-Stack Developer & System Specialist",
      company: "Freelance & Web / App Platform Management",
      from: "10/2025", to: "",
      points: [
        "Currently researching and building AI automation solutions for businesses: analysing work processes and integrating large language models (LLMs) and AI agents to automate repetitive tasks, reduce manual effort and raise operational productivity.",
        "AI & Automation: actively integrates AI into analysis and coding workflows (AI-assisted coding). Designed a large-scale Android device control system (NexusFarm) with Python & ADB; protected source code against reverse engineering with Cython/PyArmor.",
        "Mobile App & Affiliate (Heo Vàng): built an e-commerce cashback mobile app with React Native (Expo) & Next.js, plus the RESTful API back end with PHP Laravel & JWT.",
        "EdTech software (cambridge.org.vn): designed and built the portal, learning management system, digitised teaching materials and online learning-path tracking.",
        "High-traffic web platforms: operates news / web-novel sites (truyenye.com, caotruyen.vip) serving hundreds of thousands of visits per month; tuned Redis caching and MySQL indexing."
      ]
    },
    {
      role: "Team Lead – Senior Web & Mobile App Developer",
      company: "All Zones AZExpress JSC (azexpress.com.vn)",
      from: "2021", to: "10/2025",
      points: [
        "Led the AZExpress web & mobile development team: analysed requirements with operations, broke work down, assigned tasks and tracked progress each sprint.",
        "Defined the system architecture, coding conventions, Git workflow (branching, pull requests) and code review practice for the whole team.",
        "Mentored new developers and owned release quality, testing and production deployments.",
        "Acted as the technical point of contact for L'Oréal Vietnam and the business and operations teams; handled incidents and performance tuning.",
        "Delivered and operated the system for large enterprise clients: L'Oréal, Bản Việt Bank, HSBC, HDBank and Saigon Co.op.",
        "Integrated APIs with carriers 247Post, Viettel Post and VNPost: waybill creation, shipment tracking and delivery status synchronisation back into the system.",
        "Express delivery software (AZExpress): built the core system for delivery operations, order routing, real-time waybill tracking and automatic shipping-fee calculation with PHP Laravel, MySQL & a mobile app.",
        "Warehouse & inventory software (WMS for L'Oréal): led development of both the web admin and the mobile app for the demanding warehouse requirements of strategic partner L'Oréal Vietnam. Integrated barcode/QR scanning, stock counting and real-time data sync.",
        "Developed internal mobile and web apps for logistics operations and customer engagement."
      ]
    },
    {
      role: "Web Developer",
      company: "Fado Vietnam (e-commerce platform)",
      from: "2020", to: "2021",
      points: [
        "Contributed to the Fado Vietnam e-commerce platform, responsible for implementing the back end with PHP (Laravel) and MySQL.",
        "Built the product, category, variant and inventory modules, plus the shopping cart, checkout flow and order status management (placed, confirmed, shipped, cancelled/refunded).",
        "Developed RESTful APIs (JWT authentication) serving the website and the mobile app.",
        "Integrated payment gateways and shipping carriers; synchronised payment and waybill statuses back into the system.",
        "Implemented promotions, discount codes, customer accounts and an admin panel for order and revenue reports.",
        "Tuned MySQL queries, indexing and Redis caching of product data to keep pages fast under concurrent traffic."
      ]
    },
    {
      role: "PHP Developer Intern",
      company: "Qualient Vietnam Co., Ltd.",
      from: "09/2018", to: "05/2019",
      points: [
        "Contributed to e-commerce and news website projects built on PHP Laravel and WordPress."
      ]
    }
  ],

  projects: [
    {
      name: "Warehouse Management System (WMS) Web & App",
      client: "Client: L'Oréal",
      years: "2021 – 2025",
      desc: "A professional inbound, outbound and inventory management solution for the L'Oréal group.",
      contribution: "Built the complete web application and stock-counting mobile app, L'Oréal product QR/barcode scanning and minimum-stock alerts.",
      tech: ["PHP (Laravel API)", "React Native", "MySQL", "Redis", "Bootstrap", "Chart.js"]
    },
    {
      name: "Education & Training Platform",
      client: "cambridge.org.vn",
      years: "2023 – 2024",
      desc: "A platform for training management, learning resources and education networking.",
      contribution: "Designed the database architecture, integrated course management and a learning-path lookup with polished UX/UI.",
      tech: ["PHP (Laravel / WordPress Custom)", "MySQL", "JavaScript", "HTML5/CSS3"]
    },
    {
      name: "Express Delivery Management Web & App",
      client: "AZExpress",
      years: "2021 – 2025",
      desc: "Delivery operations and waybill tracking system for azexpress.com.vn.",
      contribution: "Automated waybill creation, routing, region-based fee calculation and shipment tracking; API integration with 247Post, Viettel Post and VNPost.",
      tech: ["PHP (Laravel)", "RESTful API", "MySQL", "React Native / Mobile App"]
    },
    {
      name: "E-Commerce Cashback Mobile App",
      client: "Heo Vàng App",
      years: "2024 – 2025",
      desc: "A cross-platform shopping cashback app with optimised infrastructure costs (FinOps).",
      contribution: "Developed the mobile app (React Native/Expo), the cashback processing API, packaging and Google Play compliance.",
      tech: ["React Native", "Expo", "Next.js", "PHP (Laravel API)", "JWT", "MySQL"]
    }
  ],

  skills: [
    { group: "AI & Automation", icon: "spark", wide: true, items: ["AI Automation Solutions for Business", "AI Agent & Workflow Automation", "LLM API Integration", "AI-assisted Coding", "Python Scripting", "Farm Automation (ADB)", "Security (PyArmor/Nuitka)"] },
    { group: "Back-End & API", icon: "server", items: ["PHP (Laravel, CodeIgniter)", "Node.js (REST API / Real-time)", "Python (Backend / Scripting)", "WordPress Custom Dev", "RESTful API / JWT", "OOP / MVC Architecture"] },
    { group: "Mobile App & Front-End", icon: "phone", items: ["React Native / Expo", "Next.js / Vue.js", "HTML5 / CSS3 / JavaScript", "Bootstrap / Tailwind CSS"] },
    { group: "Software Solutions", icon: "box", items: ["Logistics / Express Delivery Systems", "Carrier API Integration (247Post, Viettel Post, VNPost)", "Warehouse Management (WMS)", "EdTech Platforms"] },
    { group: "Database & Storage", icon: "db", items: ["MySQL / MariaDB Query Optimization", "MySQL Replication (Master–Slave)", "Indexing / Partitioning", "MongoDB", "Elasticsearch (full-text search)", "Automated Backup & Restore"] },
    { group: "Infrastructure & DevOps", icon: "cloud", items: ["Linux Server (Ubuntu / CentOS)", "Docker / Docker Compose", "Nginx Reverse Proxy / Load Balancing", "CI/CD (GitHub Actions / GitLab CI)", "Cloudflare CDN / WAF / SSL", "AWS (EC2, S3) / VPS / Object Storage"] },
    { group: "Large-Scale Operations (High-Traffic & Scalability)", icon: "gauge", wide: true, items: ["Redis Cache / Session / Rate Limit", "Queue & Worker (Laravel Queue, RabbitMQ, Supervisor)", "Horizontal Scaling / Stateless API", "Read–Write Splitting", "WebSocket / Real-time Sync", "Cron & Scheduler", "Monitoring: Prometheus / Grafana / Sentry", "Centralised Logging & Alerting", "Security: DDoS Protection, Firewall, Fail2ban"] },
    { group: "Data Architecture for Multi-User Systems", icon: "db", wide: true, items: ["Schema design (normalised / denormalised by load)", "Transactions & Isolation Levels", "Optimistic / Pessimistic Locking", "Idempotency Keys (duplicate-safe operations)", "Sharding & Partitioning", "Read Replicas & Connection Pooling", "Cache-aside / Write-through", "Event-driven / Outbox Pattern", "Multi-tenant Data Model", "RBAC Permissions / Audit Log"] }
  ],

  education: [
    { school: "Ho Chi Minh City College of Industry and Trade", detail: "Major: Information Technology", years: "08/2017 – 09/2020", note: "Graduated with Distinction (Very Good)" }
  ],

  certs: [
    { name: "English Aptis B1", issuer: "British Council", year: "2019" }
  ]
};
