# Bài 28: Khám phá điểm đến

## Giới thiệu bài tập

Bài thực hành số 28 học phần **Nền tảng Phát triển Web (CSE122)** — kết hợp trình chiếu ảnh tự động (**Carousel**) với khu vực chuyển tab nội dung (**Giới thiệu**, **Lịch trình**, **Chi phí**) trên cùng một trang du lịch bằng **Bootstrap 6.0.0-alpha.2**.

| ![Vịnh Hạ Long](images/1-vinh-ha-long.jpg) | ![Hang Sơn Đoòng](images/2-son-doong.jpg) | ![Thác Bản Giốc](images/3-thac-ban-gioc.jpg) |
| :---: | :---: | :---: |

## Công nghệ sử dụng

- **Bootstrap 6.0.0-alpha.2 (CDN)**: Component `.carousel.carousel-overlay` (`data-bs-autoplay="true"`), nút chuyển slide, chỉ báo slide, và hệ tab `.nav-pills` + `.tab-content`.
- **HTML5**: Thẻ ngữ nghĩa (`main`, `h1`, `h2`, `ul`, `li`, `button`, `p`, `span`, `img`, `div`), gắn `role="tablist"`/`role="tab"`/`role="tabpanel"`, `aria-controls`, `aria-selected`, `.visually-hidden` cho nút Trước/Tiếp và tối ưu `loading="lazy"`, `decoding="async"` cho ảnh slide.
- **CSS3**: Biến CSS, hỗ trợ `prefers-color-scheme: dark` và responsive `@media (max-width: 576px)`.

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex28/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex28/`.

> Lưu ý: Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
