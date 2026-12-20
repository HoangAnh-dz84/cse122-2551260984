# CSE122 — Phát triển ứng dụng Web cơ bản

## Giới thiệu

Repository lưu trữ các bài thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** của sinh viên Trường Đại học Thủy Lợi.

- **Bài 30 (`ex30`) — Bảng điều khiển quản trị Admin Dashboard**: Giao diện quản trị toàn màn hình **“CSE.TLU Admin”** xây dựng với **Bootstrap 6 (`6.0.0-alpha.2`)**, gồm:
  - **Sidebar cố định (`aside.sidebar.bg-inverse`)**: Menu dọc chuyển mục, giữ trạng thái active và hỗ trợ thu gọn responsive trên thiết bị nhỏ.
  - **4 thẻ KPI thống kê (`.md:col-3`)**: Hiển thị số liệu Sinh viên (`128`), Đã nộp (`96`), Chưa nộp (`32`), Điểm TB (`7.8`) kèm thanh tiến độ `6px`.
  - **Tiến độ theo chương (`.list-group.list-group-flush`)**: Danh sách 4 chương học với huy hiệu `theme-*` tương phản tự động.

- **Bài 29 (`ex29`) — Bảng dữ liệu sinh viên & Phân trang**: Trang **“Bảng kết quả học tập”** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)**, gồm:
  - **Bảng đáp ứng (`.table-responsive`)**: 5 dòng kết quả sinh viên với phần đầu bảng tối `<thead data-bs-theme="dark">` và huy hiệu trạng thái `Đạt` / `Thi lại`.
  - **Thanh phân trang (`.pagination`)**: Nút `Trước`, trang `1`, `2`, `3`, `Sau` kèm JavaScript chuyển trạng thái `.active` và `disabled`.

- **Bài 28 (`ex28`) — Trình chiếu ảnh Carousel & Tabs**: Trang **“Khám phá điểm đến”** kết hợp Carousel `scroll-snap` và Nav Pills / Tab Content.
- **Bài 27 (`ex27`) — Danh lam thắng cảnh**: Trang lưới thẻ sản phẩm du lịch kết hợp Dialog (`<dialog>`) và Accordion (`<details>`).
- **Bài 26 (`ex26`) — Biểu mẫu đăng ký CLB Lập trình Web**: Form đăng ký sử dụng **Bootstrap 5 (`5.3.3`)**, HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<fieldset>`/`<legend>`), biến CSS `:root` hỗ trợ chế độ tối (`prefers-color-scheme: dark`), `<select id="className">` có option mặc định `-- Chọn lớp --`, kiểm tra hợp lệ bằng JavaScript và escape dữ liệu tránh XSS.

## Cấu trúc thư mục

```text
cse122-2551260984/
├── .gitignore
├── README.md
├── assets/
│   ├── ex26-demo.png
│   ├── ex27-demo.png
│   ├── ex28-demo.png
│   ├── ex29-demo.png
│   └── ex30-demo.png
├── ex01/ ... ex25/
├── ex26/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── ex27/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
├── ex28/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       └── 3-thac-ban-gioc.jpg
├── ex29/
│   ├── index.html
│   └── css/
│       └── style.css
└── ex30/
    ├── index.html
    └── css/
        └── style.css
```

## Cách chạy

1. Clone hoặc tải repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   ```
2. Mở trực tiếp tệp `ex26/index.html` (hoặc `ex29/index.html`, `ex30/index.html`, `ex28/index.html`) bằng trình duyệt web hiện đại (Chrome, Edge, Firefox) hoặc qua extension **Live Server** trong VS Code.
3. Kết nối Internet để trình duyệt tải Bootstrap (`5.3.3` cho `ex26`, `6.0.0-alpha.2` cho `ex29`/`ex30`) từ CDN.

## Ảnh demo

### Bài 30 — Bảng điều khiển quản trị Admin Dashboard
![Demo Bài 30 - Bảng điều khiển quản trị Admin Dashboard](assets/ex30-demo.png)

### Bài 29 — Bảng dữ liệu sinh viên & Phân trang
![Demo Bài 29 - Bảng dữ liệu sinh viên và Phân trang](assets/ex29-demo.png)

### Bài 28 — Trình chiếu ảnh Carousel & Tabs
![Demo Bài 28 - Trình chiếu ảnh Carousel & Tabs](assets/ex28-demo.png)

### Bài 27 — Danh lam thắng cảnh
![Demo Bài 27 - Danh lam thắng cảnh](assets/ex27-demo.png)

### Bài 26 — Biểu mẫu đăng ký CLB Lập trình Web
![Demo Bài 26 - Biểu mẫu đăng ký CLB Lập trình Web](assets/ex26-demo.png)

## Tác giả

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Mã sinh viên:** 2551260984
- **Lớp:** K67 Trí tuệ nhân tạo 02 (`CSE122-67TTNT02`)
- **Email:** nguyenthehoanganh0804@gmail.com
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
