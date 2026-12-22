# Bài 23: Thư viện ảnh — Hiệu ứng Hover

## Giới thiệu bài tập

Bài thực hành số 23 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng thư viện 6 ảnh danh thắng Việt Nam với hiệu ứng **phóng to khi rê chuột (Hover Zoom)** và lớp phủ gradient hiển thị chú thích mượt mà, hỗ trợ cả điều hướng bàn phím.

## Minh họa giao diện

![Minh họa giao diện Bài 23](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `main`, `figure`, `figcaption`, `h1`, `p`, `img`, `div`), gắn `tabindex="0"` để focus bằng bàn phím cùng `loading="lazy"` và `decoding="async"`.
- **CSS3**: Biến CSS `:root`, CSS Grid 3 cột → 2 cột (`≤ 768px`) → 1 cột (`≤ 480px`), `transform: scale(1.12)` bên trong `overflow: hidden` + `isolation: isolate`, lớp phủ `linear-gradient`, viền `:focus-visible`, hỗ trợ `prefers-reduced-motion`, `prefers-color-scheme: dark` và `@media print`.

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex23/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex23/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
