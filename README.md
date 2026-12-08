# UET NetEng Academy — Học Network Engineer Từ Con Số 0 (Chuẩn UET-VNU CN8 QH-2025)

Ứng dụng web học **Network Engineer** từ con số 0 (chưa biết gì) đến thực chiến hạ tầng doanh nghiệp, tích hợp lý thuyết trực quan, **13 bài Lab hướng dẫn từng bước trên Cisco Packet Tracer**, công cụ thực hành ngay trên trình duyệt và lộ trình học 8 học kỳ + tư vấn môn tự chọn bám sát khung đào tạo **Khóa QH-2025, ngành Khoa học máy tính (mã xét tuyển CN8, mã ngành 7480101 — 135 tín chỉ)** của **Trường Đại học Công nghệ – ĐHQGHN (UET - VNU)**.

---

## ✨ Tính năng nổi bật

1. **16 Bài Lý Thuyết Từ Con Số 0 đến Chuyên sâu (4 Phases):**
   - Giải thích bằng ví dụ đời thường (Analogies), sơ đồ SVG trực quan, bảng so sánh, lệnh minh họa và **Quiz tự chấm điểm** cuối mỗi bài.
   - Bổ sung góc nhìn đặc biệt dành cho sinh viên CN8 UET: kết nối Mạng máy tính với Python NetDevOps (`UET.COM1050`), Linux Networking (`UET.IS2100`), Cấu trúc thuật toán định tuyến (`UET.CS1058`), Cloud VPC (`UET.CN3134`).
2. **13 Bài Lab Thực Hành Cisco Packet Tracer (Lab 0 → Lab 12 Capstone):**
   - **Lab 0:** Hướng dẫn cài đặt Packet Tracer chính chủ miễn phí & làm quen giao diện, cáp mạng, Simulation Mode.
   - **Lab 1–6:** Mạng LAN & ARP, SSH bảo mật, VLAN, 802.1Q Trunking (Native VLAN 99), Inter-VLAN Routing (Router-on-a-Stick & Layer 3 Switch SVI), Rapid-PVST+ & LACP EtherChannel.
   - **Lab 7–12:** Static/Floating Static Route, OSPF Area 0, DHCP tập trung + `ip helper-address` + DNS/Web, Extended Named ACL + Port Security, PAT (NAT Overload) + Static Port Forwarding, và **Đồ án Campus Doanh nghiệp Tổng hợp**.
   - Từng bài Lab đều có Sơ đồ Topology SVG, Bảng đi dây, Bảng IP, Checklist tích hoàn thành từng bước, nút Copy nhanh toàn bộ lệnh IOS và hướng dẫn sửa lỗi (Troubleshooting).
3. **Bộ Công Cụ Tương Tác Trực Tiếp trên Trình Duyệt:**
   - **Visual Subnetting & VLSM Trainer:** Giải thích từng bước bằng phương pháp *"Bước nhảy (Magic Number)"*, trực quan 32-bit nhị phân, tự quy hoạch bảng VLSM cho nhiều phòng ban và luyện tập tự chấm điểm (`+20 XP`).
   - **Cisco IOS CLI Sandbox:** Terminal ảo giả lập `SW1` (Switch 2960) & `R1` (Router 2911) với 5 thử thách tự động chấm điểm (`+80 XP`).
   - **Bảng Tra Cứu Lệnh & Từ Điển A–Z:** Tìm kiếm nhanh hàng chục lệnh Cisco IOS, Windows và Linux (`ip`, `ss`, `tcpdump`, `dig`) cùng thuật ngữ mạng.
4. **Lộ Trình UET-VNU CN8 (QH-2025) & Bộ Tư Vấn Chọn 36 Tín Chỉ Tự Chọn:**
   - Phân tích chiến lược biến nền tảng Khoa học máy tính (`CN8`) thành Kỹ sư Mạng / Cloud / NetDevOps thu nhập cao.
   - Theo dõi tiến độ 8 học kỳ (HK1 → HK8) song hành cùng từng giai đoạn trong App và lộ trình thi chứng chỉ quốc tế **CCNA 200-301**.
   - Bộ lập kế hoạch tự chọn tương tác (có 3 Preset gợi ý 1-click) cho **Cơ sở ngành (3 TC)**, **Cốt lõi ngành (30 TC)** và **Bổ trợ/Liên ngành (3 TC)**.

---

## 💻 Cách chạy ngay trên máy (Không cần cài Node.js hay Python)

App được viết bằng **HTML5 + CSS3 + Vanilla JavaScript** chuẩn (dùng hash routing và `<script defer>`), mở trực tiếp không gặp lỗi CORS:

- **Cách 1:** Bấm đúp vào file `start-app.bat` (Windows).
- **Cách 2:** Bấm đúp trực tiếp vào file `index.html` để mở bằng Chrome / Edge.

Tiến độ học tập được tự động lưu vào `localStorage`, đồng thời bạn có thể bấm nút **💾 Tiến độ** trên góc phải để xuất/nhập file `.json` sao lưu hoặc đồng bộ sang thiết bị khác.

---

## 🚀 Hướng dẫn Đẩy lên GitHub & Deploy thành Web Miễn Phí

### 1. Đẩy mã nguồn lên GitHub
Thư mục đã được khởi tạo sẵn Git với nhánh `main`. Bạn chỉ cần tạo 1 Repository trống mới trên GitHub và chạy:

```bash
git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/uet-neteng-roadmap.git
git push -u origin main
```

### 2. Deploy miễn phí lên GitHub Pages
Dự án đã có sẵn file `.nojekyll` và workflow tự động tại `.github/workflows/deploy.yml`.
1. Vào Repository trên GitHub → chọn **Settings** → **Pages**.
2. Tại mục **Source**, chọn **GitHub Actions** (hoặc chọn **Deploy from a branch** → nhánh `main` / `/ (root)`).
3. Chờ ~30 giây để nhận đường link website: `https://<TEN_GITHUB_CUA_BAN>.github.io/uet-neteng-roadmap/`.

### 3. Deploy lên Vercel hoặc Netlify
- Dự án đã tích hợp sẵn `vercel.json` và `netlify.toml`. Chỉ cần kết nối GitHub repo vào Vercel hoặc Netlify và bấm **Deploy** (không cần cấu hình lệnh Build).
