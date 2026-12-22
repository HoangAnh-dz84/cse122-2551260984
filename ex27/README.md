# Bài 27: Danh lam thắng cảnh

## Giới thiệu bài tập

Bài thực hành số 27 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang trưng bày 3 điểm đến (**Hang Sơn Đoòng**, **Đồng bằng sông Cửu Long**, **Động Phong Nha**) tích hợp hộp thoại chi tiết (`<dialog>`) và danh sách thu gọn (`<details>`) với **Bootstrap 6.0.0-alpha.2**.

| ![Hang Sơn Đoòng](images/2-son-doong.jpg) | ![Đồng bằng sông Cửu Long](images/5-mekong.jpg) | ![Động Phong Nha](images/6-phong-nha.jpg) |
| :---: | :---: | :---: |

## Công nghệ sử dụng

- **Bootstrap 6.0.0-alpha.2 (CDN)**: Hệ lưới responsive (`sm:col-6`, `lg:col-4`), `.card`, `.accordion` và cơ chế bật/đóng hộp thoại qua `data-bs-toggle="dialog"` / `data-bs-dismiss="dialog"`.
- **HTML5 & SVG**: Thẻ ngữ nghĩa (`main`, `h1`, `h2`, `p`, `img`, `button`, `dialog`, `details`, `summary`, `svg`, `path`, `div`), `<dialog aria-labelledby="mdTitle">` và `<details name="ac">` để chỉ mở một mục cùng lúc.
- **CSS3**: Khóa chiều cao ảnh đầu thẻ (`height: 175px; object-fit: cover`).
- **JavaScript (module nội tuyến)**: Lắng nghe sự kiện `show.bs.dialog`, đọc thuộc tính `data-title` / `data-info` từ nút bấm và cập nhật nội dung an toàn bằng `textContent`.

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex27/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex27/`.

> Lưu ý: Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
