# CSE122 — Phát triển ứng dụng Web cơ bản

## Giới thiệu

Repository lưu trữ các bài thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** của sinh viên Trường Đại học Thủy Lợi.

- **Bài 28 (`ex28`) — Trình chiếu ảnh Carousel & Tabs**: Trang giới thiệu hành trình du lịch **“Khám phá điểm đến”** xây dựng với **Bootstrap 6 (`6.0.0-alpha.2`)**, gồm:
  - **Carousel (`#trinh.carousel.carousel-overlay.slide`)**: Trình chiếu 3 ảnh danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc) dựa trên CSS `scroll-snap`, có chú thích phủ trên ảnh, nút điều hướng trước/sau và thanh chỉ mục.
  - **Nav Pills & Tabs (`ul.nav.nav-pills` + `.tab-content`)**: Thanh chuyển đổi 3 tab thông tin (**Giới thiệu**, **Lịch trình**, **Chi phí**) căn giữa dưới Carousel.
  - **CSS Custom Properties & Responsive**: Sử dụng biến `:root`, hỗ trợ `@media (prefers-color-scheme: dark)` và bố cục mobile `@media (max-width: 576px)`.

- **Bài 27 (`ex27`) — Danh lam thắng cảnh**: Trang lưới thẻ sản phẩm du lịch kết hợp Dialog (`<dialog>`) và Accordion (`<details>`).

## Cấu trúc thư mục

```text
cse122-2551260984/
├── .gitignore
├── README.md
├── assets/
│   ├── ex27-demo.png
│   └── ex28-demo.png
├── ex01/ ... ex25/
├── ex27/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 2-son-doong.jpg
│       ├── 5-mekong.jpg
│       └── 6-phong-nha.jpg
└── ex28/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        └── 3-thac-ban-gioc.jpg
```

## Cách chạy

1. Clone hoặc tải repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   ```
2. Mở trực tiếp tệp `ex28/index.html` bằng trình duyệt web hiện đại (Chrome, Edge, Firefox) hoặc mở qua extension **Live Server** trong VS Code.
3. Kết nối Internet để trình duyệt tải Bootstrap `6.0.0-alpha.2` từ CDN.

## Ảnh demo

### Bài 28 — Trình chiếu ảnh Carousel & Tabs
![Demo Bài 28 - Trình chiếu ảnh Carousel & Tabs](assets/ex28-demo.png)

### Bài 27 — Danh lam thắng cảnh
![Demo Bài 27 - Danh lam thắng cảnh](assets/ex27-demo.png)

## Tác giả

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Mã sinh viên:** 2551260984
- **Lớp:** K67 Trí tuệ nhân tạo 02 (`CSE122-67TTNT02`)
- **Email:** nguyenthehoanganh0804@gmail.com
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
