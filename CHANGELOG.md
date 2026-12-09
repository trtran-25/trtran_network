# Changelog

Mọi thay đổi đáng chú ý của dự án **trtran NetEngineer** đều được ghi nhận tại đây theo chuẩn [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.5.2] - 2026-12-09

### Changed
- **Gỡ tính năng Xuất/Nhập JSON (`index.html`, `js/app.js`, `js/state.js`):** Loại bỏ nút `JSON` trên header và toàn bộ modal `#backup-modal` để giao diện thanh điều hướng gọn hơn (tiến độ đã tự động lưu cục bộ và đồng bộ Supabase theo tài khoản).
- **Làm lại hiệu ứng Telemetry 1 hạt tuần tự (`js/app.js`, `css/styles.css`):** Thay 3 hạt chạy song song bằng **1 hạt gói tin duy nhất** di chuyển lần lượt từ `HOST / PHY` → `SW-CORE` → `RTR-EDGE` → `SEC-WAN`, làm sáng vòng đèn hiệu từng chặng khi đi qua.

## [1.5.1] - 2026-12-09

### Security & Changed
- **Dọn sạch thông tin cá nhân (PII) & đường dẫn máy cục bộ ([js/app.js](js/app.js), [js/cloud-config.js](js/cloud-config.js), [js/tools/ios-sandbox.js](js/tools/ios-sandbox.js), [start-app.bat](start-app.bat)):** Thay thế placeholder họ tên/email trường cá nhân trong form Đăng nhập/Đăng ký bằng mẫu chung (`ban@example.com`, `Nguyễn Văn A`), gỡ đường dẫn ổ đĩa cá nhân trong `#/deploy`, và đổi tên mặc định khóa học cũ.
- **Gia cố RLS Supabase (`public.user_progress`):** Bổ sung `WITH CHECK (auth.uid() = user_id)` cho policy `UPDATE` và cập nhật giá trị mặc định trên database.

## [1.5.0] - 2026-12-09

### Changed
- **NOC Packet Engineering Workbench UI/UX Redesign (`index.html`, `css/styles.css`, `js/app.js`, `js/state.js`):**
  - Chuyển sang giao diện mặc định **NOC Obsidian Dark** (`#060913` + ánh sáng `#38bdf8` / `#10b981`) đi kèm chế độ **Architectural RFC Blueprint Light** chuyển đổi mượt mà.
  - Tinh gọn thanh điều hướng kính mờ nổi với chữ thương hiệu thuần **`trtran NetEngineer`** (bỏ icon logo) và đồng bộ toàn bộ giao diện bằng font **SF Pro Display** (giữ monospace riêng cho CLI/code).
  - Nâng cấp Hero thành bảng điều phối **Mission Launchpad** + **Sơ đồ Packet-Path Telemetry 4 chặng tương tác** có hiệu ứng gói tin chuyển động theo module.
  - Thiết kế lại **3-Tile Bento Lab Studio** (CCNA Domain Meter, IPv4 Bitwise Engine, Virtual IOS CLI preview) và **4-Phase Network Stack Matrix + Circuit Grid 2 cột**.
  - Nâng cấp trang **Chứng chỉ CCNA (`#/ccna`)** thành **2-Column Cinema Studio** (video 16:9 bên trái + playlist cuộn bên phải) và bổ sung **RFC Bit-Ruler** cho Packet Header cùng header cửa sổ CLI.

## [1.4.0] - 2026-12-09

### Security & Changed
- **Khóa Origin & Ẩn chẩn đoán nội bộ ([functions/api/chat.js](functions/api/chat.js)):** Chỉ cho phép `Origin` / `Referer` từ `https://trtran.pages.dev` và `https://*.trtran.pages.dev` (từ chối `403`), đồng thời loại bỏ toàn bộ `details`, `colo`, `cascadeTried` khỏi response HTTP.
- **Chặn khách & Xác thực Supabase JWT ([js/ai-tutor.js](js/ai-tutor.js), [js/auth.js](js/auth.js)):** Yêu cầu Bearer token từ Supabase Auth khi gọi `/api/chat`; khách chưa đăng nhập hiển thị khung khóa yêu cầu đăng nhập thay cho ô nhập liệu.
- **Phân tầng VIP & Rate-limit Cloudflare KV (`AI_RATE_LIMIT_KV`):** Tài khoản VIP cấu hình trong biến bí mật `VIP_EMAILS` trên Cloudflare được dùng không giới hạn và ưu tiên cascade `gemini-4-hydrogen`; các tài khoản tiêu chuẩn giới hạn `15` câu/giờ, `40` câu/ngày và dùng model tiết kiệm (`gemini-2.5-flash` / `gemini-3.5-flash-lite`).

## [1.3.1] - 2026-12-09

### Changed
- Giữ nguyên tên hiển thị và danh xưng của chatbot AI là **Gemini** trên nút mở, thanh tiêu đề, lời chào và system prompt (`js/ai-tutor.js`, `functions/api/chat.js`, `README.md`).

## [1.3.0] - 2026-12-09

### Added
- **Đọc & Phân tích Hình ảnh (Multimodal Vision) cho AI Network Tutor:** Hỗ trợ gửi tối đa 3 ảnh mỗi lượt qua nút chọn ảnh, dán từ clipboard (`Ctrl+V`) hoặc kéo-thả thẳng vào khung chat ([js/ai-tutor.js](js/ai-tutor.js), [functions/api/chat.js](functions/api/chat.js)).
- **Nén ảnh phía trình duyệt & Lightbox:** Tự động resize/nén JPEG phía client (tối đa `1440px`), lưu thumbnail nhẹ trong `localStorage`, giữ ảnh lượt gần nhất cho câu hỏi nối tiếp và bấm vào ảnh để phóng to xem chi tiết ([css/styles.css](css/styles.css)).

## [1.2.1] - 2026-12-09

### Fixed
- **Khắc phục lỗi đứng AI Tutor khi chuyển khỏi Dashboard (`js/ai-tutor.js`):** Sửa lỗi `TypeError: checked.includes is not a function` trên toàn bộ trang Lab (`#/lab/*`), đồng bộ đúng các selector DOM của khóa học/công cụ (`#app-main`, `#subnet-ip-input`, `#ios-screen`, `#ios-input`, `#cheat-search-input`) và bọc `try/catch` an toàn cho `collectPageContext()`.
- **Hủy request & chống treo chéo trang:** Thêm nút Dừng (Stop), `AbortController` timeout 22 giây ở frontend, hủy request cũ ngay khi bấm nút Làm mới (`#ai-reset-btn`) hoặc gửi câu hỏi mới, và bổ sung `MutationObserver` tự cập nhật thanh Context khi đổi tab hoặc chọn bài CCNA.
- **Tối ưu tốc độ fallback trên Cloudflare (`functions/api/chat.js` & `trtran-gemini-us`):** Thêm `AbortController` timeout phía proxy Worker và tinh gọn cascade `gemini-4-hydrogen` → `gemini-3.5-flash-lite` → `gemini-2.5-flash` để tránh kẹt tới 77 giây khi model preview quá tải.

## [1.2.0] - 2026-12-09

### Added
- **AI Network Tutor (Context-Aware Chatbot):** Thêm cửa sổ trợ lý AI nổi (`js/ai-tutor.js`) tự động đọc ngữ cảnh trang hiện tại (bài học lý thuyết, bước Lab Packet Tracer, video CCNA, Subnet Calculator, Cisco IOS Sandbox) kèm quick-prompt động, copy code block CLI, link điều hướng nội bộ (`#/lesson/...`, `#/lab/...`, `#/ccna/...`) và chế độ Offline fallback tính Subnet / tra lệnh khi chạy `file://`.
- **Cloudflare Pages Function `/api/chat`:** Triển khai `functions/api/chat.js` bảo mật `GEMINI_API_KEY` phía server bằng secret environment variable, ưu tiên cascade `gemini-4-hydrogen` → `gemini-3.8-flash` → `gemini-3.5-flash-lite` → `gemini-2.5-flash`.

## [1.1.0] - 2026-12-09

### Added
- Thêm mục **Chứng chỉ CCNA (`#/ccna`)** với lộ trình **13 video nối tiếp nhau từ Day 1 → Day 61** của **Jeremy's IT Lab** (*Free CCNA 200-301 Complete Course*), phủ đủ 6 Domain đề thi, kèm mục video bổ trợ từ **NetworkChuck**.
- Dưới mỗi video bổ trợ **Tổng hợp lý thuyết trọng tâm CCNA**, khối lệnh **Cisco IOS**, **mẹo & bẫy phòng thi**, **bài tập thực hành có lời giải** và **trắc nghiệm chấm điểm** lưu vào tiến độ người dùng (`+40 XP` / `+25 XP`).

### Changed
- Tinh gọn header góc trái chỉ hiển thị **`trtran NetEngineer`**, đổi tên mục thư viện thành **Thư viện giáo trình**.
- Gỡ bỏ lộ trình học phần đại học riêng khỏi ứng dụng web (đã xuất bản PDF độc lập `Lo-trinh-UET-CN8-QH2025.pdf`), đồng thời cập nhật `README.md`.

## [1.0.0] - 2026-12-09

### Added
- Thương hiệu chính thức **trtran NetEngineer** triển khai trên Cloudflare Pages ([https://trtran.pages.dev](https://trtran.pages.dev)) với cơ chế tự động cập nhật từ GitHub `main`.
- Nền tảng học **Network Engineer Zero-to-Hero** gồm **16 bài học tương tác** (thuật ngữ nhanh, Walkthrough 4 bước, minh họa Header từng byte/bit, Quiz & ghi chú) và **13 bài Lab Cisco Packet Tracer** theo 4 Module.
- Bộ công cụ thực hành trực tiếp trên trình duyệt: **IPv4 Subnetting & VLSM Trainer**, **Cisco IOS CLI Simulator**, và **Bảng tra cứu lệnh / Từ điển A–Z**.
- Lộ trình 135 tín chỉ ngành Khoa học máy tính (`CN8`, `QH-2025`) UET-VNU kèm bộ tư vấn chọn 36 TC tự chọn.
- Hệ thống tài khoản **Đăng ký / Đăng nhập** qua **Supabase Auth** (`Tên`, `Email`, `Mật khẩu`) với đồng bộ tiến trình học tập (`public.user_progress` + Row-Level Security).
- Tối ưu hiển thị điện thoại & iPhone: font **SF Pro Display / SF Pro Text** (fallback **Inter** & **JetBrains Mono**), thanh điều hướng đáy iOS (`mobile-bottom-nav`), Light/Dark mode, `16px` input chống auto-zoom trên Safari và bottom-sheet modal.
