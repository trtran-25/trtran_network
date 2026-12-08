# Hướng dẫn Đóng góp (Contributing Guide)

Cảm ơn bạn đã quan tâm và muốn đóng góp cho **trtran NetEngineer**! Dự án sử dụng kiến trúc **Zero-Build** (thuần HTML/CSS/JS), giúp bất kỳ ai cũng có thể sửa code và kiểm tra ngay không cần cài bundler.

---

## 1. Quy trình nhánh Git (Git Workflow)

- **`main`** — Nhánh Production ổn định, tự động deploy ra **[https://trtran.pages.dev](https://trtran.pages.dev)**. Không push trực tiếp lên `main` cho các thay đổi lớn.
- **`develop`** — Nhánh Staging / Kiểm thử, tự động deploy bản preview tại **[https://develop.trtran.pages.dev](https://develop.trtran.pages.dev)**.
- **`feat/<ten-tinh-nang>`** / **`fix/<ten-loi>`** — Nhánh làm việc ngắn hạn tách ra từ `develop`.

```bash
# 1. Lấy code mới nhất từ nhánh develop
git checkout develop
git pull origin develop

# 2. Tạo nhánh mới cho tính năng hoặc bản sửa lỗi
git checkout -b feat/ten-tinh-nang

# 3. Commit theo chuẩn Conventional Commits
git commit -m "feat(labs): add VLAN troubleshooting walkthrough"

# 4. Đẩy nhánh lên GitHub và tạo Pull Request vào develop
git push -u origin feat/ten-tinh-nang
```

### Quy ước tên commit (Conventional Commits)
- `feat(...)`: thêm bài học, bài lab hoặc tính năng UI/công cụ mới.
- `fix(...)`: sửa lỗi logic, xác thực, hiển thị hoặc nội dung kỹ thuật.
- `style(...)`: chỉnh CSS / giao diện không đổi logic.
- `docs(...)`: cập nhật `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`.
- `chore(...)`: cập nhật CI, workflow, cấu hình dự án.

---

## 2. Chạy và kiểm tra cục bộ

1. Mở trực tiếp `index.html` trên trình duyệt (hoặc chạy `start-app.bat` trên Windows).
2. Kiểm tra nhanh trên giao diện:
   - Không có lỗi đỏ trong DevTools Console.
   - Kiểm tra cả **Light / Dark mode** và khung màn hình điện thoại (`<= 430px`).
   - Toàn bộ file JS giữ dạng classic `<script defer>` (không dùng `import`/`export` ES module để vẫn mở được qua `file://`).
3. Khi tạo Pull Request về `develop` hoặc `main`, GitHub Actions CI (`.github/workflows/ci.yml`) sẽ tự động chạy kiểm tra cú pháp JS, ngoặc CSS, đường dẫn file cục bộ và DOM IDs.
