# Bài 13: Đồng hồ số điện tử thời gian thực

## Giới thiệu bài tập

Bài thực hành số 13 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế đồng hồ số điện tử thời gian thực hiển thị theo định dạng `hh:mm:ss` bằng bộ ảnh GIF chữ số trên nền đen, kèm hiệu ứng dấu hai chấm nhấp nháy và khung lời chào theo buổi trong ngày.

## Minh họa giao diện

![Minh họa giao diện Bài 13](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`main`, `section`, `img`, `p`, `div`), khai báo `width`/`height` cho ảnh GIF và `aria-live="polite"` cho lời chào.
- **CSS3**: Biến CSS `:root`, Flexbox căn giữa, `image-rendering: pixelated` giữ độ sắc nét cho chữ số GIF, `@keyframes blink` nhấp nháy dấu hai chấm, responsive `@media (max-width: 480px)`, `prefers-reduced-motion: reduce` và `prefers-color-scheme: dark`.
- **JavaScript (ES6+)**: Lấy giờ/phút/giây từ đối tượng `Date`, tách chữ số hàng chục/hàng đơn vị để đổi thuộc tính `src` và `alt` ảnh GIF tương ứng, cập nhật mỗi giây bằng `setInterval(updateClock, 1000)`.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 00.gif
│   ├── 01.gif
│   ├── 02.gif
│   ├── 03.gif
│   ├── 04.gif
│   ├── 05.gif
│   ├── 06.gif
│   ├── 07.gif
│   ├── 08.gif
│   ├── 09.gif
│   ├── haicham.gif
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
2. Mở trực tiếp tệp `ex13/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex13/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
