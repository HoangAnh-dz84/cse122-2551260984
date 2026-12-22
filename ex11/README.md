# Bài 11: Thư viện ảnh Việt Nam

## Giới thiệu bài tập

Bài thực hành số 11 học phần **Nền tảng Phát triển Web (CSE122)** — tạo lưới thư viện gồm 6 danh thắng nổi bật của Việt Nam trên nền tối, minh họa cách gắn ảnh kèm chú thích bằng thẻ HTML5 ngữ nghĩa.

| ![Vịnh Hạ Long](images/1-vinh-ha-long.jpg) | ![Hang Sơn Đoòng](images/2-son-doong.jpg) | ![Thác Bản Giốc](images/3-thac-ban-gioc.jpg) |
| :---: | :---: | :---: |
| ![Fansipan](images/4-fansipan.jpg) | ![Đồng bằng sông Cửu Long](images/5-mekong.jpg) | ![Động Phong Nha](images/6-phong-nha.jpg) |

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`main`, `figure`, `figcaption`, `h1`, `p`, `img`, `div`) kèm thuộc tính `alt` rõ nghĩa cho từng địa danh.
- **CSS3**: CSS Grid linh hoạt theo 3 mức màn hình — 3 cột (`> 820px`), 2 cột (`≤ 820px`), 1 cột (`≤ 540px`) — và đồng bộ chiều cao khung ảnh (`height: 170px; object-fit: cover`).

## Cấu trúc thư mục

```text
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex11/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex11/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
