# Bài 01: Trang thơ "Bốn mùa"

## Giới thiệu bài tập

Bài thực hành số 01 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang trình bày bài thơ **Bốn mùa** gồm 3 khổ thơ ngắn trên nền giấy kem dịu mắt, căn giữa màn hình và phân tách từng khổ rõ ràng.

## Công nghệ sử dụng

- **HTML5**: Cấu trúc trang thơ ngữ nghĩa (`article`, `h1`, `p`, `br`, `hr`).
- **CSS3**: Khai báo bảng màu bằng biến CSS trong `:root` (`--poem-background`, `--title-background`, `--blue-text`, `--red-text`), căn giữa khung thơ theo cả hai chiều bằng Flexbox (`min-height: 100vh`), font serif (`Times New Roman`), in nghiêng nội dung thơ và đường kẻ ngang `<hr>` màu xanh dài 55%.

## Cấu trúc thư mục

```text
ex01/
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
2. Mở trực tiếp tệp `ex01/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex01/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
