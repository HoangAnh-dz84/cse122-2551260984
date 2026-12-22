# Bài 26: Biểu mẫu đăng ký CLB Lập trình Web

## Giới thiệu bài tập

Bài thực hành số 26 học phần **Nền tảng Phát triển Web (CSE122)** — hoàn thiện biểu mẫu đăng ký câu lạc bộ sử dụng **Bootstrap 5.3.3**, kiểm tra tính hợp lệ phía client, hiển thị thông báo tóm tắt kết quả an toàn (chống XSS) và tự động hỗ trợ chế độ tối theo hệ thống.

## Công nghệ sử dụng

- **Bootstrap 5.3.3 (CDN, kèm SRI integrity)**: Lưới biểu mẫu `row g-3`, lớp `.needs-validation` / `.was-validated`, `.invalid-feedback` và hộp thông báo `.alert.alert-success`.
- **HTML5**: Thẻ ngữ nghĩa và biểu mẫu (`main`, `article`, `header`, `form`, `fieldset`, `legend`, `label`, `input`, `select`/`option`, `textarea`, `button`, `h1`, `p`, `div`), vùng thông báo `role="alert"` và `aria-live="polite"`.
- **CSS3**: Biến CSS `:root`, tự chuyển giao diện tối qua `@media (prefers-color-scheme: dark)` và viền `:focus-visible` rõ nét.
- **JavaScript (ES6+)**: Cắt khoảng trắng (`trim()`), chặn gửi mặc định khi chưa hợp lệ và focus vào trường lỗi đầu tiên, mã hóa ký tự đặc biệt bằng `escapeHtml()` phòng tránh XSS, và xóa cảnh báo cũ khi `reset`.

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex26/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex26/`.

> Lưu ý: Cần kết nối Internet để tải Bootstrap 5.3.3 từ CDN.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
