# 📚 DATABASE SCHEMA & EXAMPLES

## MongoDB Collections

### 1. Users Collection

```json
{
  "_id": ObjectId,
  "firstName": "Иван",
  "lastName": "Иванов",
  "email": "ivan@example.com",
  "phone": "+77123456789",
  "password": "hashed_password",
  "phoneVerified": true,
  "emailVerified": true,
  "addresses": [
    {
      "_id": ObjectId,
      "label": "home",
      "fullAddress": "ул. Абая 123, кв. 45",
      "city": "Алматы",
      "postalCode": "050000",
      "country": "Казахстан",
      "isDefault": true,
      "createdAt": ISODate
    }
  ],
  "role": "customer",
  "wholesaleStatus": "inactive",
  "totalOrders": 5,
  "totalSpent": 45000,
  "avatar": "https://...",
  "dateOfBirth": ISODate,
  "gender": "male",
  "newsletter": true,
  "status": "active",
  "createdAt": ISODate,
  "updatedAt": ISODate,
  "lastLogin": ISODate
}
```

### 2. Products Collection

```json
{
  "_id": ObjectId,
  "name": "Школьный костюм для мальчиков",
  "description": "Высокое качество, соответствует ГОСТ...",
  "shortDescription": "Черный классический костюм",
  "price": 25000,
  "costPrice": 12500,
  "wholesalePrice": 20000,
  "discount": 10,
  "finalPrice": 22500,
  "category": "boys",
  "subcategory": "suits",
  "tags": ["школа", "костюм", "мальчики"],
  "images": [
    {
      "url": "https://...",
      "alt": "Общий вид",
      "isPrimary": true,
      "uploadedAt": ISODate
    }
  ],
  "stock": 45,
  "lowStockThreshold": 10,
  "sku": "MEN-SUIT-001",
  "specifications": {
    "size": ["116", "128", "140", "152", "164"],
    "color": ["Черный", "Синий"],
    "material": ["Полиэстер 65%", "Хлопок 35%"],
    "composition": "Полиэстер 65%, хлопок 35%",
    "careInstructions": "Стирать при 30°C...",
    "manufacturer": "Mektep Forma",
    "origin": "Казахстан"
  },
  "variants": [
    {
      "type": "size",
      "name": "Размер",
      "values": [
        {
          "value": "116",
          "sku": "MEN-SUIT-001-116",
          "stock": 10,
          "priceModifier": 0
        }
      ]
    }
  ],
  "rating": 4.5,
  "reviewCount": 23,
  "seoTitle": "Школьный костюм для мальчиков...",
  "seoDescription": "Купить школьный костюм...",
  "slug": "schoolsuit-boys-black",
  "isActive": true,
  "isNew": true,
  "isFeatured": false,
  "viewCount": 234,
  "purchaseCount": 45,
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

### 3. Orders Collection

```json
{
  "_id": ObjectId,
  "orderNumber": "ORD-20260421-000234",
  "customer": ObjectId("userId"),
  "customerEmail": "ivan@example.com",
  "customerPhone": "+77123456789",
  "shippingAddress": {
    "fullName": "Иван Иванов",
    "phone": "+77123456789",
    "fullAddress": "ул. Абая 123, кв. 45",
    "city": "Алматы",
    "postalCode": "050000",
    "country": "Казахстан"
  },
  "items": [
    {
      "product": ObjectId("productId"),
      "productName": "Школьный костюм",
      "sku": "MEN-SUIT-001-128",
      "quantity": 2,
      "price": 25000,
      "discount": 10,
      "finalPrice": 22500,
      "variant": {
        "size": "128",
        "color": "Черный"
      }
    }
  ],
  "subtotal": 45000,
  "discountAmount": 4500,
  "couponCode": "SUMMER20",
  "shippingCost": 2000,
  "shippingMethod": "courier",
  "shippingDays": 3,
  "taxAmount": 0,
  "total": 42500,
  "paymentMethod": "kaspi",
  "paymentStatus": "completed",
  "paymentId": "kaspi_transaction_123",
  "paymentDate": ISODate,
  "status": "shipped",
  "statusHistory": [
    {
      "status": "pending",
      "timestamp": ISODate,
      "comment": "Заказ создан"
    },
    {
      "status": "confirmed",
      "timestamp": ISODate,
      "comment": "Оплата принята",
      "changedBy": ObjectId("adminId")
    },
    {
      "status": "processing",
      "timestamp": ISODate,
      "comment": "Упаковано"
    },
    {
      "status": "shipped",
      "timestamp": ISODate,
      "comment": "Отправлено",
      "changedBy": ObjectId("adminId")
    }
  ],
  "trackingNumber": "KZ123456789",
  "estimatedDeliveryDate": ISODate,
  "userType": "retail",
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

### 4. Reviews Collection

```json
{
  "_id": ObjectId,
  "title": "Отличная форма!",
  "comment": "Качество потрясающее, ребенку очень нравится...",
  "rating": 5,
  "detailedRating": {
    "quality": 5,
    "fitSize": 4,
    "material": 5,
    "durability": 5
  },
  "product": ObjectId("productId"),
  "author": ObjectId("userId"),
  "authorName": "Иван И.",
  "authorVerified": true,
  "images": [
    {
      "url": "https://...",
      "uploadedAt": ISODate
    }
  ],
  "pros": ["Удобная", "Высокое качество", "Подходит по размеру"],
  "cons": ["Немного дороговато"],
  "wouldRecommend": true,
  "isApproved": true,
  "approvedAt": ISODate,
  "approvedBy": ObjectId("adminId"),
  "helpfulCount": 23,
  "unhelpfulCount": 2,
  "vendorResponse": {
    "comment": "Спасибо за отзыв! Нам приятно...",
    "respondedAt": ISODate,
    "respondedBy": ObjectId("vendorId")
  },
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

---

## MongoDB Queries Examples

### Поиск товаров

```javascript
// Все товары категории "boys" дешевле 30000
db.products.find({
  category: "boys",
  finalPrice: { $lt: 30000 },
  isActive: true
})

// Поиск по тексту
db.products.find(
  { $text: { $search: "школьный костюм" } },
  { score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } })

// Товары со скидкой, отсортированные по скидке
db.products.find({ discount: { $gt: 0 } }).sort({ discount: -1 })

// Товары с низким остатком
db.products.find({ stock: { $lte: 10 } }).limit(20)
```

### Заказы пользователя

```javascript
// Все заказы конкретного пользователя
db.orders.find({ customer: ObjectId("userId") }).sort({ createdAt: -1 })

// Заказы со статусом "pending"
db.orders.find({ status: "pending" })

// Выручка по товарам
db.orders.aggregate([
  { $match: { paymentStatus: "completed" } },
  { $unwind: "$items" },
  { $group: {
    _id: "$items.product",
    totalRevenue: { $sum: { $multiply: ["$items.quantity", "$items.finalPrice"] } },
    totalQuantity: { $sum: "$items.quantity" }
  }},
  { $sort: { totalRevenue: -1 } }
])
```

### Отзывы товара

```javascript
// Одобренные отзывы товара, отсортированные по дате
db.reviews.find({
  product: ObjectId("productId"),
  isApproved: true
}).sort({ createdAt: -1 })

// Отзывы без модерации
db.reviews.find({ isApproved: false }).sort({ createdAt: 1 })

// Полезные отзывы
db.reviews.find({
  product: ObjectId("productId"),
  isApproved: true
}).sort({ helpfulCount: -1 })
```

### Статистика

```javascript
// Количество заказов по статусу
db.orders.aggregate([
  { $group: {
    _id: "$status",
    count: { $sum: 1 }
  }}
])

// Средняя оценка товара
db.reviews.aggregate([
  { $match: { product: ObjectId("productId"), isApproved: true } },
  { $group: {
    _id: "$product",
    avgRating: { $avg: "$rating" },
    count: { $sum: 1 }
  }}
])

// Топ товаров по продажам
db.products.find().sort({ purchaseCount: -1 }).limit(10)

// Доход по дням
db.orders.aggregate([
  { $match: { paymentStatus: "completed" } },
  { $group: {
    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
    revenue: { $sum: "$total" },
    orders: { $sum: 1 }
  }},
  { $sort: { _id: -1 } }
])
```

---

## REST API Примеры

### Регистрация

```bash
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "Иван",
  "lastName": "Иванов",
  "email": "ivan@example.com",
  "phone": "+77123456789",
  "password": "MyPassword123"
}

# Response
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "_id": "...",
    "firstName": "Иван",
    "email": "ivan@example.com",
    "phoneVerified": false
  }
}
```

### Создание заказа

```bash
POST /api/orders/create
Authorization: Bearer eyJhbGc...
Content-Type: application/json

{
  "items": [
    {
      "productId": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "variant": {
        "size": "128",
        "color": "Черный"
      }
    }
  ],
  "shippingAddress": {
    "fullName": "Иван Иванов",
    "fullAddress": "ул. Абая 123, кв. 45",
    "city": "Алматы",
    "postalCode": "050000",
    "phone": "+77123456789"
  },
  "paymentMethod": "kaspi",
  "shippingMethod": "courier"
}

# Response
{
  "success": true,
  "order": {
    "_id": "507f1f77bcf86cd799439012",
    "orderNumber": "ORD-20260421-000234",
    "total": 42500,
    "status": "pending"
  },
  "paymentUrl": "/api/payments/process/507f1f77bcf86cd799439012"
}
```

### Получить товары

```bash
GET /api/products?category=boys&minPrice=10000&maxPrice=30000&sort=price-asc&page=1&limit=12

# Response
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Школьный костюм",
      "price": 25000,
      "finalPrice": 22500,
      "category": "boys",
      "rating": 4.5,
      "reviewCount": 23,
      "stock": 45
    }
  ],
  "pagination": {
    "total": 145,
    "page": 1,
    "limit": 12,
    "pages": 13
  }
}
```

### Поиск

```bash
GET /api/products/search/advanced?q=костюм&category=boys&minPrice=15000&maxPrice=30000&material=Полиэстер

# Response - аналогично getProducts
```

### Создать отзыв

```bash
POST /api/reviews/507f1f77bcf86cd799439011/create
Authorization: Bearer eyJhbGc...
Content-Type: application/json

{
  "title": "Отличная форма!",
  "comment": "Качество потрясающее, ребенку очень нравится. Размер подошел идеально.",
  "rating": 5,
  "detailedRating": {
    "quality": 5,
    "fitSize": 5,
    "material": 5,
    "durability": 4
  },
  "pros": ["Удобная", "Высокое качество"],
  "cons": ["Цена высоковата"],
  "wouldRecommend": true
}

# Response
{
  "success": true,
  "message": "Отзыв отправлен на модерацию",
  "review": {
    "_id": "507f1f77bcf86cd799439013",
    "rating": 5,
    "isApproved": false
  }
}
```

### Получить профиль

```bash
GET /api/users/profile
Authorization: Bearer eyJhbGc...

# Response
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439010",
    "firstName": "Иван",
    "lastName": "Иванов",
    "email": "ivan@example.com",
    "phone": "+77123456789",
    "phoneVerified": true,
    "emailVerified": true,
    "totalOrders": 5,
    "totalSpent": 45000,
    "addresses": [...]
  }
}
```

---

## Indexes (для оптимизации)

```javascript
// Уже создаются в моделях, но для информации:

// Users
db.users.createIndex({ email: 1 })
db.users.createIndex({ phone: 1 })
db.users.createIndex({ role: 1 })
db.users.createIndex({ createdAt: -1 })

// Products
db.products.createIndex({ name: "text", description: "text" })
db.products.createIndex({ category: 1, subcategory: 1 })
db.products.createIndex({ price: 1 })
db.products.createIndex({ rating: -1 })
db.products.createIndex({ createdAt: -1 })
db.products.createIndex({ isActive: 1 })

// Orders
db.orders.createIndex({ customer: 1, createdAt: -1 })
db.orders.createIndex({ status: 1 })
db.orders.createIndex({ paymentStatus: 1 })
db.orders.createIndex({ createdAt: -1 })
db.orders.createIndex({ orderNumber: 1 })

// Reviews
db.reviews.createIndex({ product: 1, isApproved: 1, createdAt: -1 })
db.reviews.createIndex({ author: 1, createdAt: -1 })
db.reviews.createIndex({ rating: 1 })
```

---

## Импорт данных

### Импортировать товары из JSON

```bash
# Если вы используете mongoimport
mongoimport --db mektepforma --collection products \
  --file mektepforma_400_products.json \
  --jsonArray \
  --uri "mongodb://localhost:27017"

# Или для MongoDB Atlas
mongoimport --uri "mongodb+srv://user:password@cluster.mongodb.net/mektepforma" \
  --collection products \
  --file mektepforma_400_products.json \
  --jsonArray
```

### Преобразовать существующий JSON в формат модели

```javascript
// В Node.js скрипте
const fs = require('fs');
const mongoose = require('mongoose');

async function importProducts() {
  const data = JSON.parse(fs.readFileSync('mektepforma_400_products.json', 'utf-8'));
  
  await mongoose.connect('mongodb://localhost:27017/mektepforma');
  
  const Product = require('./models/Product');
  
  const products = data.map((item, i) => ({
    name: item.name || `Product ${i}`,
    description: item.description || "Description",
    price: parseInt(item.price) || 10000,
    category: item.category || 'accessories',
    stock: 50,
    isActive: true
  }));
  
  await Product.insertMany(products);
  console.log('Products imported!');
  process.exit(0);
}

importProducts().catch(err => {
  console.error(err);
  process.exit(1);
});
```

---

## Резервная копия и восстановление

```bash
# Создать резервную копию
mongodump --uri="mongodb://localhost:27017/mektepforma" --out=./backup

# Восстановить из резервной копии
mongorestore --uri="mongodb://localhost:27017/mektepforma" ./backup/mektepforma

# Для MongoDB Atlas
mongodump --uri="mongodb+srv://user:password@cluster.mongodb.net/mektepforma"

mongorestore --uri="mongodb+srv://user:password@cluster.mongodb.net/mektepforma" ./backup/mektepforma
```

---

**Примечание:** Все примеры используют ObjectId из MongoDB. Вместо приведенных здесь примеров используйте реальные значения.
