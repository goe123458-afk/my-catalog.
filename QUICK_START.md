# 🚀 MEKTEP FORMA - QUICK START GUIDE

## Что было сделано

Я создал полноценный **Back-End + Front-End интеграцию** для вашего каталога школьной формы. Вот что включено:

### ✅ Back-End (Node.js + Express + MongoDB)

1. **Система аутентификации**
   - Регистрация с SMS верификацией (Twilio/Mobizon)
   - Логин с JWT токенами
   - Восстановление пароля через email
   - Двухфакторная аутентификация готова к интеграции

2. **Управление пользователями**
   - Профили с расширенной информацией
   - История заказов
   - Адреса доставки
   - Статус верификации номера и email

3. **Каталог товаров**
   - Полнотекстовый поиск
   - Фильтрация по цене, категории, размеру, цвету
   - Вариативность (размеры, цвета, материалы)
   - Отслеживание остатков на складе
   - Динамические цены для оптовиков

4. **Система заказов**
   - Создание заказов с расчетом доставки
   - Отслеживание статуса
   - Возможность отмены
   - История всех заказов

5. **Платежи**
   - Подготовка к интеграции Kaspi Pay
   - Подготовка к CloudPayments
   - Подготовка к Stripe
   - Поддержка банковских переводов

6. **Отзывы & Рейтинги**
   - Создание отзывов с фото и детальными оценками
   - Модерация админом
   - Система полезности ("Help" как Amazon)
   - Ответы от продавца

7. **Админ-панель API**
   - Управление товарами (добавить, изменить, удалить)
   - Управление заказами
   - Модерация отзывов
   - Статистика продаж

8. **Email & SMS интеграция**
   - Отправка писем подтверждения заказа
   - SMS верификация номера
   - Уведомления о доставке
   - Рассылки (newsletter)

---

## 🔧 Быстрая установка (5 минут)

### Шаг 1: Установите зависимости back-end

```bash
cd backend
npm install
```

### Шаг 2: Создайте .env файл

```bash
cp .env.example .env
```

Отредактируйте `.env` (минимальная конфигурация):

```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mektepforma
JWT_SECRET=your_secret_key_123
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FRONTEND_URL=http://localhost:3000
```

### Шаг 3: Запустите MongoDB

**Вариант A - Local MongoDB:**
```bash
mongod
```

**Вариант B - MongoDB Atlas (облако):**
1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Получите connection string и вставьте в MONGODB_URI

### Шаг 4: Запустите сервер

```bash
npm run dev
```

Вы должны увидеть:
```
╔═══════════════════════════════════════════╗
║   MEKTEP FORMA API Server                 ║
║   Status: [timestamp]      
║   Port: 5000                           ║
║   Environment: development          
╚═══════════════════════════════════════════╝
```

### Шаг 5: Интегрируйте с фронтендом

1. Откройте ваш `index.html`
2. Замените:
   ```html
   <script src="script.js"></script>
   ```
   на:
   ```html
   <script src="script_api_integrated.js"></script>
   ```

3. Проверьте консоль браузера (F12) - товары должны загружаться с сервера

---

## 📚 API Endpoints (для фронтенда)

### Аутентификация
```javascript
// Регистрация
POST /api/auth/register
{
  firstName: "Иван",
  lastName: "Иванов",
  email: "ivan@example.com",
  phone: "+77123456789",
  password: "secret123"
}

// Логин
POST /api/auth/login
{
  email: "ivan@example.com",
  password: "secret123"
}

// Верификация номера
POST /api/auth/verify-phone
{
  phone: "+77123456789",
  code: "123456"
}
```

### Товары
```javascript
// Получить все товары с фильтрами
GET /api/products?category=boys&minPrice=5000&maxPrice=20000&sort=price-asc&page=1&limit=12

// Получить товар
GET /api/products/{productId}

// Поиск
GET /api/products/search/advanced?q=форма&category=girls

// Отзывы товара
GET /api/reviews/{productId}
```

### Заказы
```javascript
// Создать заказ
POST /api/orders/create
{
  items: [{ productId: "...", quantity: 2 }],
  shippingAddress: { fullAddress: "...", city: "Алматы" },
  paymentMethod: "kaspi"
}

// Получить заказ
GET /api/orders/{orderId}

// Мои заказы
GET /api/orders
Authorization: Bearer {token}

// Отменить заказ
POST /api/orders/{orderId}/cancel
Authorization: Bearer {token}
```

### Пользователь
```javascript
// Мой профиль
GET /api/users/profile
Authorization: Bearer {token}

// Обновить профиль
PUT /api/users/profile
Authorization: Bearer {token}
{
  firstName: "Иван",
  lastName: "Смирнов",
  avatar: "https://..."
}

// Добавить адрес
POST /api/users/addresses
Authorization: Bearer {token}
{
  label: "home",
  fullAddress: "ул. Абая 123, квартира 45",
  city: "Алматы",
  postalCode: "050000"
}

// Мои заказы
GET /api/users/orders
Authorization: Bearer {token}
```

### Платежи
```javascript
// Обработать платеж
POST /api/payments/process/{orderId}
{
  paymentMethod: "kaspi"
}

// Статус платежа
GET /api/payments/status/{orderId}
```

### Отзывы
```javascript
// Создать отзыв
POST /api/reviews/{productId}/create
Authorization: Bearer {token}
{
  title: "Отличная форма!",
  comment: "Качество хорошее, сидит как надо",
  rating: 5,
  detailedRating: {
    quality: 5,
    fitSize: 4,
    material: 5,
    durability: 5
  },
  wouldRecommend: true
}

// Отметить отзыв как полезный
POST /api/reviews/{reviewId}/helpful
Authorization: Bearer {token}
{
  isHelpful: true
}
```

---

## 🔑 Примеры использования в JavaScript

### Пример 1: Загрузка товаров

```javascript
// Это уже работает в script_api_integrated.js
async function loadProducts() {
    const response = await apiCall('/products?category=boys&limit=12');
    State.products = response.data;
    renderProducts();
}
```

### Пример 2: Регистрация

```html
<form onsubmit="handleRegister(event)">
  <input id="firstName" placeholder="Имя" required>
  <input id="lastName" placeholder="Фамилия" required>
  <input id="email" type="email" placeholder="Email" required>
  <input id="phone" placeholder="Номер телефона" required>
  <input id="password" type="password" placeholder="Пароль" required>
  <button type="submit">Зарегистрироваться</button>
</form>

<script>
async function handleRegister(event) {
    event.preventDefault();
    
    try {
        const response = await register(
            document.getElementById('firstName').value,
            document.getElementById('lastName').value,
            document.getElementById('email').value,
            document.getElementById('phone').value,
            document.getElementById('password').value
        );
        
        console.log('Registration successful!', response);
        // Redirect to verification page
        window.location.href = '/verify-phone.html';
    } catch (error) {
        console.error('Registration failed:', error);
    }
}
</script>
```

### Пример 3: Создание заказа

```javascript
async function handleCheckout() {
    try {
        const order = await createOrder(
            {
                fullName: 'Иван Иванов',
                fullAddress: 'ул. Абая 123',
                city: 'Алматы',
                phone: '+77123456789'
            },
            {
                fullName: 'Иван Иванов',
                fullAddress: 'ул. Абая 123',
                city: 'Алматы'
            },
            'kaspi' // 'kaspi', 'cloudpayments', 'bank_transfer'
        );
        
        console.log('Order created:', order);
        
        // Redirect to payment
        await processPayment(order._id, 'kaspi');
    } catch (error) {
        console.error('Checkout failed:', error);
    }
}
```

---

## 📝 Структура файлов

```
catalog (2)/
├── frontend files (ваши HTML, CSS)
├── script.js (исходный скрипт)
├── script_api_integrated.js (новый скрипт с API)
├── backend/
│   ├── server.js (основной файл)
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── payments.js
│   │   ├── reviews.js
│   │   ├── cart.js
│   │   └── admin.js
│   ├── utils/
│   │   ├── sms.js
│   │   └── email.js
│   └── FRONTEND_API_INTEGRATION.js (класс для фронтенда)
├── INSTALLATION_GUIDE.md
└── QUICK_START.md (этот файл)
```

---

## 🧪 Тестирование API

### Используя cURL (Windows PowerShell)

```powershell
# Регистрация
$body = @{
    firstName = "Тест"
    lastName = "Пользователь"
    email = "test@example.com"
    phone = "+77123456789"
    password = "test123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
    -Method POST `
    -Body $body `
    -ContentType "application/json"
```

### Используя Postman

1. Импортируйте collection: [Postman Collection]
2. Установите environment:
   - `API_URL`: http://localhost:5000/api
   - `TOKEN`: (заполнится автоматически после логина)
3. Тестируйте endpoints!

### Используя VS Code REST Client

Создайте файл `test.http`:

```http
### Регистрация
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "Тест",
  "lastName": "Пользователь",
  "email": "test@example.com",
  "phone": "+77123456789",
  "password": "test123"
}

### Логин
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "test123"
}

### Получить товары
GET http://localhost:5000/api/products?category=boys&limit=12

### Получить товар
GET http://localhost:5000/api/products/PRODUCT_ID_HERE
```

---

## 🎯 Следующие шаги

### 1. Immediately
- [ ] Тестируйте API endpoints
- [ ] Убедитесь, что фронтенд загружает товары с сервера
- [ ] Проверьте работу корзины

### 2. Настройка внешних сервисов (1-2 дня)
- [ ] Twilio для SMS (https://www.twilio.com)
- [ ] Почта (Gmail App Password или другой SMTP)
- [ ] Kaspi Pay (для Казахстана)

### 3. Улучшения (1 неделя)
- [ ] Админ-панель на React/Vue для управления товарами
- [ ] Уведомления в Telegram
- [ ] Интеграция доставки (Казпочта, СДЭК)
- [ ] Безопасность: добавить валидацию, rate limiting, CORS

### 4. Production (2-3 недели)
- [ ] Deploy на VPS/Render/Heroku
- [ ] SSL сертификат (Let's Encrypt)
- [ ] DNS и домен
- [ ] Мониторинг и логирование (Sentry)

---

## ❓ FAQ

**Q: Как работает аутентификация?**
A: После логина пользователь получает JWT токен, который сохраняется в localStorage и отправляется со всеми защищенными запросами.

**Q: Где хранятся товары?**
A: В MongoDB. Сначала загрузите ваш JSON в MongoDB, затем все запросы идут из БД.

**Q: Можно ли использовать это без API?**
A: Да, старый script.js все еще работает с локальным JSON. Но API рекомендуется для production.

**Q: Как добавлять товары?**
A: Есть API endpoint `/api/admin/products` для админов. Позже можно сделать админ-панель на React.

**Q: Какой хостинг использовать?**
A: Render.com, Heroku, DigitalOcean, AWS - выбирайте любой. Инструкции в INSTALLATION_GUIDE.md

---

## 📞 Поддержка

Если возникли проблемы:

1. Проверьте логи в терминале
2. Посмотрите консоль браузера (F12)
3. Убедитесь, что:
   - MongoDB запущена
   - Port 5000 свободен
   - .env файл заполнен правильно

---

**🎉 Готово! Теперь у вас есть полноценный e-commerce проект с back-end!**

Для детальной информации смотрите `INSTALLATION_GUIDE.md` и документацию API в `backend/README.md`
