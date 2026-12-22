# Bài 04: Đà Nẵng – Thành phố đáng sống

## Giới thiệu bài tập

Bài thực hành số 04 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang bài viết du lịch giới thiệu thành phố **Đà Nẵng** với tiêu đề chính kèm dòng phụ đề, ảnh banner toàn cảnh thành phố, chữ cái đầu phóng lớn và dải tiêu đề phụ căn phải giới thiệu Cầu Rồng – sông Hàn.

![Đà Nẵng – Thành phố đáng sống](images/da-nang.jpg)

## Công nghệ sử dụng

- **HTML5**: Cấu trúc bài viết ngữ nghĩa (`main`, `h1`, `span`, `h2`, `p`, `strong`, `img`).
- **CSS3**: Ảnh banner bo góc cắt khung gọn gàng nhờ `object-fit: cover` và `max-height: 280px`, chữ cái đầu đoạn dùng `::first-letter` màu đỏ `#C62828`, thanh tiêu đề phụ `<h2>` nền xanh `#1565C0` căn phải và responsive dưới `600px`.

## Lưu ý kỹ thuật

Thư mục ảnh đã được chuẩn hóa về chữ thường `images/` để khớp với `src="images/da-nang.jpg"` trên các hệ điều hành phân biệt hoa/thường (Linux, GitHub Pages).

## Cấu trúc thư mục

```text
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex04/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex04/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
