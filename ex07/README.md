# Bài 07: Chương trình khuyến mãi dầu gội Double Rich

## Giới thiệu bài tập

Bài thực hành số 07 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế tờ rơi thông tin khuyến mãi **Double Rich** chia đôi rõ ràng giữa cột sản phẩm/đối tượng tham gia (kèm ảnh chai dầu gội) và cột thể lệ nhận giải.

![Sản phẩm dầu gội Double Rich](images/DoubleRich.jpg)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`article`, `header`, `section`, `h1`, `h2`, `ul`, `li`, `strong`, `img`, `div`), gắn `aria-hidden="true"` cho đường phân cách trang trí.
- **CSS3**: CSS Grid 3 cột (`1fr 1px 1fr`) tạo vạch kẻ dọc ở giữa, `float: right` cho ảnh sản phẩm kèm clearfix `::after`, và 2 mức responsive (`≤ 700px` chuyển 1 cột với vạch ngăn ngang, `≤ 480px` đưa ảnh ra giữa).

## Cấu trúc thư mục

```text
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex07/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex07/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
