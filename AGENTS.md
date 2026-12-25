# Kiến trúc dự án

- `public/index.html` là trang chủ và chứa giao diện, nội dung bài học, cảnh Three.js và logic trò chơi. Giữ mã tương thích với Three.js r128 và giữ các điều khiển bàn phím, chuột và cảm ứng khi chỉnh sửa.
- `netlify.toml` đặt thư mục xuất bản là `public/`. Đặt tài nguyên mà trang cần trong thư mục này. Các tệp hướng dẫn ở thư mục gốc nằm ngoài thư mục xuất bản.
- Giao diện dùng tiếng Việt và nội dung luyện tập dùng tiếng Đức. Giữ tên trò chơi và mô tả chia sẻ trong phần `head`.
- Trò chơi dùng khóa `pk13` trong `localStorage` để lưu tiến độ và cài đặt. Khi đổi cấu trúc dữ liệu, duy trì khả năng đọc tiến độ đã lưu.
