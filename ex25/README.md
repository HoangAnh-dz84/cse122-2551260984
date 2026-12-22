# Bài 25: Trang du lịch CSE.TLU Travel

## Giới thiệu bài tập

Bài thực hành số 25 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang giới thiệu 3 điểm đến du lịch Việt Nam (**Vịnh Hạ Long**, **Thác Bản Giốc**, **Đỉnh Fansipan**) bằng thanh điều hướng và hệ lưới 12 cột của **Bootstrap 5.3.3**.

| ![Vịnh Hạ Long](images/1-vinh-ha-long.jpg) | ![Thác Bản Giốc](images/3-thac-ban-gioc.jpg) | ![Đỉnh Fansipan](images/4-fansipan.jpg) |
| :---: | :---: | :---: |

## Công nghệ sử dụng

- **Bootstrap 5.3.3 (CDN)**: Thanh điều hướng `navbar-expand-lg` có nút thu gọn cho màn hình nhỏ, hệ lưới `.row` + `.col-md-4` và component `.card.h-100` giúp các thẻ đều chiều cao.
- **HTML5**: Thẻ ngữ nghĩa (`nav`, `main`, `footer`, `h1`, `h2`, `ul`, `li`, `a`, `button`, `p`, `span`, `img`, `div`), thứ bậc tiêu đề chuẩn (`<h1>` → `<h2 class="h5">`).
- **CSS3**: Cố định ảnh đầu thẻ (`height: 180px; object-fit: cover`) để bố cục thẳng hàng.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex25/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex25/`.

> Lưu ý: Cần kết nối Internet để tải Bootstrap 5.3.3 từ CDN.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
