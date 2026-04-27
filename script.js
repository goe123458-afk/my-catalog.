// ==================== СОСТОЯНИЕ ПРИЛОЖЕНИЯ ====================
const State = {
    products: [],
    filtered: [],
    cart: JSON.parse(localStorage.getItem('mektep_cart')) || [],
    favorites: JSON.parse(localStorage.getItem('mektep_favs')) || [],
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

// ==================== ИНИЦИАЛИЗАЦИЯ ====================
document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    initSlider();
    setupEventListeners();
    applyFilters();
    updateUI();
});

// ==================== ЗАГРУЗКА ТОВАРОВ ====================
async function loadProducts() {
    try {
        const response = await fetch('mektepforma_400_products (1).json');
        const data = await response.json();
        
        State.products = data.map((item, index) => ({
            id: item.id || index,
            name: item.name || "Школьная форма",
            price: parseInt(item.price) || 12000,
            category: item.category || ['boys', 'girls', 'set', 'accessories'][index % 4],
            image: item.image && !item.image.startsWith('http') ? item.image : (item.image || generateRandomImage()),
            description: item.description || "Высококачественная школьная форма, соответствующая государственным стандартам.",
            size: item.size || 'Универсальный размер',
            rating: Math.floor(Math.random() * 2) + 4,
            reviews: Math.floor(Math.random() * 200) + 10,
            isNew: Math.random() > 0.7,
            discount: Math.random() > 0.8 ? Math.floor(Math.random() * 20) + 5 : 0
        }));
    } catch (err) {
        console.warn("Ошибка загрузки JSON");
        State.products = Array.from({length: 50}, (_, i) => ({
            id: i,
            name: `Товар ${i+1}`,
            price: 8000 + i * 300,
            category: ['boys', 'girls', 'set', 'accessories'][i % 4],
            image: generateRandomImage(),
            description: "Демонстрационный товар",
            size: ['116', '128', '140', '152'][i % 4],
            rating: 4 + Math.random(),
            reviews: 50 + i,
            isNew: Math.random() > 0.7,
            discount: Math.random() > 0.8 ? 10 : 0
        }));
    }
}

function generateRandomImage() {
    const urls = [
        'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=60',
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=60',
        'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?auto=format&fit=crop&w=500&q=60',
        'https://images.unsplash.com/photo-1505040491490-9c9595577bae?auto=format&fit=crop&w=500&q=60',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=60'
    ];
    return urls[Math.floor(Math.random() * urls.length)];
}

// ==================== УПРАВЛЕНИЕ СОБЫТИЯМИ ====================
function setupEventListeners() {
    // Поиск
    document.getElementById('search-input').addEventListener('input', (e) => {
        State.filters.query = e.target.value.toLowerCase();
        State.page = 1;
        applyFilters();
    });

    document.getElementById('header-search').addEventListener('input', (e) => {
        State.filters.query = e.target.value.toLowerCase();
        State.page = 1;
        applyFilters();
        document.querySelector('[data-category="all"]').click();
    });

    // Категории
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            State.filters.category = btn.dataset.category;
            State.page = 1;
            applyFilters();
        });
    });

    // Цена
    document.getElementById('min-price').addEventListener('change', () => {
        State.filters.minPrice = parseInt(document.getElementById('min-price').value) || 0;
        State.page = 1;
        applyFilters();
    });

    document.getElementById('max-price').addEventListener('change', () => {
        State.filters.maxPrice = parseInt(document.getElementById('max-price').value) || 50000;
        State.page = 1;
        applyFilters();
    });

    document.getElementById('price-range')?.addEventListener('input', (e) => {
        const val = e.target.value;
        document.getElementById('max-price').value = val;
        State.filters.maxPrice = parseInt(val) || 50000;
        State.page = 1;
        applyFilters();
    });

    // Размер
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            if (btn.classList.contains('active') === false) {
                btn.classList.add('active');
                State.filters.size = btn.dataset.size;
            } else {
                State.filters.size = null;
            }
            State.page = 1;
            applyFilters();
        });
    });

    // Сбросить фильтры
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        State.filters = {
            category: 'all',
            query: '',
            minPrice: 0,
            maxPrice: 50000,
            sort: 'popularity',
            size: null
        };
        document.getElementById('search-input').value = '';
        document.getElementById('min-price').value = '0';
        document.getElementById('max-price').value = '50000';
        document.getElementById('price-range').value = '50000';
        document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
        document.querySelector('[data-category="all"]').classList.add('active');
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('sort-select').value = 'popularity';
        State.page = 1;
        applyFilters();
    });

    // Сортировка
    document.getElementById('sort-select').addEventListener('change', (e) => {
        State.filters.sort = e.target.value;
        State.page = 1;
        applyFilters();
    });

    // Корзина и избранное
    document.getElementById('cart-btn').addEventListener('click', () => {
        document.getElementById('cart-sidebar').classList.add('show');
        renderCart();
    });

    document.getElementById('favorites-btn').addEventListener('click', () => {
        document.getElementById('favorites-sidebar').classList.add('show');
        renderFavorites();
    });

    // Закрытие сайдбаров и модалей
    document.querySelectorAll('.close-sidebar').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sidebar').forEach(s => s.classList.remove('show'));
        });
    });

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('product-modal').classList.remove('show');
        });
    });

    // Закрытие при клике вне модаля
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('product-modal');
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Количество товара в модале
    document.getElementById('qty-plus')?.addEventListener('click', () => {
        const input = document.getElementById('modal-qty');
        input.value = parseInt(input.value) + 1;
    });

    document.getElementById('qty-minus')?.addEventListener('click', () => {
        const input = document.getElementById('modal-qty');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });
}

// ==================== ФИЛЬТРАЦИЯ И СОРТИРОВКА ====================
function applyFilters() {
    let result = State.products.filter(p => {
        const matchCat = State.filters.category === 'all' || p.category === State.filters.category;
        const matchSearch = p.name.toLowerCase().includes(State.filters.query);
        const matchPrice = p.price >= State.filters.minPrice && p.price <= State.filters.maxPrice;
        const matchSize = !State.filters.size || p.size === State.filters.size;
        return matchCat && matchSearch && matchPrice && matchSize;
    });

    // Сортировка
    switch(State.filters.sort) {
        case 'price-low':
            result.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            result.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            result.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
            break;
        case 'rating':
            result.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            result = result.filter(p => p.isNew);
            break;
    }

    State.filtered = result;
    State.page = 1;
    renderProducts();
    updateProductsCount();
}

// ==================== ОТРИСОВКА ТОВАРОВ ====================
function renderProducts() {
    const grid = document.getElementById('featured-grid');
    const start = (State.page - 1) * State.perPage;
    const end = start + State.perPage;
    const slice = State.filtered.slice(start, end);

    if (slice.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #666;"><i class="fas fa-inbox" style="font-size: 4rem; margin-bottom: 20px; display: block; opacity: 0.5;"></i><p style="font-size: 1.1rem;">Товары не найдены. Попробуйте изменить фильтры</p></div>';
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    grid.innerHTML = slice.map(p => {
        const isFav = State.favorites.some(f => f.id === p.id);
        const discountedPrice = p.discount ? Math.round(p.price * (100 - p.discount) / 100) : p.price;
        
        return `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${p.image}" alt="${p.name}" onclick="openProduct(${p.id})" style="cursor: pointer;">
                    ${p.isNew ? '<div class="product-badge new">Новое</div>' : ''}
                    ${p.discount ? `<div class="product-badge discount">-${p.discount}%</div>` : ''}
                    <button class="favorite-btn-card ${isFav ? 'active' : ''}" onclick="toggleFavorite(${p.id}, event)" title="${isFav ? 'Удалить из избранного' : 'Добавить в избранное'}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="product-card-body">
                    <div class="product-category">${translateCategory(p.category)}</div>
                    <h3 onclick="openProduct(${p.id})" style="cursor: pointer;">${p.name}</h3>
                    <div class="product-rating">
                        <div class="stars">
                            ${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}
                            ${p.rating % 1 > 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
                        </div>
                        <span>(${p.reviews})</span>
                    </div>
                    <div class="product-price">
                        ${p.discount ? `<span class="product-price-original">${p.price.toLocaleString()} ₸</span>` : ''}
                        ${discountedPrice.toLocaleString()} ₸
                    </div>
                    <button class="button button-primary" style="width: 100%; margin-top: auto;" onclick="openProduct(${p.id})">
                        <i class="fas fa-shopping-cart"></i> В корзину
                    </button>
                </div>
            </div>
        `;
    }).join('');

    renderPagination();
}

function updateProductsCount() {
    document.getElementById('products-count').innerText = State.filtered.length;
}

function translateCategory(cat) {
    const translations = {
        'boys': 'Мальчикам',
        'girls': 'Девочкам',
        'set': 'Комплекты',
        'accessories': 'Аксессуары',
        'Рубашки': 'Рубашки',
        'Жилеты': 'Жилеты'
    };
    return translations[cat] || cat;
}

// ==================== ПАГИНАЦИЯ ====================
function renderPagination() {
    const nav = document.getElementById('pagination');
    const total = Math.ceil(State.filtered.length / State.perPage);
    
    if (total <= 1) {
        nav.innerHTML = '';
        return;
    }
    
    let html = '';
    
    if (State.page > 1) {
        html += `<button class="page-btn" onclick="setPage(${State.page - 1})">← Назад</button>`;
    }
    
    for (let i = 1; i <= total; i++) {
        if (i === 1 || i === total || (i >= State.page - 1 && i <= State.page + 1)) {
            html += `<button class="page-btn ${i === State.page ? 'active' : ''}" onclick="setPage(${i})">${i}</button>`;
        } else if (i === State.page - 2 || i === State.page + 2) {
            html += `<span style="padding: 10px 5px;">...</span>`;
        }
    }
    
    if (State.page < total) {
        html += `<button class="page-btn" onclick="setPage(${State.page + 1})">Вперед →</button>`;
    }
    
    nav.innerHTML = html;
}

function setPage(p) {
    State.page = p;
    renderProducts();
    window.scrollTo({ top: 800, behavior: 'smooth' });
}

// ==================== КОРЗИНА ====================
function addToCart(id) {
    const p = State.products.find(x => x.id === id);
    if (!p) return;
    State.cart.push({...p});
    save();
    updateUI();
    showToast("✓ Товар добавлен в корзину!");
}

function removeFromCart(i) {
    const item = State.cart[i];
    State.cart.splice(i, 1);
    save();
    updateUI();
    renderCart();
    showToast(`Удалено из корзины`);
}

function renderCart() {
    const list = document.getElementById('cart-list');
    
    if (State.cart.length === 0) {
        list.innerHTML = '<div style="padding: 40px 20px; text-align: center; color: #999;"><i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 10px; display: block; opacity: 0.3;"></i>Ваша корзина пуста</div>';
        document.getElementById('cart-items-count').innerText = '0';
        document.getElementById('cart-total-sum').innerText = '0 ₸';
        document.getElementById('cart-final-sum').innerText = '0 ₸';
        return;
    }
    
    let total = 0;
    list.innerHTML = State.cart.map((p, i) => {
        total += p.price;
        return `
            <div class="favorite-item">
                <img src="${p.image}" alt="${p.name}">
                <div>
                    <h4>${p.name}</h4>
                    <b>${p.price.toLocaleString()} ₸</b>
                </div>
                <button onclick="removeFromCart(${i})" title="Удалить">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
    
    document.getElementById('cart-items-count').innerText = State.cart.length;
    document.getElementById('cart-total-sum').innerText = total.toLocaleString() + ' ₸';
    document.getElementById('cart-final-sum').innerText = total.toLocaleString() + ' ₸';
}

// ==================== ИЗБРАННОЕ ====================
function toggleFavorite(id, event) {
    if (event) event.stopPropagation();
    
    const idx = State.favorites.findIndex(f => f.id === id);
    if(idx > -1) {
        State.favorites.splice(idx, 1);
        showToast("♡ Удалено из избранного");
    } else {
        State.favorites.push(State.products.find(p => p.id === id));
        showToast("♥ Добавлено в избранное!");
    }
    save();
    updateUI();
    renderProducts();
}

function renderFavorites() {
    const list = document.getElementById('favorites-list');
    
    if (State.favorites.length === 0) {
        list.innerHTML = '<div style="padding: 40px 20px; text-align: center; color: #999;"><i class="fas fa-heart" style="font-size: 3rem; margin-bottom: 10px; display: block; opacity: 0.3; color: #ddd;"></i>Избранное пусто</div>';
        return;
    }
    
    list.innerHTML = State.favorites.map((p, i) => `
        <div class="favorite-item">
            <img src="${p.image}" alt="${p.name}" onclick="openProduct(${p.id})" style="cursor: pointer;">
            <div onclick="openProduct(${p.id})" style="cursor: pointer;">
                <h4>${p.name}</h4>
                <b>${p.price.toLocaleString()} ₸</b>
            </div>
            <button onclick="addToCart(${p.id}); showToast('Добавлено в корзину!');" title="Добавить в корзину">
                <i class="fas fa-plus"></i>
            </button>
        </div>
    `).join('');
}

// ==================== СЛАЙДЕР ====================
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('sliderDots');
    let current = 0;

    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    });

    const goToSlide = (n) => {
        if (slides[current]) slides[current].classList.remove('active');
        current = (n + slides.length) % slides.length;
        if (slides[current]) slides[current].classList.add('active');
        updateDots();
    };

    const updateDots = () => {
        const dots = document.querySelectorAll('.slider-dot');
        dots.forEach((d, i) => {
            d.classList.toggle('active', i === current);
            d.style.transform = i === current ? 'scale(1.3)' : 'scale(1)';
        });
    };

    document.getElementById('nextSlide').onclick = () => {
        clearAutoSlide();
        goToSlide(current + 1);
        startAutoSlide();
    };

    document.getElementById('prevSlide').onclick = () => {
        clearAutoSlide();
        goToSlide(current - 1);
        startAutoSlide();
    };

    const startAutoSlide = () => {
        State.sliderAutoInterval = setInterval(() => {
            goToSlide(current + 1);
        }, 6000);
    };

    const clearAutoSlide = () => {
        if (State.sliderAutoInterval) {
            clearInterval(State.sliderAutoInterval);
        }
    };

    const slider = document.getElementById('mainSlider');
    slider.addEventListener('mouseenter', clearAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);

    startAutoSlide();
}

// ==================== МОДАЛЬНОЕ ОКНО ТОВАРА ====================
function openProduct(id) {
    const p = State.products.find(x => x.id === id);
    if (!p) return;

    const isFav = State.favorites.some(f => f.id === id);
    const discountedPrice = p.discount ? Math.round(p.price * (100 - p.discount) / 100) : p.price;

    document.getElementById('modal-product-name').innerText = p.name;
    document.getElementById('modal-category').innerText = translateCategory(p.category);
    document.getElementById('modal-product-price').innerHTML = `
        ${p.discount ? `<span style="text-decoration: line-through; color: #999; margin-right: 10px;">${p.price.toLocaleString()}</span>` : ''}
        <span style="color: var(--primary);">${discountedPrice.toLocaleString()} ₸</span>
    `;
    document.getElementById('modal-product-image').src = p.image;
    document.getElementById('modal-product-description').innerText = p.description;
    document.getElementById('modal-stars').innerHTML = `
        ${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}
        ${p.rating % 1 > 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
    `;

    if (p.isNew) {
        document.getElementById('modal-badge').innerText = 'НОВОЕ';
        document.getElementById('modal-badge').style.display = 'block';
    } else if (p.discount) {
        document.getElementById('modal-badge').innerText = `-${p.discount}%`;
        document.getElementById('modal-badge').style.display = 'block';
    } else {
        document.getElementById('modal-badge').style.display = 'none';
    }

    document.getElementById('modal-add-to-favorites').classList.toggle('active', isFav);
    document.getElementById('modal-add-to-favorites').onclick = () => toggleFavorite(p.id);

    document.getElementById('modal-qty').value = 1;
    document.getElementById('modal-add-to-cart').onclick = () => {
        const qty = parseInt(document.getElementById('modal-qty').value) || 1;
        for (let i = 0; i < qty; i++) {
            addToCart(p.id);
        }
        setTimeout(() => {
            document.getElementById('product-modal').classList.remove('show');
        }, 300);
    };

    document.getElementById('product-modal').classList.add('show');
}

// ==================== УВЕДОМЛЕНИЯ ====================
function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => {
        t.style.opacity = '0';
        setTimeout(() => t.remove(), 300);
    }, 2500);
}

// ==================== ОФОРМЛЕНИЕ ЗАКАЗА ====================
function checkoutOrder() {
    if (State.cart.length === 0) {
        showToast("⚠ Ваша корзина пуста!");
        return;
    }

    const total = State.cart.reduce((sum, item) => sum + item.price, 0);

    showOrderConfirmation(total);
}

function showOrderConfirmation(total) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 4000;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 500px; width: 90%; box-shadow: 0 20px 60px rgba(0,0,0,0.3); animation: slideUp 0.4s ease;">
            <div style="text-align: center; margin-bottom: 30px;">
                <i class="fas fa-box-open" style="font-size: 3rem; color: var(--primary); margin-bottom: 15px; display: block;"></i>
                <h2 style="font-size: 1.8rem; color: #1a1a1a; margin-bottom: 10px;">Подтверждение заказа</h2>
                <p style="color: #666; font-size: 0.95rem;">Проверьте всю информацию</p>
            </div>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 15px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #e8e8e8;">
                    <span style="color: #666;">Количество товаров:</span>
                    <span style="font-weight: 700; color: #1a1a1a;">${State.cart.length}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 1.3rem; font-weight: 800;">
                    <span style="color: #1a1a1a;">Сумма заказа:</span>
                    <span style="color: var(--primary);">${total.toLocaleString()} ₸</span>
                </div>
            </div>

            <div style="background: #f0f9ff; padding: 15px; border-radius: 12px; margin-bottom: 25px; border-left: 4px solid var(--primary);">
                <p style="color: #1a3a5c; font-size: 0.9rem; margin: 0;">
                    <i class="fas fa-info-circle" style="margin-right: 10px;"></i>
                    Менеджер свяжется для подтверждения в течение часа.
                </p>
            </div>

            <div style="display: flex; gap: 15px;">
                <button onclick="this.closest('div').parentElement.remove();" style="flex: 1; padding: 14px; border-radius: 12px; border: 1px solid #e8e8e8; background: white; color: #1a1a1a; cursor: pointer; font-weight: 600; transition: 0.3s;">
                    Вернуться
                </button>
                <button onclick="completeOrder(this)" style="flex: 1; padding: 14px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white; cursor: pointer; font-weight: 600; transition: 0.3s;">
                    Оформить
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function completeOrder(btn) {
    if (State.cart.length === 0) return;

    const total = State.cart.reduce((sum, item) => sum + item.price, 0);
    const modal = btn.closest('div').parentElement;

    modal.style.animation = 'fadeIn 0.3s ease reverse';
    setTimeout(() => modal.remove(), 300);

    setTimeout(() => {
        showOrderSuccess(total);
    }, 300);
}

function showOrderSuccess(total) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 4000;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 500px; width: 90%; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.3); animation: slideUp 0.4s ease;">
            <div style="font-size: 4rem; margin-bottom: 20px; animation: scaleIn 0.5s ease;">✓</div>
            <h2 style="font-size: 1.8rem; color: var(--success); margin-bottom: 10px;">Заказ принят!</h2>
            <p style="color: #666; margin-bottom: 15px; font-size: 0.95rem;">Спасибо за ваш выбор!</p>

            <div style="background: #f0fdf4; padding: 20px; border-radius: 15px; margin-bottom: 25px; border-left: 4px solid var(--success);">
                <p style="color: #15803d; margin: 0; font-weight: 600; margin-bottom: 5px;">
                    <i class="fas fa-phone-alt" style="margin-right: 10px;"></i>
                    Статус: Ожидание подтверждения
                </p>
                <p style="color: #16a34a; margin-top: 8px; font-size: 0.85rem;">
                    Менеджер свяжется для уточнения детей доставки.
                </p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 25px; text-align: left;">
                <p style="color: #666; font-size: 0.85rem; margin: 5px 0;"><strong>Сумма:</strong> ${total.toLocaleString()} ₸</p>
                <p style="color: #666; font-size: 0.85rem; margin: 5px 0;"><strong>Товаров:</strong> ${State.cart.length}</p>
                <p style="color: #666; font-size: 0.85rem; margin: 5px 0;"><strong>Время:</strong> ${new Date().toLocaleString('ru-KZ')}</p>
            </div>

            <button onclick="this.closest('div').parentElement.remove(); location.reload();" style="width: 100%; padding: 14px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white; cursor: pointer; font-weight: 600; transition: 0.3s;">
                Вернуться в магазин
            </button>
        </div>
    `;

    document.body.appendChild(modal);

    State.cart = [];
    save();
    updateUI();
    document.getElementById('cart-sidebar').classList.remove('show');
}

// ==================== СОХРАНЕНИЕ И ОБНОВЛЕНИЕ UI ====================
function save() {
    localStorage.setItem('mektep_cart', JSON.stringify(State.cart));
    localStorage.setItem('mektep_favs', JSON.stringify(State.favorites));
}

function updateUI() {
    document.getElementById('cart-count').innerText = State.cart.length;
    document.getElementById('favorites-count').innerText = State.favorites.length;
}

// ==================== БЫСТРЫЙ ПЕРЕХОД ПО КАТЕГОРИЯМ ====================
function setCategory(cat) {
    State.filters.category = cat;
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === cat);
    });
    State.page = 1;
    applyFilters();
    window.scrollTo({ top: 800, behavior: 'smooth' });
}

