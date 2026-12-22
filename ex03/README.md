# Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới

## Giới thiệu bài tập

Bài thực hành số 03 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế bài viết giới thiệu danh thắng **Vịnh Hạ Long** với đoạn mở đầu (sapo) nổi bật, chữ cái đầu đoạn phóng lớn (drop cap) và ảnh minh họa đặt lệch phải.

![Vịnh Hạ Long](images/vinh-ha-long.jpg)

## Công nghệ sử dụng

- **HTML5**: Cấu trúc bài viết ngữ nghĩa (`article`, `h1`, `p`, `img`), phân tách đoạn sapo (`.sapo`) và các đoạn thân bài (`.than-bai`).
- **CSS3**: Nền trang xanh biển chuyển sắc (`linear-gradient(180deg, #7ec8e3, #0a5c8a)`), pseudo-element `p.than-bai::first-letter` tạo hiệu ứng chữ rơi cao `3rem`, bố cục ảnh nổi `float: right` kèm clearfix `::after` và breakpoint `max-width: 600px` cho màn hình nhỏ.

## Cấu trúc thư mục

```text
ex03/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex03/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex03/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
