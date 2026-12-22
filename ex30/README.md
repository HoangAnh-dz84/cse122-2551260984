# Bài 30: Bảng điều khiển quản trị — CSE.TLU Admin

## Giới thiệu bài tập

Bài thực hành số 30 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế giao diện dashboard quản trị học phần Web gồm thanh menu bên trái, 4 thẻ chỉ số KPI có thanh tiến độ và danh sách tiến độ hoàn thành từng chương bằng **Bootstrap 6.0.0-alpha.2**.

## Công nghệ sử dụng

- **Bootstrap 6.0.0-alpha.2 (CDN)**: Bố cục `container-fluid` + `row g-0 min-vh-100`, lưới 4 cột `md:col-3`, `.card`, `.progress` (`role="progressbar"` kèm `aria-valuenow`), `.list-group` và `.badge`.
- **HTML5**: Thẻ ngữ nghĩa (`aside`, `nav`, `main`, `h1`, `ul`, `li`, `a`, `button`, `p`, `span`, `div`), nhãn `<nav aria-label="Menu quản trị">`, dùng `<h1>` duy nhất và `<p class="h5">`/`<p class="h3">` để giữ đúng thứ bậc tiêu đề.
- **CSS3**: Biến CSS, hiệu ứng hover cho menu sidebar, `:focus-visible`, hỗ trợ `prefers-color-scheme: dark` và responsive `@media (max-width: 767.98px)` chuyển sidebar lên trên dạng thanh ngang.

## Cấu trúc thư mục

```text
ex30/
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
2. Mở trực tiếp tệp `ex30/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex30/`.

> Lưu ý: Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
