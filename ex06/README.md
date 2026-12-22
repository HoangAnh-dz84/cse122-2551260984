# Bài 06: Các món ngon Hà Nội

## Giới thiệu bài tập

Bài thực hành số 06 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang giới thiệu danh sách 8 món ẩm thực **Hà Nội** dưới dạng bảng dữ liệu dễ đọc, đặt cạnh hình minh họa trên tông nền vàng kem ấm áp.

![Hình minh họa món ngon Hà Nội](images/Bat.gif)

## Công nghệ sử dụng

- **HTML5**: Bố cục chính và cấu trúc bảng ngữ nghĩa (`main`, `h1`, `img`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `div`).
- **CSS3**: CSS Grid 2 cột (`220px 1fr`) xếp thành 1 cột khi màn hình `≤ 600px`, gộp viền ô bằng `border-collapse: collapse`, tô màu dòng chẵn bằng `tbody tr:nth-child(even)`, căn giữa cột `STT` rộng `60px` và căn trái cột `Tên món ăn`.

## Cấu trúc thư mục

```text
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex06/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex06/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
