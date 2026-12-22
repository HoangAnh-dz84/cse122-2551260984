# Bài 29: Bảng kết quả học tập

## Giới thiệu bài tập

Bài thực hành số 29 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang hiển thị **bảng điểm sinh viên** rõ ràng trên mọi kích thước màn hình kèm huy hiệu trạng thái (`Đạt` / `Thi lại`) và thanh phân trang tương tác bằng **Bootstrap 6.0.0-alpha.2**.

## Công nghệ sử dụng

- **Bootstrap 6.0.0-alpha.2 (CDN)**: `.table-responsive`, `.table-striped`, `.table-hover`, `.badge` theo chủ đề màu và component `.pagination`.
- **HTML5**: Thẻ ngữ nghĩa và bảng dữ liệu (`main`, `nav`, `h1`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `ul`, `li`, `a`, `span`, `div`), gắn `<th scope="col">`, `aria-current="page"` và `aria-disabled`.
- **CSS3**: Biến CSS, hỗ trợ `prefers-color-scheme: dark` ghi đè biến bảng `--bs-table-*`, `:focus-visible` cho liên kết phân trang và responsive `≤ 576px`.
- **JavaScript (module nội tuyến)**: Xử lý nút Trước/Sau và các số trang để cập nhật trạng thái trang đang chọn.

## Cấu trúc thư mục

```text
ex29/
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
2. Mở trực tiếp tệp `ex29/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex29/`.

> Lưu ý: Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
