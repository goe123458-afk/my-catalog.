# MEKTEP FORMA - Installation & Deployment Guide

## Prerequisites

- Node.js 14+ ([Download](https://nodejs.org/))
- MongoDB 4.4+ ([Download](https://www.mongodb.com/try/download/community) или используйте MongoDB Atlas в облаке)
- npm или yarn

## Шаг 1: Установка Back-End

```bash
# 1. Перейдите в папку backend
cd backend

# 2. Установите зависимости
npm install

# 3. Скопируйте .env.example в .env и отредактируйте переменные
cp .env.example .env

# 4. Отредактируйте .env с вашими реальными ключами API
# - Установите MONGODB_URI
# - Добавьте Twilio credentials для SMS
# - Добавьте SMTP параметры для email
# - И другие API ключи
```

## Шаг 2: Настройка базы данных

### Вариант A: MongoDB Atlas (облако)

1. Создайте аккаунт на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Создайте cluster (бесплатный tier доступен)
3. Получите connection string вроде: `mongodb+srv://user:password@cluster.mongodb.net/mektepforma`
4. Вставьте в MONGODB_URI в .env

### Вариант B: MongoDB локально

```bash
# Install MongoDB
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
# Mac: brew install mongodb-community
# Linux: https://docs.mongodb.com/manual/administration/install-on-linux/

# Start MongoDB
mongod
```

### Импорт данных товаров

```bash
# Импортируйте ваши товары из JSON
mongoimport --db mektepforma --collection products \\
  --file mektepforma_400_products.json \\
  --jsonArray \\
  --uri "mongodb://localhost:27017"

# Или для MongoDB Atlas
mongoimport --uri "mongodb+srv://user:password@cluster.mongodb.net/mektepforma" \\
  --collection products \\
  --file mektepforma_400_products.json \\
  --jsonArray
```

## Шаг 3: Запуск сервера

```bash
# Для разработки (с hot reload через nodemon)
npm run dev

# Для production
npm start

# Server запустится на http://localhost:5000
```

## Шаг 4: Интеграция с Front-End

1. Скопируйте файл `FRONTEND_API_INTEGRATION.js` в папку `js` вашего фронтенда
2. Импортируйте в ваши HTML файлы:

```html
<script src="FRONTEND_API_INTEGRATION.js"></script>
```

3. Обновите ваши скрипты для работы с API:

```javascript
// Вместо локальной загрузки JSON:
// OLD: loadProducts() -> fetch('mektepforma_400_products.json')
// NEW: loadProducts() -> api.getProducts()

async function loadProducts() {
    try {
        const response = await api.getProducts({ 
            category: 'all',
            limit: 12 
        });
        State.products = response.data;
        applyFilters();
    } catch (error) {
        console.error('Error loading products:', error);
    }
}
```

## Шаг 5: Настройка внешних сервисов

### Twilio (SMS верификация)

1. Создайте аккаунт на [Twilio](https://www.twilio.com)
2. Получите Account SID, Auth Token, и Phone Number
3. Добавьте в .env:
```
TWILIO_ACCOUNT_SID=xxxxx
TWILIO_AUTH_TOKEN=xxxxx
TWILIO_PHONE_NUMBER=+1234567890
```

### Email (SMTP)

```
# Google Gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password  # Используйте App Password, не обычный пароль!
```

### Kaspi Pay (Казахстан)

1. Создайте merchant на [Kaspi Pay](https://kaspi.kz)
2. Получите credentials
3. Добавьте в .env

## Шаг 6: Deployment на VPS/Хостинг

### Вариант 1: Heroku

```bash
# Install Heroku CLI
# Deploy
heroku login
heroku create your-app-name
git push heroku main
```

### Вариант 2: Render.com

1. Зарегистрируйтесь на [Render.com](https://render.com)
2. Подключите ваш GitHub репозиторий
3. Создайте new Web Service
4. Выберите Node.js
5. Установите environment variables из .env
6. Deploy!

### Вариант 3: AWS EC2

```bash
# 1. Создайте EC2 instance (Ubuntu 20.04)
# 2. SSH в instance
ssh -i your-key.pem ubuntu@your-ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
sudo apt-get install -y mongodb-org

# 5. Clone your repo
git clone your-repo-url
cd mektepforma/backend

# 6. Install dependencies
npm install

# 7. Setup .env
cp .env.example .env
nano .env  # Edit with your credentials

# 8. Start with PM2
npm install -g pm2
pm2 start server.js --name mektepforma
pm2 save
pm2 startup
```

### Вариант 4: DigitalOcean

Аналогично AWS, но используйте DigitalOcean droplet вместо EC2.

## Шаг 7: SSL Certificate (HTTPS)

Используйте Let's Encrypt для бесплатного SSL сертификата:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d yourdomain.com
```

## Шаг 8: Domain & DNS

1. Купите домен (например, на Nameheap, GoDaddy, или Domain.kz)
2. Настройте DNS records для указания на ваш сервер
3. Настройте SSL для вашего домена

## Структура папок Back-End

```
backend/
├── server.js                 # Основной файл приложения
├── package.json              # Зависимости
├── .env.example              # Template переменных окружения
├── .gitignore                # Git ignore rules
├── models/                   # Mongoose schemas
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   └── Review.js
├── routes/                   # API routes
│   ├── auth.js
│   ├── users.js
│   ├── products.js
│   ├── orders.js
│   ├── payments.js
│   ├── reviews.js
│   ├── cart.js
│   └── admin.js
├── utils/                    # Helper functions
│   ├── sms.js
│   ├── email.js
│   └── constants.js
├── middleware/               # Custom middleware
├── config/                   # Configuration files
└── uploads/                  # User uploaded files
```

## Troubleshooting

### MongoDB Connection Error
- Проверьте MONGODB_URI в .env
- Убедитесь, что MongoDB запущена
- Проверьте IP whitelist на MongoDB Atlas

### Twilio SMS Not Sending
- Проверьте credentials в .env
- Убедитесь, что номер в правильном формате (+7...)
- Проверьте баланс в Twilio

### CORS Errors
- Убедитесь, что FRONTEND_URL правильно установлена в .env
- Проверьте console.log в browser for CORS error details

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

## Next Steps

1. ✅ Установите back-end
2. ⬜ Обновите фронтенд для использования API
3. ⬜ Создайте админ-панель (React/Vue/Angular)
4. ⬜ Настройте платежные шлюзы
5. ⬜ Развертайте на продакшене
6. ⬜ Настройте мониторинг и логирование
7. ⬜ Запустите маркетинг кампании

## Support

Для вопросов и поддержки:
- GitHub Issues: [ваш-репо/issues](https://github.com)
- Email: support@mektepforma.kz
- Telegram: @mektepforma_support
