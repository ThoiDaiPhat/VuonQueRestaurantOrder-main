# 🍽️ Vườn Quê Restaurant - Customer Web

Hệ thống đặt món trực tuyến cho nhà hàng Vườn Quê. Khách hàng quét mã QR trên bàn để xem menu và đặt món.

## ✨ Tính năng

### 👤 Khách hàng (Customer Web)
- ✅ Quét mã QR để truy cập menu (số bàn trong URL)
- ✅ Xem menu theo categories
- ✅ Thêm món vào giỏ hàng
- ✅ Đặt món và gửi yêu cầu
- ✅ Theo dõi trạng thái đơn hàng real-time
- ✅ Đặt món nhiều lần cho cùng 1 bàn

## 🏗️ Kiến trúc

### Frontend (Customer Web)
```
customer-web/src/
├── index.html              # Entry point
├── config/
│   └── config.js          # App configuration
├── pages/
│   ├── menu.html          # Menu page
│   ├── cart.html          # Cart page
│   └── order-status.html  # Order status page
├── assets/
│   ├── css/
│   │   ├── globals.css    # Design system
│   │   ├── components.css # UI components
│   │   ├── menu.css       # Menu styles
│   │   ├── cart.css       # Cart styles
│   │   └── order.css      # Order styles
│   └── js/
│       ├── utils.js       # Utility functions
│       ├── cart.js        # Cart management
│       ├── order.js       # Order operations
│       ├── menu-page.js   # Menu page logic
│       ├── cart-page.js   # Cart page logic
│       └── order-status-page.js # Order status logic
└── services/
    └── api.js             # API service layer
```

### Backend (PHP)
```
backend/src/
├── config/
│   └── database.php       # Database connection (Singleton)
├── models/
│   ├── Category.php       # Category model
│   ├── MenuItem.php       # MenuItem model
│   ├── Order.php          # Order model
│   └── OrderItem.php      # OrderItem model
├── services/
│   ├── MenuService.php    # Menu business logic
│   └── OrderService.php   # Order business logic
├── controllers/
│   └── CustomerController.php # Customer API endpoints
├── routes/
│   └── customer.php       # Customer routes
├── utils/
│   ├── Response.php       # JSON response helper
│   └── Validator.php      # Input validation
└── public/
    └── index.php          # API entry point
```

## 🚀 Cài đặt

### 1. Yêu cầu hệ thống
- **XAMPP** (hoặc WAMP/MAMP) với:
  - PHP 7.4+
  - MySQL 5.7+ / MariaDB
  - Apache Server

### 2. Cài đặt Database

1. Mở **phpMyAdmin** (http://localhost/phpmyadmin)

2. Tạo database:
```sql
CREATE DATABASE db_vuonquerestaurant CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Import database schema:
- Chọn database `db_vuonquerestaurant`
- Click tab "Import"
- Chọn file: `database/db_vuonquerestaurant.sql`
- Click "Go"

4. Thêm dữ liệu mẫu (Categories và Menu Items):
```sql
-- Thêm categories
INSERT INTO category (name, description, is_active) VALUES
('Món chính', 'Các món ăn chính', 1),
('Món phụ', 'Các món ăn phụ', 1),
('Đồ uống', 'Nước giải khát', 1),
('Tráng miệng', 'Món tráng miệng', 1);

-- Thêm menu items (ví dụ)
INSERT INTO menu_item (category_id, name, price, description, is_available) VALUES
(1, 'Cơm tấm sườn bì chả', 45000, 'Cơm tấm truyền thống với sườn nướng, bì và chả', 1),
(1, 'Phở bò', 50000, 'Phở bò Hà Nội truyền thống', 1),
(1, 'Bún bò Huế', 48000, 'Bún bò Huế cay nồng đậm đà', 1),
(2, 'Gỏi cuốn', 30000, 'Gỏi cuốn tôm thịt với rau sống', 1),
(2, 'Chả giò', 35000, 'Chả giò giòn rụm', 1),
(3, 'Trà đá', 5000, 'Trà đá mát lạnh', 1),
(3, 'Nước ngọt', 15000, 'Coca, Pepsi, 7Up', 1),
(3, 'Nước chanh', 20000, 'Nước chanh tươi', 1),
(4, 'Chè khúc bạch', 25000, 'Chè khúc bạch mát lạnh', 1);
```

### 3. Cấu hình Backend

Mở file `backend/src/config/database.php` và kiểm tra cấu hình:

```php
private $host = "localhost";
private $port = "3307"; // Thay đổi nếu cần (XAMPP thường dùng 3306 hoặc 3307)
private $database = "db_vuonquerestaurant";
private $username = "root";
private $password = ""; // Thay đổi nếu có password
```

### 4. Cấu hình Frontend

Mở file `customer-web/src/config/config.js` và kiểm tra API URL:

```javascript
API: {
    BASE_URL: '/backend/src/public/index.php',
    // ...
}
```

### 5. Chạy ứng dụng

1. **Start XAMPP:**
   - Mở XAMPP Control Panel
   - Start **Apache** và **MySQL**

2. **Copy project vào htdocs:**
   - Copy toàn bộ folder dự án vào: `C:\xampp\htdocs\VuonQueRestaurantOrder-main`

3. **Truy cập ứng dụng:**
   - Customer Web: http://localhost/VuonQueRestaurantOrder-main/customer-web/src/index.html?ban=1
   - API Test: http://localhost/VuonQueRestaurantOrder-main/backend/src/public/index.php/api

## 🧪 Test API

### Test bằng Browser

1. **Get Categories:** http://localhost/VuonQueRestaurantOrder-main/backend/src/public/index.php/api/customer/categories

2. **Get Menu:** http://localhost/VuonQueRestaurantOrder-main/backend/src/public/index.php/api/customer/menu

3. **Get Orders:** http://localhost/VuonQueRestaurantOrder-main/backend/src/public/index.php/api/customer/orders?table=1

### Test bằng cURL

```bash
# Get menu
curl http://localhost/VuonQueRestaurantOrder-main/backend/src/public/index.php/api/customer/menu

# Create order
curl -X POST http://localhost/VuonQueRestaurantOrder-main/backend/src/public/index.php/api/customer/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Nguyễn Văn A",
    "table_number": 1,
    "items": [
      {"menu_item_id": 1, "quantity": 2, "price": 45000}
    ],
    "note": "Không hành"
  }'
```

## 📱 Hướng dẫn sử dụng

### Cho khách hàng:

1. **Quét mã QR trên bàn** → Truy cập menu (URL có số bàn)
2. **Chọn món ăn** → Click "Thêm" để thêm vào giỏ hàng
3. **Vào giỏ hàng** → Kiểm tra món đã chọn
4. **Nhập tên và đặt món** → Click "Đặt món"
5. **Xem trạng thái** → Theo dõi đơn hàng trong tab "Đơn hàng"

### Flow hoạt động:
```
QR Code → Menu → Giỏ hàng → Đặt món → Theo dõi trạng thái
          ↑__________________________________|
          (Có thể đặt thêm món nhiều lần)
```

## 🎨 Thiết kế

- ✅ **Mobile-first**: Tối ưu cho điện thoại
- ✅ **Modern UI**: Gradient buttons, smooth animations
- ✅ **Clean code**: Phân tầng rõ ràng (Models → Services → Controllers)
- ✅ **Responsive**: Hiển thị tốt trên mọi thiết bị
- ✅ **User-friendly**: Dễ sử dụng, trực quan

## 🔒 Bảo mật

- ✅ Prepared Statements (SQL Injection protection)
- ✅ Input validation and sanitization
- ✅ XSS protection với htmlspecialchars()
- ✅ CORS headers cho API
- ✅ Error logging thay vì display errors

## 🚧 Phát triển tiếp

- [ ] Staff Web (Nhân viên xử lý đơn hàng)
- [ ] Admin Web (Quản lý menu, nhân viên, thống kê)
- [ ] WebSocket cho real-time updates
- [ ] Payment integration
- [ ] Email notifications
- [ ] Print order receipt

## 👨‍💻 Thông tin

**Môn học:** Xây dựng phần mềm hướng đối tượng  
**Sinh viên:** Văn Hảo  
**GVHD:** Vũ Đình Long

---

Made with ❤️ for Vườn Quê Restaurant
