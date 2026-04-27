// Инициализация Firebase (Пример конфигурации)
// Вам нужно будет заменить этот конфиг на свой из консоли Firebase (https://console.firebase.google.com/)

const firebaseConfig = {
    apiKey: "AIzaSy_YOUR_API_KEY_HERE",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
};

// Проверяем, вставил ли пользователь реальный конфиг
const isFirebaseConfigured = !firebaseConfig.apiKey.includes("YOUR_API_KEY");

let app, db, auth;

if (isFirebaseConfigured) {
    try {
        // Инициализация Firebase
        app = firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        auth = firebase.auth();
        console.log("Firebase успешно подключен!");
    } catch (e) {
        console.error("Ошибка подключения Firebase:", e);
    }
} else {
    console.warn("ВНИМАНИЕ: Firebase не настроен. Используется локальная симуляция базы данных и авторизации.");
}

// Глобальный объект для работы с БД и Авторизацией (единый интерфейс)
window.Backend = {
    isReal: isFirebaseConfigured,

    // ================== АВТОРИЗАЦИЯ ==================
    async login(email, password) {
        if (this.isReal) {
            return await auth.signInWithEmailAndPassword(email, password);
        } else {
            // Симуляция
            const users = JSON.parse(localStorage.getItem('bmc_users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            if (!user) throw new Error("Неверный email или пароль");
            localStorage.setItem('bmc_currentUser', JSON.stringify(user));
            return { user };
        }
    },

    async register(name, email, password) {
        if (this.isReal) {
            const userCred = await auth.createUserWithEmailAndPassword(email, password);
            // Сохраняем имя в профиль Firebase
            await userCred.user.updateProfile({ displayName: name });
            // Создаем документ в базе
            await db.collection("users").doc(userCred.user.uid).set({
                name: name,
                email: email,
                role: "user",
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            return userCred;
        } else {
            // Симуляция
            const users = JSON.parse(localStorage.getItem('bmc_users') || '[]');
            if (users.some(u => u.email === email)) throw new Error("Email уже занят");
            const newUser = { id: Date.now().toString(), name, email, password, role: 'user' };
            users.push(newUser);
            localStorage.setItem('bmc_users', JSON.stringify(users));
            localStorage.setItem('bmc_currentUser', JSON.stringify(newUser));
            return { user: newUser };
        }
    },

    async logout() {
        if (this.isReal) {
            return await auth.signOut();
        } else {
            localStorage.removeItem('bmc_currentUser');
            return true;
        }
    },

    getCurrentUser() {
        if (this.isReal) {
            return auth.currentUser;
        } else {
            return JSON.parse(localStorage.getItem('bmc_currentUser'));
        }
    },

    onAuthStateChanged(callback) {
        if (this.isReal) {
            auth.onAuthStateChanged(callback);
        } else {
            // Симуляция сразу вызывает коллбек
            const u = this.getCurrentUser();
            callback(u);
        }
    },

    // ================== ТОВАРЫ ==================
    async getProducts() {
        if (this.isReal) {
            const snapshot = await db.collection("products").get();
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } else {
            // Для локального режима используем существующий механизм из script_new.js
            return null; // Вернет null, чтобы script_new.js загрузил из JSON
        }
    },

    async addOrder(orderData) {
        if (this.isReal) {
            return await db.collection("orders").add({
                ...orderData,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        } else {
            const orders = JSON.parse(localStorage.getItem('bmc_orders') || '[]');
            orderData.id = Date.now().toString();
            orderData.createdAt = new Date().toISOString();
            orders.push(orderData);
            localStorage.setItem('bmc_orders', JSON.stringify(orders));
            return orderData;
        }
    }
};
