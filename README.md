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

**trtran NetEngineer** là nền tảng học **Network Engineer từ con số 0 đến thực chiến**, tổng hợp và Việt hóa trực tiếp từ giáo trình đại học mở (UC Berkeley CS168, Stanford CS144, MIT 6.033, UMass Kurose-Ross) & đặc tả chuẩn IETF RFC / IEEE 802, kết hợp **16 bài học tương tác**, **13 bài Lab Cisco Packet Tracer**, **công cụ tính Subnet / mô phỏng Cisco IOS CLI** ngay trên trình duyệt và **lộ trình 135 tín chỉ ngành Khoa học máy tính (`CN8`, `QH-2025`) UET-VNU**.

---

## Điểm nổi bật

- **Học lý thuyết kết hợp mô phỏng trực quan:** 16 bài giảng chuyên sâu có thuật ngữ bấm-để-xem, sơ đồ Walkthrough 4 bước, minh họa cấu trúc gói tin từng Byte/Bit, câu hỏi trắc nghiệm kiểm tra kiến thức và ghi chú cá nhân cho từng bài.
- **13 bài Lab Cisco Packet Tracer từng bước:** Hướng dẫn từ cài đặt môi trường (`Lab 00`), bấm cáp, cấu hình Switch/VLAN/Trunk/STP đến OSPF, NAT, ACL và xử lý sự cố mạng thực tế.
- **Công cụ thực hành tích hợp sẵn:**
  - **Subnetting & VLSM Trainer:** Tính bước nhảy IPv4, phân tích bit Net/Host 32-bit trực quan và chia mạng con VLSM theo phòng ban.
  - **Cisco IOS CLI Simulator:** Luyện gõ lệnh chuyển mode (`>`, `#`, `(config)#`), cấu hình interface, VLAN, routing ngay trên trình duyệt.
  - **Bảng tra cứu lệnh & Từ điển A–Z:** Lọc nhanh câu lệnh Cisco IOS / Linux và thuật ngữ mạng cốt lõi.
- **Tối ưu đa thiết bị & Font SF Pro:** Hỗ trợ Light / Dark mode, sử dụng hệ font **SF Pro Display / SF Pro Text** (fallback **Inter** & **JetBrains Mono**), thanh điều hướng đáy kiểu iOS (`mobile-bottom-nav`), bảng trượt ngang và form chống tự zoom trên iPhone Safari.
- **Lưu tiến trình theo tài khoản:** Hỗ trợ chế độ Khách trên máy hoặc đăng ký / đăng nhập tài khoản qua **Supabase Auth** kèm đồng bộ tiến độ (`public.user_progress` với Row-Level Security).

---

## Nội dung 4 Module đào tạo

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
│   └── styles.css                    # Design system (Light/Dark, SF Pro Display/Text, responsive mobile)
├── js/
│   ├── app.js                        # Router hash (#/...), Lesson/Lab player, Quiz, Search & Auth modal
│   ├── auth.js                       # Quản lý phiên đăng nhập, Supabase Auth & đồng bộ tiến trình
│   ├── cloud-config.js               # Cấu hình kết nối Supabase (URL, Publishable Key, schema RLS)
│   ├── state.js                      # Quản lý trạng thái tiến độ học, XP, rank & xuất/nhập JSON
│   ├── data/                         # Nội dung Module 1–4, 13 Lab PT, lộ trình CN8, RFC & CLI cheatsheet
│   └── tools/                        # Subnetting/VLSM Trainer & Cisco IOS CLI Simulator
├── index.html                        # Entry point, SEO/OpenGraph & App Shell + Mobile Bottom Nav
├── CHANGELOG.md                      # Lịch sử phiên bản theo chuẩn Keep a Changelog
├── CONTRIBUTING.md                   # Quy trình nhánh Git & hướng dẫn đóng góp
├── LICENSE                           # Giấy phép MIT
└── start-app.bat                     # Mở nhanh ứng dụng offline trên Windows
```

---

## Quy trình Git & Đóng góp

Dự án tổ chức theo mô hình 2 nhánh chính:

- `main`: bản Production luôn ổn định tại [trtran.pages.dev](https://trtran.pages.dev).
- `develop`: nhánh thử nghiệm tổng hợp tại [develop.trtran.pages.dev](https://develop.trtran.pages.dev).
- Mọi tính năng mới (`feat/...`) hoặc sửa lỗi (`fix/...`) đều mở Pull Request vào `develop` và phải vượt qua CI check (`.github/workflows/ci.yml`).

Xem chi tiết tại [CONTRIBUTING.md](./CONTRIBUTING.md), theo dõi thay đổi tại [CHANGELOG.md](./CHANGELOG.md) và điều khoản sử dụng tại [LICENSE](./LICENSE).

---

## Chạy cục bộ & Triển khai

Ứng dụng được xây dựng theo kiến trúc **Zero-Build** (thuần HTML/CSS/JS, không cần Node.js hay bundler):

- **Xem bản trực tuyến:** Mở **[https://trtran.pages.dev](https://trtran.pages.dev)** (tự động build & cập nhật qua **Cloudflare Pages** mỗi khi push code lên nhánh `main`).
- **Chạy offline trên máy:**
  ```bash
  git clone https://github.com/trtran-25/trtran_network.git
  cd trtran_network
  ```
  Sau đó mở trực tiếp `index.html` trên trình duyệt (hoặc chạy `start-app.bat` trên Windows).

---

## Nguồn học liệu tham chiếu

- **UC Berkeley CS168** — *Introduction to the Internet*
- **Stanford CS144** — *Introduction to Computer Networking*
- **MIT 6.033** — *Computer System Engineering*
- **UMass Amherst (Kurose & Ross)** — *Computer Networking: A Top-Down Approach*
- **Computer Networks: A Systems Approach** (`book.systemsapproach.org`)
- **An Introduction to Computer Networks** — Loyola University Chicago (`intronetworks.cs.luc.edu`)
- **UCLouvain CNP3** (`computer-networking.info`) & **Beej's Guide to Network Programming**
- **Chuẩn IETF RFC & IEEE 802:** RFC 791, RFC 826, RFC 1918, RFC 2131, RFC 2328, RFC 3022, RFC 4271, RFC 4301, RFC 8200, RFC 9293, IEEE 802.1Q / 802.1w / 802.1AX
