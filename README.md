# CSE122 — Phát triển ứng dụng Web cơ bản

## Giới thiệu

Repository lưu trữ các bài thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** của sinh viên Trường Đại học Thủy Lợi.

Trong đó, **Bài 27 (`ex27`)** là trang sản phẩm du lịch **“Danh lam thắng cảnh”** được xây dựng với **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp 3 thành phần tương tác chính:
- **Card Grid (`.row.g-7`, `sm:col-6 lg:col-4`)**: Lưới 3 thẻ địa danh nổi bật đáp ứng responsive (1 cột trên mobile, 2 cột trên tablet, 3 cột trên desktop).
- **Dialog (`<dialog class="dialog" id="md">`)**: Hộp thoại chi tiết sử dụng thẻ `<dialog>` gốc kết hợp sự kiện `show.bs.dialog` để hiển thị lịch trình và giá vé theo từng địa danh.
- **Accordion (`<details class="accordion-item" name="ac">`)**: Khối câu hỏi thường gặp dùng thẻ `<details>` và `<summary>` gốc tự động đóng/mở độc quyền không cần JavaScript.

## Cấu trúc thư mục

```text
cse122-2551260984/
├── README.md
├── assets/
│   └── ex27-demo.png
├── ex01/ ... ex25/
└── ex27/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 2-son-doong.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg
```

## Cách chạy

1. Clone hoặc tải repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   ```
2. Mở trực tiếp tệp `ex27/index.html` bằng trình duyệt web hiện đại (Chrome, Edge, Firefox) hoặc mở qua extension **Live Server** trong VS Code.
3. Kết nối Internet để trình duyệt tải Bootstrap `6.0.0-alpha.2` từ CDN.

## Ảnh demo

![Demo Bài 27 - Danh lam thắng cảnh](assets/ex27-demo.png)

## Tác giả

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Mã sinh viên:** 2551260984
- **Lớp:** K67 Trí tuệ nhân tạo 02 (`CSE122-67TTNT02`)
- **Email:** nguyenthehoanganh0804@gmail.com
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
