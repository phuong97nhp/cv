/* =====================================================================
   CẤU HÌNH WEBSITE CV  ·  sửa file này để thay đổi mặc định
   ---------------------------------------------------------------------
   • Thêm ngôn ngữ mới: tạo file lang/<mã>.js (copy từ lang/en.js),
     đổi CV_I18N.en thành CV_I18N.<mã>, dịch nội dung, rồi thêm <mã>
     vào mảng "languages" bên dưới. Ví dụ: "ja", "ko", "fr".
   • Người xem có thể đổi tạm thời bằng nút bánh răng (lưu trên trình
     duyệt của họ). Nút "Sao chép cấu hình" trong bảng cài đặt cho ra
     JSON để dán đè vào đây, biến lựa chọn thành mặc định.
   ===================================================================== */
window.CV_CONFIG = {
  languages: ["vi", "en", "zh"],      // thứ tự hiện trong nút chọn ngôn ngữ
  defaultLanguage: "vi",              // ngôn ngữ khi mở lần đầu
  autoDetectLanguage: true,           // tự chọn theo ngôn ngữ trình duyệt nếu có

  theme: {
    mode: "auto",                     // "auto" | "light" | "dark"
    accent: "#1b55e3",                // màu chủ đạo (xanh logo ChuyenWeb)
    highlight: "#e9a020",             // màu nhấn phụ (cam vàng logo)
    font: "Be Vietnam Pro"            // xem danh sách FONTS trong app.js
  },

  effects: {
    progress: true,                   // thanh tiến độ cuộn trang
    marquee: true,                    // dải công nghệ chạy ngang
    reveal: true,                     // trượt hiện khi cuộn
    typing: true,                     // terminal gõ chữ ở đầu trang
    glow: true,                       // vầng sáng theo chuột
    tilt: true,                       // thẻ dự án nghiêng theo chuột
    background: true                  // lưới nền chuyển động
  },

  sections: {                         // true = hiện, false = ẩn
    about: true,
    experience: true,
    projects: true,
    skills: true,
    education: true,
    contact: true
  },

  /* Thông tin liên hệ dùng chung cho mọi ngôn ngữ */
  contact: {
    phone: "096 264 00 68",
    email: "phuong97nhp@gmail.com",
    facebook: "fb.com/phuong97nhp",
    facebookUrl: "https://www.facebook.com/phuong97nhp",
    dob: "19/03/1997",
    show: { phone: true, email: true, address: true, dob: true, facebook: true }
  },

  photo: "",                          // để trống = dùng ảnh nhúng sẵn trong photo.js; hoặc đặt đường dẫn ảnh riêng, vd "anh-cua-toi.jpg"
  showSettingsButton: true,           // false = ẩn nút cài đặt với người xem
  showExportButton: true,             // nút Xuất PDF / Excel trên thanh trên cùng
  exportFileName: "Nguyen_Hoang_Phuong_CV"
};
