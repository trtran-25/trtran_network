# Changelog

Mọi thay đổi đáng chú ý của dự án **trtran NetEngineer** đều được ghi nhận tại đây theo chuẩn [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Chuẩn hóa cấu trúc dự án mã nguồn mở (`LICENSE`, `CHANGELOG.md`, `CONTRIBUTING.md`, PR/Issue templates) và thiết lập nhánh `develop` song song với `main`.
- Thêm workflow CI tự động (`.github/workflows/ci.yml`) kiểm tra cú pháp JavaScript, ngoặc CSS, đường dẫn tài nguyên và DOM IDs trên mỗi push / Pull Request.

## [1.0.0] - 2026-12-09

### Added
- Thương hiệu chính thức **trtran NetEngineer** triển khai trên Cloudflare Pages ([https://trtran.pages.dev](https://trtran.pages.dev)) với cơ chế tự động cập nhật từ GitHub `main`.
- Nền tảng học **Network Engineer Zero-to-Hero** gồm **16 bài học tương tác** (thuật ngữ nhanh, Walkthrough 4 bước, minh họa Header từng byte/bit, Quiz & ghi chú) và **13 bài Lab Cisco Packet Tracer** theo 4 Module.
- Bộ công cụ thực hành trực tiếp trên trình duyệt: **IPv4 Subnetting & VLSM Trainer**, **Cisco IOS CLI Simulator**, và **Bảng tra cứu lệnh / Từ điển A–Z**.
- Lộ trình 135 tín chỉ ngành Khoa học máy tính (`CN8`, `QH-2025`) UET-VNU kèm bộ tư vấn chọn 36 TC tự chọn.
- Hệ thống tài khoản **Đăng ký / Đăng nhập** qua **Supabase Auth** (`Tên`, `Email`, `Mật khẩu`) với đồng bộ tiến trình học tập (`public.user_progress` + Row-Level Security).
- Tối ưu hiển thị điện thoại & iPhone: font **SF Pro Display / SF Pro Text** (fallback **Inter** & **JetBrains Mono**), thanh điều hướng đáy iOS (`mobile-bottom-nav`), Light/Dark mode, `16px` input chống auto-zoom trên Safari và bottom-sheet modal.
