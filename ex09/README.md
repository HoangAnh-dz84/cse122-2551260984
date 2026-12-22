# Bài 09: CV Online – Nguyễn Văn An

## Giới thiệu bài tập

Bài thực hành số 09 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng mẫu hồ sơ cá nhân (CV) gọn gàng gồm cột thông tin liên hệ nền xanh gradient bên trái và cột nội dung học vấn, kỹ năng, liên kết bên phải.

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`article`, `aside`, `section`, `h1`, `h2`, `ul`, `li`, `p`, `a`, `span`, `div`), phân cấp tiêu đề chuẩn `<h1>` → `<h2>` và gắn `aria-hidden="true"` cho biểu tượng trang trí.
- **CSS3**: CSS Grid 2 cột (`280px 1fr`) tự xếp dọc khi màn hình `≤ 720px`, avatar chữ viết tắt bo tròn (`border-radius: 50%`) căn giữa bằng Flexbox và danh sách kỹ năng dạng pill (`flex-wrap: wrap`, `border-radius: 999px`).

## Cấu trúc thư mục

```text
ex09/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex09/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex09/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
