# UET NetEng Academy v2 — Học Network Engineer Chuẩn Đại Học Mở & Thực Chiến Cisco

Ứng dụng web học **Network Engineer từ con số 0 đến thực chiến**, xây dựng trực tiếp từ các giáo trình đại học mở & đặc tả chuẩn quốc tế IETF RFC / IEEE 802, kết hợp **13 bài Lab hướng dẫn từng bước trên Cisco Packet Tracer**, công cụ **Subnetting / IOS CLI Simulator** ngay trên trình duyệt, hệ thống **Nhận diện User & Đồng bộ tiến trình lên Cloud (Supabase)** và lộ trình 135 tín chỉ khóa **QH-2025 ngành Khoa học máy tính (`CN8`, `7480101`)** của **UET-VNU**.

---

## ✨ Điểm mới ở Phiên bản v2

1. **Giao diện EdTech tinh tế & dễ đọc (Light / Dark Mode):**
   - Thiết kế lại toàn bộ bảng màu dịu mắt (`Be Vietnam Pro` + `JetBrains Mono`), thanh điều hướng sáng nhẹ, cột đọc bài chuẩn rộng ~790px đi kèm **Thanh Mục lục & Nguồn gốc dính bên phải (Sticky TOC Rail)** và sơ đồ vector chuẩn thiết bị mạng.
2. **16 Bài Lý thuyết Dựa trên Nguồn Học liệu Mở Đại học & RFC Gốc:**
   - **UMass Amherst (GS. Kurose & Ross):** `gaia.cs.umass.edu/kurose_ross` (tài liệu tham chiếu gốc của môn `UET.CN2042`).
   - **Computer Networks: A Systems Approach** (`book.systemsapproach.org`, CC BY 4.0).
   - **An Introduction to Computer Networks** — ĐH Loyola Chicago (`intronetworks.cs.luc.edu`).
   - **UCLouvain CNP3** (`computer-networking.info`, CC BY-SA).
   - **Beej's Guide to Network Programming** (`beej.us/guide/bgnet/`, CC0) + **IETF RFC 791 / 826 / 1918 / 2131 / 2328 / 3022 / 4271 / 4301 / 8200 / 9293** & **IEEE 802.1Q / 802.1w / 802.1AX**.
   - Mỗi bài học đều trích dẫn nguyên văn + dịch chuẩn xác từ nguồn học thuật, minh họa **Cấu trúc Header gói tin từng Byte/Bit** và phần giải nghĩa thân thiện cho người mới bắt đầu.
3. **Nhận diện User & Lưu/Đồng bộ Tiến trình Đa thiết bị (Web-Ready Auth):**
   - **Chạy ngay không cần server:** Đăng ký / Đăng nhập tách biệt dữ liệu theo từng user trên trình duyệt (mã hóa SHA-256 + Salt chạy cả qua `file://`), tự động gộp tiến trình từ chế độ Khách, và tạo **Mã đồng bộ nhanh (`UETNE2:...`)** để chuyển giữa các máy.
   - **Sẵn sàng Cloud khi Deploy Web:** Tích hợp sẵn adapter **Supabase Auth + PostgreSQL Row-Level Security (RLS)** trong `js/cloud-config.js` & `js/auth.js`. Chỉ cần dán `SUPABASE_URL` + `SUPABASE_ANON_KEY` và chạy đoạn SQL trong mục **Deploy GitHub & Cloud** để mọi user đăng nhập và đồng bộ tiến trình tự động qua Internet.

---

## 💻 Chạy ngay trên máy hoặc Deploy miễn phí

- **Chạy offline trên Windows:** Bấm đúp [start-app.bat](./start-app.bat) hoặc [index.html](./index.html).
- **Deploy GitHub Pages / Vercel / Netlify:** Push repo lên GitHub (`git push -u origin main`) và bật **Settings → Pages → Source: GitHub Actions** (đã có sẵn `.nojekyll`, `.github/workflows/deploy.yml`, `vercel.json`, `netlify.toml`).
