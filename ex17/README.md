# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript

## Giới thiệu bài tập

Bài thực hành số 17 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng biểu mẫu **Đăng ký tài khoản** tích hợp kiểm tra dữ liệu phía client theo thời gian thực (họ tên, email đúng định dạng, mật khẩu tối thiểu 6 ký tự và xác nhận mật khẩu trùng khớp) với phản hồi trực quan ngay dưới từng ô nhập.

## Minh họa giao diện

![Minh họa giao diện Bài 17](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Biểu mẫu với thuộc tính `novalidate` để dùng logic kiểm tra riêng (`main`, `header`, `form`, `label`, `input`, `button`, `h1`, `p`, `div`), gắn `aria-describedby`, `aria-invalid`, `role="status"` và `aria-live="polite"`.
- **CSS3**: Biến CSS `:root`, trạng thái hợp lệ/lỗi rõ nét (`.is-valid` / `.is-invalid`), responsive `@media (max-width: 480px)` và hỗ trợ chế độ tối `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Kiểm tra từng trường bằng regex email (`EMAIL_REGEX`) và hàm kiểm tra riêng (`validateFullName`, `validateEmail`, `validatePassword`, `validateConfirmPassword`), tự động kiểm tra lại ô xác nhận khi người dùng sửa mật khẩu và chặn gửi khi còn lỗi.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── js/
    └── script.js
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex17/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex17/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
