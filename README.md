# trtran NetEngineer

<p align="left">
  <a href="https://trtran.pages.dev"><img src="https://img.shields.io/badge/Live%20Web-trtran.pages.dev-0056D2?style=for-the-badge&logo=cloudflarepages&logoColor=white" alt="Live Demo"></a>
  <a href="https://github.com/trtran-25/trtran_network/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/trtran-25/trtran_network/ci.yml?branch=main&style=for-the-badge&label=CI%20Check" alt="CI Status"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Cloudflare%20Pages-Auto%20Deploy-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Pages">
  <img src="https://img.shields.io/badge/Supabase-Auth%20%26%20Sync-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
</p>

> - **Production (ổn định):** **[https://trtran.pages.dev](https://trtran.pages.dev)** *(tự động deploy từ nhánh `main`)*
> - **Staging Preview (thử nghiệm):** **[https://develop.trtran.pages.dev](https://develop.trtran.pages.dev)** *(tự động deploy từ nhánh `develop`)*
> - **Repository chính thức:** [https://github.com/trtran-25/trtran_network](https://github.com/trtran-25/trtran_network)

**trtran NetEngineer** là nền tảng học **Network Engineer từ con số 0 đến thực chiến** & luyện thi **Cisco CCNA 200-301**, tổng hợp từ giáo trình đại học mở hàng đầu (UC Berkeley CS168, Stanford CS144, MIT 6.033, UMass Kurose-Ross) và đặc tả chuẩn quốc tế IETF RFC / IEEE 802, kết hợp **16 bài học tương tác**, **13 bài Lab Cisco Packet Tracer**, **khu vực học Chứng chỉ CCNA qua video YouTube nổi tiếng** cùng **công cụ Subnetting / Cisco IOS CLI Simulator** ngay trên trình duyệt.

---

## Điểm nổi bật

- **Luyện thi Chứng chỉ Cisco CCNA 200-301 (`#/ccna`):**
  - Mạch bài giảng **đồng bộ 100% theo thứ tự thời gian từ Day 1 → Day 61** của chuỗi *Free CCNA 200-301 Complete Course* (**Jeremy's IT Lab** — 13 bài nối tiếp phủ đủ 6 Domain đề thi), kèm phần video bổ trợ xem thêm từ **NetworkChuck**.
  - Dưới mỗi video tích hợp sẵn **Tổng hợp lý thuyết trọng tâm**, **lệnh Cisco IOS mẫu**, **mẹo phòng thi CCNA**, **2 bài tập thực hành có lời giải chi tiết** và **trắc nghiệm chấm điểm ngay**.
- **Học lý thuyết kết hợp mô phỏng trực quan:** 16 bài giảng chuyên sâu có thuật ngữ bấm-để-xem, sơ đồ Walkthrough 4 bước, minh họa cấu trúc gói tin từng Byte/Bit, câu hỏi trắc nghiệm và ghi chú cá nhân cho từng bài.
- **13 bài Lab Cisco Packet Tracer từng bước:** Hướng dẫn từ cài đặt môi trường (`Lab 00`), bấm cáp, cấu hình Switch/VLAN/Trunk/STP đến OSPF, NAT, ACL và xử lý sự cố mạng thực tế.
- **Công cụ thực hành tích hợp sẵn:**
  - **Subnetting & VLSM Trainer:** Tính bước nhảy IPv4, phân tích bit Net/Host 32-bit trực quan và chia mạng con VLSM theo phòng ban.
  - **Cisco IOS CLI Simulator:** Luyện gõ lệnh chuyển mode (`>`, `#`, `(config)#`), cấu hình interface, VLAN, routing ngay trên trình duyệt.
  - **Bảng tra cứu lệnh & Từ điển A–Z:** Lọc nhanh câu lệnh Cisco IOS / Linux và thuật ngữ mạng cốt lõi.
- **Thư viện giáo trình (`#/sources`):** Tổng hợp link đọc miễn phí từ UC Berkeley, Stanford, MIT, UMass, UCLouvain và đặc tả IETF RFC / IEEE 802.
- **Tối ưu đa thiết bị & Giao diện NOC Workbench:** Hỗ trợ **NOC Obsidian Dark** (mặc định) & **Architectural RFC Blueprint Light**, đồng bộ toàn bộ UI bằng font **SF Pro Display** (giữ monospace cho CLI/code, fallback **Inter** & **JetBrains Mono**), thanh điều hướng đáy iOS (`mobile-bottom-nav`), bảng trượt ngang và form chống tự zoom trên iPhone Safari.
- **Gemini AI (Context-Aware + Vision + Auth):** Cửa sổ chatbot Gemini nổi tích hợp trực tiếp trên mọi trang, tự động đọc ngữ cảnh bài học, Lab Packet Tracer, video CCNA, Subnet Calculator và IOS CLI Sandbox hiện tại; hỗ trợ **đọc & phân tích hình ảnh** (`Ctrl+V` / tải ảnh / kéo-thả). Yêu cầu **đăng nhập tài khoản Supabase Auth** (chặn khách chưa đăng nhập), khóa `Origin` + rate-limit qua Cloudflare KV và phân tầng ưu tiên model cho tài khoản chủ sở hữu qua Cloudflare Pages Function (`/api/chat`).
- **Lưu tiến trình theo tài khoản:** Hỗ trợ chế độ Khách trên máy hoặc đăng ký / đăng nhập tài khoản qua **Supabase Auth** kèm đồng bộ tiến độ (`public.user_progress` với Row-Level Security).

---

## Nội dung 4 Module nền tảng & Lab Packet Tracer

| Module | Chủ đề chính | Thời lượng |
| :--- | :--- | :--- |
| **Module 1** | **Mạng Internet hoạt động thế nào?** — Đường đi gói tin, mô hình TCP/IP, địa chỉ IP nhị phân & chia mạng con CIDR/VLSM | 4 bài đọc + 2 Lab (`Lab 00 – Lab 01`) |
| **Module 2** | **Mạng nội bộ LAN chuyên nghiệp** — Hoạt động Switch, ARP tìm MAC, VLAN, Trunking 802.1Q, Router-on-a-Stick & chống lặp STP | 4 bài đọc + 5 Lab (`Lab 02 – Lab 06`) |
| **Module 3** | **Kết nối nhiều mạng với Router** — Định tuyến tĩnh, OSPF, TCP/UDP, DHCP, DNS & NAT/PAT | 4 bài đọc + 3 Lab (`Lab 07 – Lab 09`) |
| **Module 4** | **Bảo mật mạng, Wi-Fi / Cloud / NetDevOps & Xử lý sự cố** — ACL, Port Security, Firewall/VPN, BGP, Socket/VPC & quy trình debug 60 giây | 4 bài đọc + 3 Lab (`Lab 10 – Lab 12`) |

---

## Cấu trúc mã nguồn

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/               # Mẫu báo lỗi (bug_report.yml) & đề xuất tính năng
│   ├── PULL_REQUEST_TEMPLATE.md      # Checklist chuẩn khi tạo Pull Request
│   └── workflows/
│       └── ci.yml                    # CI tự động kiểm tra JS, CSS, assets & DOM IDs
├── css/
│   └── styles.css                    # Design system NOC Obsidian Dark / Blueprint Light, SF Pro Display & mobile UI
├── functions/
│   └── api/
│       └── chat.js                   # Cloudflare Pages Function gọi Gemini (JWT Auth, Origin lock, KV quota & VIP tier)
├── js/
│   ├── ai-tutor.js                   # Widget chatbot Gemini đọc ngữ cảnh bài học, Lab, CCNA, Tool & ảnh
│   ├── app.js                        # Router hash (#/...), Lesson/Lab player, CCNA Hub, Quiz & Auth modal
│   ├── auth.js                       # Quản lý phiên đăng nhập, Supabase Auth & đồng bộ tiến trình
│   ├── cloud-config.js               # Cấu hình kết nối Supabase (URL, Publishable Key, schema RLS)
│   ├── state.js                      # Quản lý trạng thái tiến độ học, CCNA XP, rank & xuất/nhập JSON
│   ├── data/
│   │   ├── ccna-200-301.js           # Dữ liệu 13 bài CCNA nối tiếp (Jeremy's IT Lab) + video bổ trợ, lý thuyết, bài tập
│   │   ├── phase1-foundations.js     # Nội dung Module 1
│   │   ├── phase2-switching.js       # Nội dung Module 2
│   │   ├── phase3-routing.js         # Nội dung Module 3
│   │   ├── phase4-security-modern.js # Nội dung Module 4
│   │   ├── packet-tracer-labs-1.js   # Lab 00 – Lab 06 (Cisco Packet Tracer)
│   │   ├── packet-tracer-labs-2.js   # Lab 07 – Lab 12 (Cisco Packet Tracer)
│   │   ├── academic-sources.js       # Thư viện giáo trình & IETF RFC gốc
│   │   └── cli-cheatsheet.js         # Bảng tra cứu lệnh & từ điển thuật ngữ
│   └── tools/
│       ├── subnet-trainer.js         # Công cụ tính IPv4 Subnetting & VLSM
│       └── ios-sandbox.js            # Trình giả lập Cisco IOS CLI
├── index.html                        # Entry point, SEO/OpenGraph & App Shell + Mobile Bottom Nav
├── CHANGELOG.md                      # Lịch sử phiên bản theo chuẩn Keep a Changelog
├── CONTRIBUTING.md                   # Quy trình nhánh Git & hướng dẫn đóng góp
├── LICENSE                           # Giấy phép MIT
└── start-app.bat                     # Mở nhanh ứng dụng offline trên Windows
```

---

## Quy trình Git & Chạy cục bộ

Dự án sử dụng kiến trúc **Zero-Build** (thuần HTML/CSS/JS, không cần bundler) với mô hình 2 nhánh chính:

- `main`: bản Production luôn ổn định tại **[https://trtran.pages.dev](https://trtran.pages.dev)**.
- `develop`: nhánh thử nghiệm tổng hợp tại **[https://develop.trtran.pages.dev](https://develop.trtran.pages.dev)**.
- Để chạy offline trên máy: clone repo và mở trực tiếp `index.html` (hoặc `start-app.bat` trên Windows).

Xem chi tiết quy trình đóng góp tại [CONTRIBUTING.md](./CONTRIBUTING.md), lịch sử thay đổi tại [CHANGELOG.md](./CHANGELOG.md) và giấy phép tại [LICENSE](./LICENSE).

---

## Nguồn học liệu & Giảng viên tham chiếu

- **Jeremy's IT Lab** — *Free CCNA 200-301 Complete Course* (YouTube)
- **NetworkChuck** — *FREE CCNA 200-301 & You SUCK at Subnetting* (YouTube)
- **UC Berkeley CS168** — *Introduction to the Internet*
- **Stanford CS144** — *Introduction to Computer Networking*
- **MIT 6.033** — *Computer System Engineering*
- **UMass Amherst (Kurose & Ross)** — *Computer Networking: A Top-Down Approach*
- **Computer Networks: A Systems Approach** (`book.systemsapproach.org`)
- **An Introduction to Computer Networks** — Loyola University Chicago (`intronetworks.cs.luc.edu`)
- **UCLouvain CNP3** (`computer-networking.info`) & **Beej's Guide to Network Programming**
- **Chuẩn IETF RFC & IEEE 802:** RFC 791, RFC 826, RFC 1918, RFC 2131, RFC 2328, RFC 3022, RFC 4271, RFC 4301, RFC 8200, RFC 9293, IEEE 802.1Q / 802.1w / 802.1AX
