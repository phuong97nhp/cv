/* Tiếng Việt — nội dung CV. Giữ nguyên cấu trúc khi sửa. */
window.CV_I18N = window.CV_I18N || {};
window.CV_I18N.vi = {
  meta: { label: "Tiếng Việt", short: "VI", htmlLang: "vi" },

  ui: {
    x: { export: "Xuất CV", pdf: "Xuất PDF (A4)", excel: "Xuất Excel", period: "Thời gian", role: "Vị trí", company: "Công ty", details: "Mô tả công việc", project: "Dự án", client: "Khách hàng", desc: "Mô tả", group: "Nhóm", skill: "Kỹ năng", school: "Trường / Đơn vị cấp", info: "Thông tin", overview: "Tổng quan", summary: "Mục tiêu nghề nghiệp", fullname: "Họ tên", position: "Vị trí", location: "Khu vực", working: "Đang tạo file…", fail: "Không tạo được file. Hãy mở website từ máy (không phải bản xem trước) rồi thử lại.", focus: "Đang tập trung", stack: "Công nghệ thường dùng" },
    nav: { about: "Giới thiệu", experience: "Kinh nghiệm", projects: "Dự án", skills: "Kỹ năng", education: "Học vấn", contact: "Liên hệ" },
    hello: "Xin chào, tôi là",
    contactMe: "Liên hệ với tôi",
    seeProjects: "Xem dự án",
    present: "Hiện tại",
    contribution: "Đóng góp",
    tech: "Công nghệ",
    certs: "Chứng chỉ",
    phone: "Điện thoại", email: "Email", address: "Địa chỉ", dob: "Ngày sinh", facebook: "Facebook",
    contactTitle: "Cùng xây dựng sản phẩm tiếp theo",
    contactText: "Sẵn sàng trao đổi về dự án Web, Mobile App, hệ thống doanh nghiệp hoặc tự động hoá bằng AI.",
    copy: "Sao chép", copied: "Đã chép",
    footer: "Thiết kế dưới dạng website CV đa ngôn ngữ.",
    settings: {
      title: "Cài đặt giao diện", language: "Ngôn ngữ", mode: "Chế độ màu",
      auto: "Tự động", light: "Sáng", dark: "Tối",
      accent: "Màu chủ đạo", custom: "Tuỳ chọn", highlight: "Màu nhấn phụ", font: "Phông chữ",
      effects: "Hiệu ứng", reveal: "Trượt hiện khi cuộn", typing: "Terminal gõ chữ",
      glow: "Vầng sáng theo chuột", tilt: "Thẻ nghiêng 3D", background: "Nền chuyển động", progress: "Thanh tiến độ cuộn", marquee: "Dải công nghệ chạy ngang",
      sections: "Hiển thị mục", privacy: "Thông tin liên hệ",
      reset: "Khôi phục mặc định", export: "Sao chép cấu hình",
      exportHint: "Dán đoạn này vào config.js để biến lựa chọn hiện tại thành mặc định.",
      saved: "Tự lưu trên trình duyệt này", close: "Đóng"
    }
  },

  profile: {
    name: "Nguyễn Hoàng Phương",
    title: "Senior Full-Stack PHP & Mobile App Developer",
    location: "TP. Hồ Chí Minh",
    address: "66/17/11 Đường HT45, P. Tân Thới Hiệp, TP. HCM",
    summary: "Lập trình viên Senior Full-Stack với hơn 6 năm kinh nghiệm phát triển Web Application (PHP, Laravel, WordPress Core, Node.js, Python), Mobile App (React Native/Expo) và các phần mềm doanh nghiệp (hệ thống Logistics, quản lý kho WMS L'Oréal, EdTech). Đam mê tối ưu hiệu năng database, kiến trúc RESTful API, vận hành hệ thống lớn và ứng dụng AI để tự động hoá, tăng tốc quy trình phát triển phần mềm."
  },

  stats: [
    { value: "6+", label: "năm kinh nghiệm" },
    { value: "4", label: "dự án doanh nghiệp tiêu biểu" },
    { value: "100K+", label: "traffic/tháng trên nền tảng vận hành" }
  ],

  terminal: [
    { cmd: "whoami", out: "Nguyễn Hoàng Phương · Senior Full-Stack Developer" },
    { cmd: "cat stack.txt", out: "PHP · Laravel · React Native · Next.js · Node.js · Python · MySQL · Redis · Docker · Nginx · RabbitMQ" },
    { cmd: "ls projects/", out: "wms-loreal  azexpress  cambridge-edtech  heo-vang-app  nexusfarm" },
    { cmd: "echo $FOCUS", out: "AI tự động hoá cho doanh nghiệp · AI-assisted coding · hệ thống quy mô lớn" }
  ],

  experience: [
    {
      role: "Senior Full-Stack Developer & System Specialist",
      company: "Tự do & Quản trị Nền tảng Web / App",
      from: "10/2025", to: "",
      points: [
        "Hiện đang nghiên cứu và xây dựng giải pháp tự động hoá bằng AI cho doanh nghiệp: phân tích quy trình làm việc, tích hợp mô hình ngôn ngữ lớn (LLM) và AI Agent để tự động hoá các công việc lặp lại, giảm thao tác thủ công và tăng năng suất vận hành.",
        "Ứng dụng AI & Tự động hoá: tích cực tích hợp AI vào quy trình phân tích và viết code (AI-assisted coding). Thiết kế hệ thống điều khiển Android quy mô lớn (NexusFarm) bằng Python & ADB; bảo vệ mã nguồn chống dịch ngược bằng Cython/PyArmor.",
        "Phát triển Mobile App & Affiliate (Heo Vàng): xây dựng ứng dụng di động e-commerce cashback bằng React Native (Expo) & Next.js; phát triển hệ thống RESTful API Back-End với PHP Laravel & JWT.",
        "Phần mềm Giáo dục EdTech (cambridge.org.vn): thiết kế & phát triển cổng thông tin, hệ thống quản lý học tập, số hoá tài liệu giảng dạy và theo dõi lộ trình học tập trực tuyến.",
        "Quản trị Web Platform High-Traffic: vận hành các trang tin tức / đọc truyện (truyenye.com, caotruyen.vip) đạt hàng trăm nghìn traffic/tháng; tối ưu Redis Caching, MySQL Indexing."
      ]
    },
    {
      role: "Team Lead – Senior Web & Mobile App Developer",
      company: "Công ty Cổ phần All Zones AZExpress (azexpress.com.vn)",
      from: "2021", to: "10/2025",
      points: [
        "Dẫn dắt đội phát triển Web & Mobile của AZExpress: phân tích yêu cầu cùng bộ phận vận hành, chia nhỏ công việc, phân công và theo dõi tiến độ từng sprint.",
        "Thiết kế kiến trúc hệ thống, chuẩn hoá coding convention, quy trình Git (branching, pull request) và code review cho cả nhóm.",
        "Hướng dẫn lập trình viên mới, chịu trách nhiệm chất lượng bản phát hành, kiểm thử và triển khai lên môi trường production.",
        "Là đầu mối kỹ thuật với đối tác L'Oréal Việt Nam và các bộ phận kinh doanh, vận hành; xử lý sự cố và tối ưu hiệu năng hệ thống.",
        "Triển khai và vận hành hệ thống cho các khách hàng doanh nghiệp lớn: L'Oréal, Ngân hàng Bản Việt, HSBC, HDBank, Saigon Co.op.",
        "Kết nối API với các đơn vị vận chuyển 247Post, Viettel Post, VNPost: tạo vận đơn, tra cứu hành trình và đồng bộ trạng thái giao hàng về hệ thống.",
        "Phần mềm Chuyển phát nhanh (AZExpress): lập trình hệ thống cốt lõi điều hành chuyển phát, định tuyến đơn hàng, tra cứu vận đơn real-time và tự động tính cước bằng PHP Laravel, MySQL & Mobile App.",
        "Phần mềm Quản lý Kho & Tồn kho (WMS cho L'Oréal): chủ trì phát triển cả Web Admin & Mobile App phục vụ quản lý kho khắt khe từ đối tác chiến lược L'Oréal Việt Nam. Tích hợp quét mã vạch/mã QR, kiểm kê kho và đồng bộ dữ liệu real-time.",
        "Phát triển các ứng dụng di động (Mobile App) và Web App nội bộ phục vụ điều hành logistics và tương tác khách hàng."
      ]
    },
    {
      role: "Web Developer",
      company: "Fado Việt Nam (nền tảng thương mại điện tử)",
      from: "2020", to: "2021",
      points: [
        "Tham gia phát triển nền tảng thương mại điện tử Fado Việt Nam, phụ trách triển khai phần Back-End bằng PHP (Laravel) và MySQL.",
        "Xây dựng module sản phẩm, danh mục, biến thể và tồn kho; giỏ hàng, quy trình đặt hàng và quản lý trạng thái đơn (đặt hàng, xác nhận, giao hàng, huỷ/hoàn).",
        "Phát triển RESTful API (xác thực JWT) phục vụ website và ứng dụng di động.",
        "Tích hợp cổng thanh toán và đơn vị vận chuyển; đồng bộ trạng thái thanh toán, vận đơn về hệ thống.",
        "Xây dựng khuyến mãi, mã giảm giá, tài khoản khách hàng và trang quản trị báo cáo đơn hàng, doanh thu.",
        "Tối ưu truy vấn MySQL, đánh index và cache dữ liệu sản phẩm bằng Redis để trang tải nhanh khi nhiều người truy cập."
      ]
    },
    {
      role: "PHP Developer Intern",
      company: "Công ty TNHH Qualient Việt Nam",
      from: "09/2018", to: "05/2019",
      points: [
        "Tham gia phát triển các dự án Website Thương mại điện tử và Tin tức trên nền tảng PHP Laravel và WordPress."
      ]
    }
  ],

  projects: [
    {
      name: "Phần mềm Quản lý Kho (WMS) Web & App",
      client: "Khách hàng L'Oréal",
      years: "2021 – 2025",
      desc: "Giải pháp quản lý nhập - xuất - tồn kho hàng hoá chuyên nghiệp phục vụ tập đoàn L'Oréal.",
      contribution: "Xây dựng trọn bộ Web Application & Mobile App kiểm kê kho, quét mã QR/Barcode sản phẩm L'Oréal, cảnh báo tồn kho tối thiểu.",
      tech: ["PHP (Laravel API)", "React Native", "MySQL", "Redis", "Bootstrap", "Chart.js"]
    },
    {
      name: "Phần mềm Giáo dục & Hệ thống Đào tạo",
      client: "cambridge.org.vn",
      years: "2023 – 2024",
      desc: "Nền tảng quản lý đào tạo, tài nguyên học tập và kết nối giáo dục.",
      contribution: "Thiết kế kiến trúc CSDL, tích hợp quản lý khoá học, tra cứu lộ trình học chuẩn UX/UI.",
      tech: ["PHP (Laravel / WordPress Custom)", "MySQL", "JavaScript", "HTML5/CSS3"]
    },
    {
      name: "Hệ thống Web & App Quản lý Chuyển phát nhanh",
      client: "AZExpress",
      years: "2021 – 2025",
      desc: "Hệ thống điều hành chuyển phát nhanh và tra cứu vận đơn cho azexpress.com.vn.",
      contribution: "Tự động hoá tạo vận đơn, định tuyến, tính cước theo vùng miền, tra cứu hành trình; kết nối API 247Post, Viettel Post, VNPost.",
      tech: ["PHP (Laravel)", "RESTful API", "MySQL", "React Native / Mobile App"]
    },
    {
      name: "Ứng dụng Di động Hoàn tiền E-Commerce",
      client: "Heo Vàng App",
      years: "2024 – 2025",
      desc: "Ứng dụng hoàn tiền mua sắm đa nền tảng kết hợp tối ưu chi phí hạ tầng (FinOps).",
      contribution: "Phát triển Mobile App (React Native/Expo), API xử lý hoàn tiền, đóng gói và tuân thủ tiêu chuẩn Google Play.",
      tech: ["React Native", "Expo", "Next.js", "PHP (Laravel API)", "JWT", "MySQL"]
    }
  ],

  skills: [
    { group: "AI & Automation", icon: "spark", wide: true, items: ["Giải pháp tự động hoá bằng AI cho doanh nghiệp", "AI Agent & Workflow Automation", "Tích hợp LLM API", "AI-assisted Coding", "Python Scripting", "Farm Automation (ADB)", "Security (PyArmor/Nuitka)"] },
    { group: "Back-End & API", icon: "server", items: ["PHP (Laravel, CodeIgniter)", "Node.js (REST API / Real-time)", "Python (Backend / Scripting)", "WordPress Custom Dev", "RESTful API / JWT", "OOP / MVC Architecture"] },
    { group: "Mobile App & Front-End", icon: "phone", items: ["React Native / Expo", "Next.js / Vue.js", "HTML5 / CSS3 / JavaScript", "Bootstrap / Tailwind CSS"] },
    { group: "Giải pháp Phần mềm", icon: "box", items: ["Hệ thống Logistics / Chuyển phát", "Tích hợp API vận chuyển (247Post, Viettel Post, VNPost)", "Phần mềm Quản lý Kho (WMS)", "Nền tảng Giáo dục EdTech"] },
    { group: "Database & Lưu trữ", icon: "db", items: ["MySQL / MariaDB Query Optimization", "MySQL Replication (Master–Slave)", "Indexing / Partitioning", "MongoDB", "Elasticsearch (tìm kiếm toàn văn)", "Backup & Restore tự động"] },
    { group: "Hạ tầng & DevOps", icon: "cloud", items: ["Linux Server (Ubuntu / CentOS)", "Docker / Docker Compose", "Nginx Reverse Proxy / Load Balancing", "CI/CD (GitHub Actions / GitLab CI)", "Cloudflare CDN / WAF / SSL", "AWS (EC2, S3) / VPS / Object Storage"] },
    { group: "Vận hành hệ thống lớn (High-Traffic & Scalability)", icon: "gauge", wide: true, items: ["Redis Cache / Session / Rate Limit", "Queue & Worker (Laravel Queue, RabbitMQ, Supervisor)", "Horizontal Scaling / Stateless API", "Read–Write Splitting", "WebSocket / Real-time Sync", "Cron & Scheduler", "Giám sát: Prometheus / Grafana / Sentry", "Log tập trung & cảnh báo", "Bảo mật: chống DDoS, Firewall, Fail2ban"] },
    { group: "Kiến trúc dữ liệu cho hệ thống nhiều người dùng", icon: "db", wide: true, items: ["Thiết kế schema chuẩn hoá / phi chuẩn hoá theo tải", "Transaction & Isolation Level", "Optimistic / Pessimistic Locking", "Idempotency Key (chống trùng giao dịch)", "Sharding & Partitioning", "Read Replica & Connection Pooling", "Cache-aside / Write-through", "Event-driven / Outbox Pattern", "Multi-tenant Data Model", "Phân quyền RBAC / Audit Log"] }
  ],

  education: [
    { school: "Cao đẳng Công Thương TP.HCM", detail: "Chuyên ngành: Công nghệ thông tin", years: "08/2017 – 09/2020", note: "Tốt nghiệp loại Giỏi" }
  ],

  certs: [
    { name: "English Aptis B1", issuer: "Hội đồng Anh (British Council)", year: "2019" }
  ]
};
