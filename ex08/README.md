# Bài 08: Trang tin chuyên mục "Ai? Cái gì? Ở đâu?"

## Giới thiệu bài tập

Bài thực hành số 08 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang tổng hợp bài viết chia theo nhiều chuyên mục với thanh menu neo bên trái, cho phép nhảy nhanh tới từng chuyên mục và quay về đầu trang.

| ![Ẩm thực](images/Am_thuc.jpg) | ![Nhạc dân ca](images/Nhac_dan_ca.jpg) | ![Sức khỏe](images/Suc_khoe_03.jpg) |
| :---: | :---: | :---: |

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `h1`, `h2`, `h3`, `ul`, `li`, `a`, `p`, `img`, `div`), gắn `aria-label="Chuyên mục"` cho thanh điều hướng neo nội bộ.
- **CSS3**: Bố cục tổng thể 2 cột (`210px 1fr`) và từng thẻ tin 2 cột (`1fr 140px`), cuộn mượt bằng `scroll-behavior: smooth` kèm `@media (prefers-reduced-motion: reduce)`, và responsive tại `≤ 700px` (menu thành dải ngang tự xuống dòng) và `≤ 500px` (xếp ảnh xuống dưới tóm tắt).

## Lưu ý

Liên kết `Du lịch` trên menu hiện trỏ tới điểm neo `#du-lich` chờ bổ sung nội dung chuyên mục.

## Cấu trúc thư mục

```text
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── comtrua.jpg
    ├── Nhac_dan_ca.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── Suc_khoe_03.jpg
    └── traucau.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex08/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex08/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
