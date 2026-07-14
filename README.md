# Trang thông tin sinh hoạt đầu khóa

Trang web tĩnh dùng cho GitHub Pages, gồm HTML/CSS/JavaScript thuần và hai logo của Trung tâm Ngoại ngữ – Đại học Cần Thơ.

## Cấu trúc file

- `index.html`: toàn bộ nội dung trang
- `style.css`: giao diện, responsive và chế độ in
- `script.js`: menu, đếm ngược, hiệu ứng, chỉnh cỡ chữ, sao chép địa chỉ
- `logo-ctu.png`: logo Trung tâm Ngoại ngữ
- `logo-35.png`: biểu trưng 35 năm

Hai file `logo-ctu-original.jpg` và `logo-35-original.jpg` là ảnh gốc do người dùng cung cấp.

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt. Không cần cài thư viện hoặc máy chủ.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub.
2. Upload toàn bộ các file trong thư mục này vào thư mục gốc của repository.
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**.
5. Chọn nhánh `main`, thư mục `/root`, sau đó bấm **Save**.

## Chỉnh sửa nhanh

- Ngày khai giảng và nội dung: sửa trong `index.html`.
- Ngày đếm ngược: sửa biến `launchDate` trong `script.js`.
- Màu nhận diện: sửa các biến đầu file `style.css`, đặc biệt là `--brand-blue`, `--brand-red`, `--brand-green` và `--brand-gold`.
- Link biểu mẫu: tìm `https://cfla.ctu.edu.vn/bieu-mau` trong `index.html`.
