# 🔧 Data Filter Tool

Công cụ lọc dữ liệu thông minh được xây dựng bằng HTML5, CSS3 và JavaScript ES6+.

## ✨ Tính năng

- 🔄 **Tự động nhận diện** nhiều loại dữ liệu
- ✅ **Validation thông minh** cho số thẻ tín dụng
- 📊 **Thống kê chi tiết** quá trình xử lý
- 💾 **Xuất file kết quả** dễ dàng
- 📱 **Responsive design** cho mọi thiết bị
- 🚀 **Hiệu suất cao** với xử lý bất đồng bộ

## 🎯 Mục đích

Tool được thiết kế để lọc và chuyển đổi dữ liệu từ format phức tạp sang format chuẩn:

```
Input:  2025_10_12_13_US_VR20_NON REF_$0.2|0.2|5424181517611823|04|27|571|Maryann Brito|...
Output: 5424181517611823|04|27|571
```

## 🚀 Cách sử dụng

### 1. Mở ứng dụng
```bash
# Mở file index.html trong trình duyệt
open index.html
# hoặc
start index.html
```

### 2. Nhập dữ liệu
- **Dán trực tiếp**: Copy và paste dữ liệu vào ô input
- **Load file**: Chọn file .txt, .json, .csv từ máy tính
- **Dữ liệu mẫu**: Nhấn nút "📋 Dữ liệu mẫu" để load ví dụ

### 3. Lọc dữ liệu
- Nhấn nút "🚀 Lọc Dữ Liệu"
- Chờ quá trình xử lý hoàn tất
- Xem kết quả và thống kê

### 4. Xuất kết quả
- **Copy**: Nhấn "📋 Copy" để copy kết quả
- **Download**: Nhấn "💾 Tải xuống" để tải file

## 📋 Định dạng dữ liệu

### Dữ liệu đầy đủ
```
2025_10_12_13_US_VR20_NON REF_$0.2|0.2|5424181517611823|04|27|571|Maryann Brito|279 Momar Drive|Ramsey|NJ|07446|US|2017889275|mbrito279@optonline.net|null|null
```

### Dữ liệu đã lọc
```
5424181517611823|04|27|571
```

### Kết quả mong muốn
```
5424181517611823|04|27|571
```

## 🛠️ Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic
- **CSS3**: Flexbox, Grid, Animations
- **JavaScript ES6+**: Classes, Async/Await, Modules
- **Responsive Design**: Mobile-first approach

## 📁 Cấu trúc dự án

```
Tool_select_Bin/
├── index.html              # Trang chính
├── assets/
│   ├── css/
│   │   └── style.css      # Styles chính
│   ├── js/
│   │   └── app.js         # Logic ứng dụng
│   └── images/            # Hình ảnh
├── data.json              # Dữ liệu mẫu
├── data-filter-*.txt      # Kết quả lọc
├── data-filter-*.json     # Kết quả JSON
└── README.md              # Tài liệu này
```

## 🎨 Giao diện

- **Modern Design**: Gradient backgrounds, smooth animations
- **User-Friendly**: Intuitive interface, clear instructions
- **Responsive**: Works on desktop, tablet, and mobile
- **Accessible**: Keyboard shortcuts, screen reader friendly

## ⌨️ Keyboard Shortcuts

- `Ctrl + Enter`: Lọc dữ liệu
- `Tab`: Chuyển đổi giữa các tab
- `Esc`: Đóng notifications

## 📊 Thống kê

Tool hiển thị thống kê chi tiết:
- ✅ **Đã xử lý**: Số dòng dữ liệu hợp lệ
- ⏭️ **Bỏ qua**: Số dòng không hợp lệ
- ❌ **Lỗi**: Số dòng gặp lỗi
- 📊 **Tổng**: Tổng số dòng đầu vào

## 🔧 Tùy chỉnh

### Thay đổi delimiter
```javascript
// Trong app.js
this.delimiter = '|'; // Thay đổi thành delimiter khác
```

### Thêm validation
```javascript
// Thêm logic validation mới
isValidCardNumber(cardNumber) {
    // Logic validation tùy chỉnh
}
```

## 🐛 Troubleshooting

### Lỗi thường gặp

1. **"Không có dữ liệu hợp lệ"**
   - Kiểm tra format dữ liệu đầu vào
   - Đảm bảo có đủ 4 phần tử tối thiểu

2. **"Lỗi khi đọc file"**
   - Kiểm tra encoding file (UTF-8)
   - Đảm bảo file không bị corrupt

3. **"Hiệu suất chậm"**
   - Giảm kích thước dữ liệu đầu vào
   - Sử dụng file nhỏ hơn

## 📝 Changelog

### v1.0.0 (2025-10-12)
- ✨ Phiên bản đầu tiên
- 🔄 Tự động nhận diện dữ liệu
- 📊 Thống kê chi tiết
- 💾 Xuất file kết quả
- 📱 Responsive design

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng tạo issue hoặc pull request.

## 📞 Liên hệ

Nếu có câu hỏi hoặc góp ý, vui lòng tạo issue trên GitHub.

---

**Được phát triển với ❤️**
