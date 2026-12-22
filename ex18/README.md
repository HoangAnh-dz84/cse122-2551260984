# Bài 18: Bông điên điển – Món ngon mùa nước nổi

## Giới thiệu bài tập

Bài thực hành số 18 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế bài viết ẩm thực **Bông điên điển – Món ngon mùa nước nổi** kết hợp bố cục nội dung 2 cột có chữ rơi (drop cap), ảnh minh họa kèm chú thích và khung phụ lục liệt kê 7 đặc sản miền Nam.

## Minh họa giao diện

![Minh họa giao diện Bài 18](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `main`, `article`, `figure`, `figcaption`, `aside`, `h1`, `h2`, `span`, `p`, `ul`, `li`, `img`, `div`), gắn `aria-labelledby`, `loading="lazy"` và `decoding="async"`.
- **CSS3**: Biến CSS `:root`, CSS Grid 2 cột (`2fr 1fr`), drop cap bằng `::first-letter`, danh sách 2 cột bằng CSS Multi-column (`columns: 2`), responsive (`≤ 768px`, `≤ 640px`), `prefers-color-scheme: dark` và định dạng in ấn `@media print`.

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex18/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex18/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
