# Bài 05: Công ty Hoa tươi Nhân Ái

## Giới thiệu bài tập

Bài thực hành số 05 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang giới thiệu doanh nghiệp **Công ty Hoa tươi Nhân Ái** gồm bố cục 2 cột với ảnh hoa trang trí bên trái và thông tin giới thiệu, liên hệ dạng danh sách có ký hiệu đầu dòng khác nhau bên phải.

![Hoa hồng trang trí](images/Rose.gif)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa và danh sách (`main`, `section`, `h1`, `h2`, `ul`, `li`, `p`, `img`, `div`), phân biệt hai danh sách qua class `.ds-vuong` và `.ds-tron`.
- **CSS3**: Bố cục 2 cột bằng CSS Grid (`grid-template-columns: 220px 1fr`), nhãn đề mục `inline-block` nền hồng nhạt `#FFC0CB`, tùy biến `list-style-type: square` và `circle`, responsive `@media (max-width: 700px)` gộp thành 1 cột dọc.

## Cấu trúc thư mục

```text
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Rose.gif
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex05/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex05/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
