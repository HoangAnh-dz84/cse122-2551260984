# Bài 02: Quảng cáo tour du lịch "Hành trình Trung Hoa"

## Giới thiệu bài tập

Bài thực hành số 02 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng khung banner giới thiệu tour du lịch **Hành trình Trung Hoa** với nền chuyển sắc vàng đồng, chữ trắng dễ đọc và ảnh minh họa Vạn Lý Trường Thành nằm nổi bên phải đoạn văn.

![Vạn Lý Trường Thành](images/greatwall.jpg)

## Công nghệ sử dụng

- **HTML5**: Cấu trúc khung quảng cáo bằng thẻ ngữ nghĩa (`article`, `h1`, `p`, `img`) kèm thuộc tính `alt` mô tả đầy đủ.
- **CSS3**: Nền `linear-gradient(160deg, #C9A227, #A8861B)` kết hợp `box-shadow`, kỹ thuật `float: right` cho ảnh kèm clearfix `::after`, căn đều hai lề (`text-align: justify`), `text-shadow` cho tiêu đề và responsive `@media (max-width: 600px)` bỏ `float` để đưa ảnh lên giữa.

## Cấu trúc thư mục

```text
ex02/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── greatwall.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex02/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex02/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
