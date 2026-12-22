# Bài 14: 6 kỳ quan thiên nhiên Việt Nam

## Giới thiệu bài tập

Bài thực hành số 14 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang trưng bày **6 kỳ quan thiên nhiên Việt Nam** dạng lưới thẻ (card) được kết xuất động từ mảng dữ liệu bằng JavaScript, kèm nội dung dự phòng trong `<noscript>` khi trình duyệt tắt JS.

## Minh họa giao diện

![Minh họa giao diện Bài 14](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `main`, `section`, `article`, `h1`, `h2`, `p`, `img`, `noscript`, `div`) có sẵn dữ liệu dự phòng khi không chạy JavaScript.
- **CSS3**: Biến CSS `:root`, CSS Grid responsive (3 cột → 2 cột ở `≤ 768px` → 1 cột ở `≤ 480px`), `object-fit: cover`, hiệu ứng nâng thẻ khi `:hover`, hỗ trợ `prefers-color-scheme: dark`.
- **JavaScript (ES6+)**: Tạo phần tử DOM an toàn (`document.createElement`, `textContent`) từ mảng `wonders`, gộp bằng `DocumentFragment` để tối ưu hiệu năng vẽ lại và gắn `loading="lazy"` cho ảnh.

## Cấu trúc thư mục

```text
ex14/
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
└── js/
    └── script.js
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex14/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex14/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
