// ==================== UPDATED FRONTEND SCRIPT FOR API ====================
// Замените этот файл на существующий script.js или используйте как дополнение
// Этот скрипт работает с новым Back-End API вместо локального JSON

// ==================== API Configuration ====================
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('auth_token');

// ==================== STATE MANAGEMENT ====================
const State = {
    products: [],
    filtered: [],
    cart: JSON.parse(localStorage.getItem('mektep_cart')) || [],
    favorites: JSON.parse(localStorage.getItem('mektep_favs')) || [],
    currentUser: JSON.parse(localStorage.getItem('mektep_user')) || null,
    page: 1,
    perPage: 12,
    selectedSize: null,
    sliderAutoInterval: null,
    filters: {
        category: 'all',
        query: '',
        minPrice: 0,
        maxPrice: 50000,
        sort: 'popularity',
        size: null
    }
};

// ==================== API CALLS ====================
async function apiCall(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }

    try {
        const response = await fetch(url, {
            ...options,
            headers
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'API Error');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ==================== LOAD PRODUCTS ====================
async function loadProducts() {
    try {
        const params = new URLSearchParams({
            category: State.filters.category === 'all' ? '' : State.filters.category,
            limit: State.perPage,
            page: State.page,
            sort: State.filters.sort
        });

        const response = await apiCall(`/products?${params}`);
        State.products = response.data;
        
        console.log('✓ Products loaded:', State.products.length);
        applyFilters();
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback: show message to user
        showNotification('Ошибка при загрузке товаров. Пожалуйста, попробуйте позже.', 'error');
    }
}

// ==================== AUTHENTICATION ====================
async function register(firstName, lastName, email, phone, password) {
    try {
        const response = await apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ firstName, lastName, email, phone, password })
        });

        authToken = response.token;
        localStorage.setItem('auth_token', authToken);
        State.currentUser = response.user;
        localStorage.setItem('mektep_user', JSON.stringify(response.user));

        showNotification('Регистрация успешна! Проверьте SMS для верификации номера.', 'success');
        return response;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

async function login(email, password) {
    try {
        const response = await apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        authToken = response.token;
        localStorage.setItem('auth_token', authToken);
        State.currentUser = response.user;
        localStorage.setItem('mektep_user', JSON.stringify(response.user));

        showNotification('Добро пожаловать!', 'success');
        return response;
    } catch (error) {
        showNotification('Неверный email или пароль', 'error');
        throw error;
    }
}

async function logout() {
    authToken = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('mektep_user');
    State.currentUser = null;
    showNotification('Вы вышли из системы', 'success');
    window.location.href = '/';
}

async function verifyPhone(phone, code) {
    try {
        const response = await apiCall('/auth/verify-phone', {
            method: 'POST',
            body: JSON.stringify({ phone, code })
        });
        showNotification('Номер телефона верифицирован!', 'success');
        return response;
    } catch (error) {
        showNotification('Неверный код верификации', 'error');
        throw error;
    }
}

// ==================== USER PROFILE ====================
async function getUserProfile() {
    try {
        const response = await apiCall('/users/profile');
        State.currentUser = response.user;
        return response.user;
    } catch (error) {
        console.error('Error fetching profile:', error);
        throw error;
    }
}

async function updateUserProfile(data) {
    try {
        const response = await apiCall('/users/profile', {
            method: 'PUT',
            body: JSON.stringify(data)
        });
        State.currentUser = response.user;
        localStorage.setItem('mektep_user', JSON.stringify(response.user));
        showNotification('Профиль обновлён', 'success');
        return response.user;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

async function getUserOrders() {
    try {
        const response = await apiCall('/users/orders');
        return response.data || response;
    } catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
}

// ==================== CART MANAGEMENT ====================
function addToCart(product, quantity = 1, variant = null) {
    const cartItem = State.cart.find(item => 
        item.id === product.id && JSON.stringify(item.variant) === JSON.stringify(variant)
    );

    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        State.cart.push({
            id: product.id,
            productId: product._id || product.id,
            name: product.name,
            price: product.finalPrice || product.price,
            image: product.images?.[0]?.url || product.image,
            quantity,
            variant
        });
    }

    saveCart();
    showNotification(`${product.name} добавлен в корзину`, 'success');
    updateUI();
}

function removeFromCart(productId, variant = null) {
    State.cart = State.cart.filter(item => 
        !(item.id === productId && JSON.stringify(item.variant) === JSON.stringify(variant))
    );
    saveCart();
    updateUI();
}

function updateCartQuantity(productId, quantity, variant = null) {
    const item = State.cart.find(item => 
        item.id === productId && JSON.stringify(item.variant) === JSON.stringify(variant)
    );
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateUI();
    }
}

function saveCart() {
    localStorage.setItem('mektep_cart', JSON.stringify(State.cart));
}

function getCartTotal() {
    return State.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// ==================== ORDERS ====================
async function createOrder(shippingAddress, billingAddress, paymentMethod) {
    try {
        if (!State.currentUser) {
            throw new Error('Пожалуйста, войдите в систему');
        }

        const orderData = {
            items: State.cart.map(item => ({
                productId: item.productId,
                quantity: item.quantity,
                variant: item.variant
            })),
            shippingAddress,
            billingAddress,
            useShippingAsBilling: true,
            paymentMethod,
            shippingMethod: 'courier'
        };

        const response = await apiCall('/orders/create', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });

        // Clear cart after order creation
        State.cart = [];
        saveCart();

        showNotification('Заказ создан! Переходим к оплате...', 'success');
        return response.order;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

async function getOrder(orderId) {
    try {
        const response = await apiCall(`/orders/${orderId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching order:', error);
        throw error;
    }
}

async function cancelOrder(orderId) {
    try {
        const response = await apiCall(`/orders/${orderId}/cancel`, {
            method: 'POST'
        });
        showNotification('Заказ отменён', 'success');
        return response.order;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

// ==================== REVIEWS ====================
async function createReview(productId, reviewData) {
    try {
        const response = await apiCall(`/reviews/${productId}/create`, {
            method: 'POST',
            body: JSON.stringify(reviewData)
        });
        showNotification('Отзыв отправлен на модерацию', 'success');
        return response.review;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

async function getProductReviews(productId) {
    try {
        const response = await apiCall(`/reviews/${productId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return [];
    }
}

// ==================== PAYMENTS ====================
async function processPayment(orderId, paymentMethod) {
    try {
        const response = await apiCall(`/payments/process/${orderId}`, {
            method: 'POST',
            body: JSON.stringify({ paymentMethod })
        });

        if (response.redirectUrl) {
            // Redirect to payment gateway
            window.location.href = response.redirectUrl;
        }

        return response;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

// ==================== SEARCH & FILTER ====================
async function searchProducts(query) {
    try {
        const params = new URLSearchParams({
            q: query,
            category: State.filters.category === 'all' ? '' : State.filters.category,
            minPrice: State.filters.minPrice,
            maxPrice: State.filters.maxPrice
        });

        const response = await apiCall(`/products/search/advanced?${params}`);
        State.products = response.data;
        State.filtered = response.data;
    } catch (error) {
        console.error('Error searching products:', error);
    }
}

function applyFilters() {
    let filtered = State.products;

    // Apply search query
    if (State.filters.query) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(State.filters.query) ||
            p.description.toLowerCase().includes(State.filters.query)
        );
    }

    // Apply price filter
    filtered = filtered.filter(p =>
        p.finalPrice >= State.filters.minPrice && p.finalPrice <= State.filters.maxPrice
    );

    // Apply sorting
    switch(State.filters.sort) {
        case 'price-asc':
            filtered.sort((a, b) => a.finalPrice - b.finalPrice);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.finalPrice - a.finalPrice);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            break;
    }

    State.filtered = filtered;
    renderProducts();
}

// ==================== UI RENDERING ====================
function renderProducts() {
    const productsContainer = document.querySelector('[data-products]') || document.getElementById('products-container');
    if (!productsContainer) return;

    productsContainer.innerHTML = State.filtered.map(product => `
        <div class="product-card" data-product-id="${product._id || product.id}">
            <div class="product-image">
                <img src="${product.images?.[0]?.url || product.image}" alt="${product.name}" loading="lazy">
                ${product.discount > 0 ? `<span class="discount">-${product.discount}%</span>` : ''}
                ${product.isNew ? '<span class="new-badge">New</span>' : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="description">${product.shortDescription || product.description.substring(0, 100)}</p>
                <div class="rating">
                    <span class="stars">${'★'.repeat(Math.round(product.rating))}</span>
                    <span class="reviews">(${product.reviewCount || 0})</span>
                </div>
                <div class="price">
                    ${product.discount > 0 ? `<span class="original">${product.price.toLocaleString()} ₸</span>` : ''}
                    <span class="final">${product.finalPrice.toLocaleString()} ₸</span>
                </div>
                <div class="actions">
                    <button class="btn btn-primary" onclick="addToCart(${JSON.stringify(product)})">
                        🛒 В корзину
                    </button>
                    <button class="btn btn-secondary" onclick="viewProduct('${product._id || product.id}')">
                        👁️ Подробнее
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateUI() {
    // Update cart count
    const cartCount = document.querySelector('[data-cart-count]');
    if (cartCount) {
        cartCount.textContent = State.cart.length;
    }

    // Update cart total
    const cartTotal = document.querySelector('[data-cart-total]');
    if (cartTotal) {
        cartTotal.textContent = getCartTotal().toLocaleString() + ' ₸';
    }

    // Update user info
    const userInfo = document.querySelector('[data-user-info]');
    if (userInfo && State.currentUser) {
        userInfo.innerHTML = `Привет, ${State.currentUser.firstName}!`;
    }
}

// ==================== UTILITIES ====================
function showNotification(message, type = 'info') {
    // Implement your notification system here
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    // Example: Show alert (replace with your notification component)
    // alert(message);
}

function viewProduct(productId) {
    window.location.href = `/product.html?id=${productId}`;
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Loading products from API...');
    await loadProducts();
    setupEventListeners();
    updateUI();

    // Try to restore user session
    if (authToken && !State.currentUser) {
        try {
            await getUserProfile();
            updateUI();
        } catch (error) {
            console.error('Failed to restore session');
        }
    }
});

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Search
    const searchInput = document.getElementById('search-input') || document.querySelector('[data-search]');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            State.filters.query = e.target.value.toLowerCase();
            State.page = 1;
            applyFilters();
        });
    }

    // Category filters
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            State.filters.category = btn.dataset.category;
            State.page = 1;
            loadProducts();
        });
    });

    // Sort selector
    const sortSelect = document.querySelector('[data-sort]');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            State.filters.sort = e.target.value;
            applyFilters();
        });
    }

    // Price range
    const minPriceInput = document.querySelector('[data-min-price]');
    const maxPriceInput = document.querySelector('[data-max-price]');
    if (minPriceInput && maxPriceInput) {
        minPriceInput.addEventListener('change', (e) => {
            State.filters.minPrice = parseInt(e.target.value);
            applyFilters();
        });
        maxPriceInput.addEventListener('change', (e) => {
            State.filters.maxPrice = parseInt(e.target.value);
            applyFilters();
        });
    }
}

// ==================== EXPORTS ====================
// Make functions available globally for HTML onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.viewProduct = viewProduct;
window.login = login;
window.logout = logout;
window.register = register;
window.createOrder = createOrder;
window.createReview = createReview;
