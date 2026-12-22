# Bài 19: Mũi Né – Huyền bí và quyến rũ

## Giới thiệu bài tập

Bài thực hành số 19 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang giới thiệu địa danh **Mũi Né (Bình Thuận)** theo bố cục 2 cột gồm ảnh đồi cát có chú thích bên trái, tiêu đề vàng đổ bóng và hộp văn bản viền nét đứt nhấn mạnh từ khóa địa danh bên phải.

## Minh họa giao diện

![Minh họa giao diện Bài 19](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`main`, `article`, `figure`, `figcaption`, `section`, `h1`, `p`, `strong`, `img`, `div`), gắn `aria-labelledby`, `loading="lazy"` và `decoding="async"`.
- **CSS3**: Biến CSS `:root`, CSS Grid 2 cột (`300px 1fr`), `text-shadow` nhiều lớp cho tiêu đề vàng, viền `2px dashed` cho hộp nội dung, responsive tại `≤ 900px` và `≤ 720px`, hỗ trợ `prefers-reduced-motion`, `prefers-color-scheme: dark` và `@media print`.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex19/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex19/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
