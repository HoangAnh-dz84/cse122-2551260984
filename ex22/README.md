# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu bài tập

Bài thực hành số 22 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang minh họa nút gạt chuyển đổi **Chế độ Sáng / Tối (Light / Dark Mode)** mượt mà bằng biến CSS và JavaScript, có lưu lựa chọn của người dùng qua `localStorage`.

## Minh họa giao diện

![Minh họa giao diện Bài 22](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `main`, `article`, `footer`, `button`, `h1`, `h2`, `p`, `code`, `span`, `div`), nút gạt chuẩn trợ năng với `role="switch"`, `aria-checked` và vùng thông báo `role="status"` / `aria-live="polite"`.
- **CSS3**: Khai báo bảng màu trong `:root` và ghi đè bằng class `body.toi`, chuyển màu mượt với `transition`, nút gạt dùng `transform: translateX(32px)`, responsive `@media (max-width: 480px)`, `prefers-reduced-motion: reduce` và `@media print`.
- **JavaScript (ES6+)**: Bật/tắt class `.toi` trên `<body>`, đồng bộ `data-theme`, `aria-checked`, `title` và văn bản trạng thái, lưu/đọc lựa chọn giao diện an toàn bằng `localStorage` (bọc `try`/`catch`).

## Cấu trúc thư mục

```text
ex22/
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
2. Mở trực tiếp tệp `ex22/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex22/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
