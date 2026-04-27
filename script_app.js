const safeParse = (key) => { try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; } catch(e) { return []; } };
const State = {
    lang: 'ru', products: [], filtered: [],
    cart: safeParse('mektep_cart'),
    favorites: safeParse('mektep_favs'),
    page: 1, perPage: 16, activeProductId: null,
    isB2B: false, viewMode: 'grid',
    filters: { category: 'all', query: '', size: null, sort: 'popularity', tab: 'popular', school: 'all', gender: 'all', type: 'all' }
};

const i18n = {
    ru: {
        shipping_promo: "БЕСПЛАТНАЯ ДОСТАВКА ОТ 25,000 ₸ | ВОЗВРАТ 30 ДНЕЙ",
        search_placeholder: "Поиск по каталогу...",
        hero1_title: "ПЕРЕОСМЫСЛЕНИЕ ЭСТЕТИКИ", hero1_desc: "Искусно созданная одежда для большого города.", hero1_btn: "СМОТРЕТЬ ПРЕМЬЕРУ",
        hero3_title: "БАЗОВЫЙ ГАРДЕРОБ", hero3_desc: "Минимализм из высокотехнологичных материалов.", hero3_btn: "В КАТАЛОГ",
        marquee_text: "PREMIUM QUALITY ✦ FREE SHIPPING OVER 25,000 ₸ ✦ 30-DAY SECURE RETURNS ✦ NEW COLLECTION OUT NOW",
        stl_title: "СОБЕРИ ОБРАЗ", stl_desc: "Кликните на вещи, чтобы мгновенно купить элементы этого образа.",
        filter_cat: "КАТЕГОРИИ", filter_cat_all: "Все товары", filter_cat_uni: "Школьная форма", filter_cat_work: "Спецодежда", filter_cat_cas: "Повседневная", filter_cat_shoes: "Обувь", filter_cat_it: "IT Услуги",
        filter_size: "РАЗМЕР", sort_pop: "По популярности", sort_new: "Сначала новые", sort_low: "Сначала дешевые", sort_high: "Сначала дорогие",
        items_found: "ТОВАРОВ", sidebar_cart: "КОРЗИНА", sidebar_fav: "ИЗБРАННОЕ", sidebar_total: "Итого:", sidebar_checkout: "ОФОРМИТЬ ЗАКАЗ",
        modal_size_title: "Выберите размер", size_guide: "Таблица размеров", modal_add_cart: "В КОРЗИНУ", modal_reviews: "Отзывов",
        acc_details: "Характеристики продукта", acc_delivery: "Доставка и возврат", acc_delivery_text: "Стандартная доставка курьером 2-5 дней.",
        related_title: "ВАМ ТАКЖЕ ПОНРАВИТСЯ", nl_placeholder: "Ваш email...",
        promo1_tag: "НОВАЯ КОЛЛЕКЦИЯ", promo1_title: "АВТОРСКИЙ СТИЛЬ", promo1_btn: "СМОТРЕТЬ",
        promo2_tag: "СПЕЦОДЕЖДА", promo2_title: "ИННОВАЦИИ В РАБОТЕ", promo2_btn: "ВЫБРАТЬ",
        promo3_tag: "IT УСЛУГИ", promo3_title: "ЦИФРОВАЯ ТРАНСФОРМАЦИЯ<br>ДЛЯ ВАШЕГО БИЗНЕСА", promo3_btn: "ПОДРОБНЕЕ",
        trust1_title: "БЕСПЛАТНАЯ ДОСТАВКА", trust1_desc: "При заказе от 25 000 ₸",
        trust2_title: "БЕЗОПАСНАЯ ОПЛАТА", trust2_desc: "100% защита ваших данных",
        trust3_title: "ГАРАНТИЯ ВОЗВРАТА", trust3_desc: "Простой возврат в течение 30 дней",
        trust4_title: "ПОДДЕРЖКА 24/7", trust4_desc: "Наши эксперты всегда на связи",
        recommended_title: "ВЫБОР КЛИЕНТОВ", test_title: "ЧТО ГОВОРЯТ О НАС",
        test1_text: "\"Качество формы превзошло все ожидания. Идеальный пошив и быстрая доставка.\"",
        test2_text: "\"Прекрасный маркетплейс с отличным выбором спецодежды. Очень удобный поиск.\"",
        test3_text: "\"IT-услуги от BMC Sales помогли автоматизировать наши продажи за пару недель.\"",
        popup_subtitle: "ЭКСКЛЮЗИВНЫЙ ДОСТУП", popup_title: "СКИДКА 10%<br>НА ПЕРВЫЙ ЗАКАЗ", popup_desc: "Присоединяйтесь к нам и первыми узнавайте о новинках, секретных распродажах и уникальных акциях маркетплейса.", popup_placeholder: "Ваш Email...", popup_btn: "ПОЛУЧИТЬ СКИДКУ", popup_nothanks: "Нет, спасибо. Я предпочитаю полную цену."
    },
    kz: {
        shipping_promo: "25,000 ₸ БАСТАП ТЕГІН ЖЕТКІЗУ", search_placeholder: "Іздеу...",
        hero1_title: "ЖАҢА ЭСТЕТИКА", hero1_desc: "Қала ырғағындағы мінсіз киім.", hero1_btn: "КӨРУ",
        hero3_title: "БАЗАЛЫҚ ГАРДЕРОБ", hero3_desc: "Жоғары технологиялық материалдардан жасалған.", hero3_btn: "ӨТУ",
        marquee_text: "ПРЕМИУМ САПА ✦ ЖЕТКІЗУ ТЕГІН ✦ ЖАҢА ТОПТАМА",
        stl_title: "ОБРАЗ ЖИНА", stl_desc: "Сатып алу үшін киімдерге басыңыз.", filter_cat: "КАТЕГОРИЯЛАР", filter_cat_all: "Барлығы", filter_cat_uni: "Мектеп формасы", filter_cat_work: "Арнайы киім", filter_cat_cas: "Күнделікті", filter_cat_shoes: "Аяқ киім", filter_cat_it: "IT",
        filter_size: "ӨЛШЕМІ", sort_pop: "Танымалдылығы", sort_new: "Жаңа", sort_low: "Арзан", sort_high: "Қымбат", items_found: "ТАУАР", sidebar_cart: "СЕБЕТ", sidebar_fav: "ТАҢДАУЛЫЛАР", sidebar_total: "Барлығы:", sidebar_checkout: "САТЫП АЛУ",
        modal_size_title: "Өлшемді таңдаңыз", size_guide: "Өлшемдер", modal_add_cart: "СЕБЕТКЕ САЛУ", modal_reviews: "Пікір", acc_details: "Сипаттамасы", acc_delivery: "Жеткізу", acc_delivery_text: "ҚР бойынша 2-5 жұмыс күні.", related_title: "СІЗГЕ ҰНАУЫ МҮМКІН", nl_placeholder: "Email мекенжайыңыз...",
        promo1_tag: "ЖАҢА ТОПТАМА", promo1_title: "АВТОРЛЫҚ СТИЛЬ", promo1_btn: "КӨРУ",
        promo2_tag: "АРНАЙЫ КИІМ", promo2_title: "ИННОВАЦИЯ", promo2_btn: "ТАҢДАУ",
        promo3_tag: "IT ҚЫЗМЕТТЕРІ", promo3_title: "САНДЫҚ ТРАНСФОРМАЦИЯ", promo3_btn: "ТОЛЫҒЫРАҚ",
        trust1_title: "ТЕГІН ЖЕТКІЗУ", trust1_desc: "25 000 ₸ бастап",
        trust2_title: "ҚАУІПСІЗ ТӨЛЕМ", trust2_desc: "Деректеріңіз қорғалған",
        trust3_title: "ҚАЙТАРУ КЕПІЛДІГІ", trust3_desc: "30 күн ішінде",
        trust4_title: "ҚОЛДАУ 24/7", trust4_desc: "Біз әрқашан байланыстамыз",
        recommended_title: "КЛИЕНТТЕР ТАҢДАУЫ", test_title: "БІЗ ТУРАЛЫ ПІКІРЛЕР",
        test1_text: "\"Мектеп формасы өте сапалы. Жеткізу жылдам болды.\"",
        test2_text: "\"Арнайы киімдердің тамаша маркетплейсі. Іздеу өте ыңғайлы.\"",
        test3_text: "\"BMC Sales-тің IT-қызметтері өте пайдалы болды.\"",
        popup_subtitle: "ЭКСКЛЮЗИВТІ РҰҚСАТ", popup_title: "АЛҒАШҚЫ ТАПСЫРЫСҚА<br>-10% ЖЕҢІЛДІК", popup_desc: "Бізге қосылыңыз және жаңалықтарды бірінші болып біліңіз.", popup_placeholder: "Сіздің Email...", popup_btn: "ЖЕҢІЛДІКТІ АЛУ", popup_nothanks: "Жоқ, рақмет."
    },
    en: {
        shipping_promo: "FREE SHIPPING OVER 25,000 ₸", search_placeholder: "Search...",
        hero1_title: "REDEFINING AESTHETICS", hero1_desc: "Masterfully crafted apparel.", hero1_btn: "EXPLORE",
        hero3_title: "CORE WARDROBE", hero3_desc: "Minimalist performance materials.", hero3_btn: "SHOP",
        marquee_text: "PREMIUM QUALITY ✦ FREE SHIPPING ✦ NEW OUT NOW",
        stl_title: "SHOP THE LOOK", stl_desc: "Click items to purchase.", filter_cat: "CATEGORIES", filter_cat_all: "Shop All", filter_cat_uni: "Uniform", filter_cat_work: "Workwear", filter_cat_cas: "Casual", filter_cat_shoes: "Shoes", filter_cat_it: "IT",
        filter_size: "SIZE", sort_pop: "Popularity", sort_new: "Newest", sort_low: "Price: Low-High", sort_high: "Price: High-Low", items_found: "ITEMS", sidebar_cart: "BAG", sidebar_fav: "FAVORITES", sidebar_total: "Total:", sidebar_checkout: "CHECKOUT",
        modal_size_title: "Select Size", size_guide: "Size Guide", modal_add_cart: "ADD TO BAG", modal_reviews: "Reviews", acc_details: "Details", acc_delivery: "Delivery", acc_delivery_text: "Delivery 2-5 days.", related_title: "YOU MIGHT ALSO LIKE", nl_placeholder: "Your email...",
        promo1_tag: "NEW COLLECTION", promo1_title: "SIGNATURE STYLE", promo1_btn: "SHOP NOW",
        promo2_tag: "WORKWEAR", promo2_title: "WORK INNOVATIONS", promo2_btn: "EXPLORE",
        promo3_tag: "IT SERVICES", promo3_title: "DIGITAL TRANSFORMATION", promo3_btn: "DETAILS",
        trust1_title: "FREE SHIPPING", trust1_desc: "On orders over 25,000 ₸",
        trust2_title: "SECURE PAYMENT", trust2_desc: "100% data protection",
        trust3_title: "EASY RETURNS", trust3_desc: "30-day return policy",
        trust4_title: "24/7 SUPPORT", trust4_desc: "Our experts are available",
        recommended_title: "CUSTOMERS CHOICE", test_title: "WHAT THEY SAY",
        test1_text: "\"The quality exceeded my expectations. Perfect fit and fast delivery.\"",
        test2_text: "\"Excellent marketplace with great selection. Very convenient search.\"",
        test3_text: "\"IT services from BMC Sales completely transformed our business.\"",
        popup_subtitle: "EXCLUSIVE ACCESS", popup_title: "10% OFF<br>YOUR FIRST ORDER", popup_desc: "Join us and be the first to know about new arrivals and secret sales.", popup_placeholder: "Your Email...", popup_btn: "GET MY DISCOUNT", popup_nothanks: "No thanks, I prefer paying full price."
    }
};

function t(key) { return i18n[State.lang][key] || key; }

window.setLanguage = function(lang) {
    State.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (el.tagName === 'INPUT') el.placeholder = t(key); else el.innerHTML = t(key);
    });
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
    renderProducts(); if(document.getElementById('product-modal').classList.contains('show') && State.activeProductId) populateModal(State.activeProductId); 
};

// RELIABLE IMAGE POOLS (Direct paths from solid CDNs to guarantee visibility)
const safeImages = {
    uniform: ['https://images.unsplash.com/photo-1590031905474-066f6c78deb1?w=800&q=80', 'https://images.unsplash.com/photo-1590032043132-841cb61dd4bd?w=800&q=80'],
    casual: ['https://images.unsplash.com/photo-1520975921316-2cbda7508cf9?w=800&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80'],
    workwear: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80', 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?w=800&q=80'],
    shoes: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80']
};

const fallBackImg = "https://firebasestorage.googleapis.com/v0/b/bmc-sales.appspot.com/o/1.png?alt=media&token=866ce1e9-4672-46ed-9b16-435752c00d4a";

function generateProducts() {
    let idCounter = 1; let prods = [];
    const heights = ['116', '122', '128', '134', '140', '146', '152', '158', '164', '170'];
    const colors = ['Синий', 'Черный', 'Серый', 'Бордовый', 'Зеленый'];
    const schools = ['НИШ', 'БИНОМ', 'РФМШ', 'Общеобразовательная'];

    const catsData = {
        uniform: { 
            ru: ["Рубашка белая классическая", "Поло с коротким рукавом", "Юбка в складку (Шотландка)", "Брюки классические со стрелками", "Кардиган вязаный", "Жилет трикотажный", "Бомбер школьный"], 
            kz: ["Ақ классикалық жейде", "Қысқа жеңді поло", "Бүрмелі белдемше", "Классикалық шалбар", "Тоқылған кардиган", "Трикотаж жилет", "Мектеп бомбері"], 
            en: ["Classic White Shirt", "Short Sleeve Polo", "Pleated Skirt", "Formal Trousers", "Knitted Cardigan", "Knitted Vest", "School Bomber"] 
        },
        casual: { ru:["Худи Oversize", "Базовая Футболка", "Спортивные Джоггеры", "Свитшот"], kz:["Oversize Худи", "Базалық Футболка", "Джоггерлер", "Свитшот"], en:["Oversize Hoodie", "Base T-Shirt", "Sweatpants", "Sweatshirt"] },
        workwear: { ru:["Тактическая Куртка", "Штаны Защитные", "Жилет Строителя"], kz:["Тактикалық Куртка", "Қорғаныш Шалбар", "Құрылыс Жилеті"], en:["Tactical Jacket", "Cargo Pants", "Utility Vest"] },
        shoes: { ru:["Сменная обувь классическая", "Кеды белые", "Туфли школьные"], kz:["Ауыстырмалы аяқ киім", "Ақ кеды", "Мектеп туфлиі"], en:["Indoor Shoes", "White Sneakers", "School Shoes"] }
    };

    for (let c in catsData) {
        for (let i = 0; i < 25; i++) {
            let nIdx = i % catsData[c].ru.length;
            let img1 = safeImages[c][i % safeImages[c].length];
            let img2 = safeImages[c][(i+1) % safeImages[c].length];
            
            let color = colors[Math.floor(Math.random() * colors.length)];
            let school = schools[Math.floor(Math.random() * schools.length)];
            let height = heights[Math.floor(Math.random() * heights.length)];
            let retailPrice = Math.floor(Math.random() * 15 + 5) * 1000;
            let b2bPrice = Math.round(retailPrice * 0.7); // 30% оптовая скидка

            prods.push({
                id: idCounter++, category: c, 
                name: { 
                    ru: `${catsData[c].ru[nIdx]} ${c === 'uniform' ? `(${school})` : ''}`, 
                    kz: `${catsData[c].kz[nIdx]}`, 
                    en: `${catsData[c].en[nIdx]}` 
                },
                price: retailPrice, 
                b2bPrice: b2bPrice,
                discount: Math.random() > 0.8 ? 10 + Math.floor(Math.random()*20) : null,
                rating: (4 + Math.random()).toFixed(1), 
                reviews: Math.floor(Math.random() * 300 + 10), 
                size: height,
                color: color,
                school: school,
                images: [img1, img2],
                description: { 
                    ru: `Официальная школьная форма, соответствующая стандартам МОН РК. Ткань не скатывается и не теряет цвет после стирок. Одобрено для учебных заведений: ${school}.`, 
                    kz: `ҚР БҒМ стандарттарына сәйкес келетін ресми мектеп формасы. Жуғаннан кейін түсін жоғалтпайды.`, 
                    en: `Official school uniform meeting national standards. Durable fabric that retains color after washing.` 
                },
                details: { 
                    ru: `• 80% Хлопок, 20% Полиэстер\n• Цвет: ${color}\n• Рост: ${height} см\n• Усиленные швы\n• Машинная стирка 30°C`, 
                    kz: `• 80% Мақта, 20% Полиэстер\n• Түсі: ${color}\n• Бойы: ${height} см\n• 30°C жуу`, 
                    en: `• 80% Cotton, 20% Polyester\n• Color: ${color}\n• Height: ${height} cm\n• Wash at 30°C` 
                },
                stock: Math.random() > 0.8 ? 0 : Math.floor(Math.random() * 50) + 1,
                isB2bAvailable: true
            });
        }
    }
    State.products = prods.sort(() => Math.random() - 0.5);
}

async function fetchProducts() {
    try {
        const grid = document.getElementById('featured-grid');
        if (grid) {
            grid.innerHTML = Array(8).fill(0).map(() => `
                <div class="product-card skeleton-card">
                    <div class="skeleton" style="aspect-ratio:1/1; border-radius:12px; margin-bottom:15px;"></div>
                    <div class="skeleton skeleton-text" style="width:70%;"></div>
                    <div class="skeleton skeleton-text" style="width:40%;"></div>
                </div>
            `).join('');
        }

        // Try to get products from local backend
        const dbProducts = await ApiService.getProducts();
        if (dbProducts && dbProducts.length > 0) {
            State.products = dbProducts.map(p => ({
                id: p.id,
                category: p.category || 'uniform',
                name: { ru: p.name, kz: p.name_kz || p.name, en: p.name },
                price: p.price,
                b2bPrice: p.wholesalePrice || Math.round(p.price * 0.7),
                discount: p.discount || null,
                rating: 4.5,
                reviews: Math.floor(Math.random() * 50 + 5),
                size: p.size,
                images: p.images || [fallBackImg, fallBackImg],
                description: { ru: p.description || '', kz: p.description_kz || '', en: p.description || '' },
                tag: p.tag || null,
                schools: p.schools || [],
                stock: p.stock || 10,
                isB2bAvailable: true
            }));
        } else {
            generateProducts();
        }
    } catch(err) {
        console.error("API error:", err);
        generateProducts();
    }
}


// Global UI Handlers
window.handleSmartSearch = async (val) => {
    const dropdown = document.getElementById('smart-search-dropdown');
    if(!val || val.length < 2) { if(dropdown) dropdown.style.display = 'none'; return; }
    const results = State.products.filter(p => getPName(p).toLowerCase().includes(val.toLowerCase())).slice(0, 5);
    if(results.length > 0 && dropdown) {
        dropdown.innerHTML = results.map(p => `
            <div class="ss-item" onclick="openProduct(${p.id})">
                <img src="${p.images[0]}" onerror="this.src='${fallBackImg}'">
                <div><b>${getPName(p)}</b><br><span>${p.price.toLocaleString()} ₸</span></div>
            </div>
        `).join('');
        dropdown.style.display = 'block';
    } else if(dropdown) { dropdown.style.display = 'none'; }
};

window.setView = (mode) => {
    State.viewMode = mode;
    const grid = document.getElementById('featured-grid');
    if(grid) grid.className = mode === 'grid' ? 'card-grid' : 'card-grid list-view';
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    const btn = document.getElementById(`view-${mode}`);
    if(btn) btn.classList.add('active');
    renderProducts();
};

window.filterSchoolsInSidebar = (query) => {
    const q = query.toLowerCase();
    document.querySelectorAll('.school-side-btn').forEach(btn => {
        if(btn.dataset.school === 'all' || btn.innerText.toLowerCase().includes(q)) btn.style.display = 'block';
        else btn.style.display = 'none';
    });
};

window.selectSchoolInSidebar = (school, el) => {
    State.filters.school = school;
    document.querySelectorAll('.school-side-btn').forEach(btn => btn.classList.remove('active'));
    el.classList.add('active');
    applyFilters();
};

window.openSizeGuide = () => { document.getElementById('size-guide-modal').classList.add('show'); };
window.closeSizeGuide = () => { document.getElementById('size-guide-modal').classList.remove('show'); };

// ==================== APP INIT ====================
window.addEventListener('scroll', () => {
    const btn = document.getElementById('scroll-top');
    if (btn) btn.classList.toggle('show', window.scrollY > 500);
});

document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (catParam) {
        State.filters.category = catParam;
    }

    await fetchProducts();
    setLanguage(State.lang); initSlider(); setupEventListeners(); applyFilters(); updateSidebarUI(); renderRecommended();
    
    if (catParam) {
        const btn = document.querySelector(`[data-category="${catParam}"]`);
        if (btn) {
            document.querySelectorAll('[data-category]').forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
        }
    }
    const obs = new IntersectionObserver(e => e.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); }), { threshold: 0.1 });
    document.querySelectorAll('.scroll-anim').forEach(el => obs.observe(el));
    if(!sessionStorage.getItem('promoShown')) {
        setTimeout(() => {
            const popup = document.getElementById('promo-popup');
            if(popup) { popup.classList.add('show'); document.body.style.overflow = 'hidden'; sessionStorage.setItem('promoShown', 'true'); }
        }, 3000);
    }

    // AUTH STATE LISTENER
    if (window.Backend) {
        Backend.onAuthStateChanged(user => {
            const loginBtn = document.getElementById('auth-login-btn');
            const userDropdown = document.getElementById('auth-user-dropdown');
            const userNameSpan = document.getElementById('auth-user-name');
            if (user) {
                if(loginBtn) loginBtn.style.display = 'none';
                if(userDropdown) userDropdown.style.display = 'flex';
                if(userNameSpan) userNameSpan.innerText = user.displayName || user.name || user.email.split('@')[0];
            } else {
                if(loginBtn) loginBtn.style.display = 'flex';
                if(userDropdown) userDropdown.style.display = 'none';
            }
        });
    }
});

window.closePromoPopup = () => { const popup = document.getElementById('promo-popup'); if(popup) { popup.classList.remove('show'); document.body.style.overflow = 'auto'; } };

// AUTH MODAL LOGIC
window.openAuthModal = () => { document.getElementById('auth-modal').classList.add('show'); document.body.style.overflow = 'hidden'; };
window.closeAuthModal = () => { document.getElementById('auth-modal').classList.remove('show'); document.body.style.overflow = 'auto'; };
window.toggleAuthForms = () => {
    const login = document.getElementById('login-form-container');
    const reg = document.getElementById('register-form-container');
    if (login.style.display === 'none') { login.style.display = 'block'; reg.style.display = 'none'; }
    else { login.style.display = 'none'; reg.style.display = 'block'; }
};

window.handleLogin = async () => {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;
    try {
        await Backend.login(email, pass);
        showToast("Успешный вход!");
        closeAuthModal();
    } catch (err) {
        showToast("Ошибка: " + err.message);
    }
};

window.handleRegister = async () => {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-password').value;
    try {
        await Backend.register(name, email, pass);
        showToast("Регистрация успешна!");
        closeAuthModal();
    } catch (err) {
        showToast("Ошибка: " + err.message);
    }
};

window.logoutUser = async () => {
    await Backend.logout();
    showToast("Вы вышли из системы");
};

window.scrollRec = (amt) => { const el = document.getElementById('recommended-slider'); if(el) el.scrollBy({left: amt, behavior: 'smooth'}); };
function renderRecommended() {
    const slider = document.getElementById('recommended-slider');
    if(!slider) return;
    const recs = [...State.products].sort(() => Math.random() - 0.5).slice(0, 8);
    slider.innerHTML = recs.map(p => `
        <div class="product-card" onclick="openProduct(${p.id})" onmouseenter="prefetchProduct(${p.id})">
            <div class="product-image-container aspect-square">
                <img src="${p.images[0]}" loading="lazy" class="main-img" onerror="this.src='${fallBackImg}'" alt="">
                <img src="${p.images[1]}" loading="lazy" class="secondary-img" onerror="this.src='${fallBackImg}'" alt="">
                ${p.discount ? `<div class="product-badge sale">-${p.discount}%</div>` : ''}
                <button class="favorite-btn-card ${State.favorites.some(f=>f.id===p.id)?'active':''}" onclick="event.stopPropagation(); toggleFav(${p.id})"><i class="fas fa-heart"></i></button>
            </div>
            <div class="product-card-body">
                <h3>${getPName(p)}</h3>
                <div class="product-price">${p.price.toLocaleString()} ₸</div>
            </div>
        </div>`).join('');
}

// ==================== GLOBAL MOCK CONTROLLER ====================
window.mockClick = (actionName) => showToast(`Открытие: ${actionName}`);

// ==================== FILTERS & RENDER ====================
function setupEventListeners() {
    window.toggleFilter = (el) => { const c=el.nextElementSibling; const i=el.querySelector('i'); if(c.style.display==='none'){c.style.display='flex';i.style.transform='rotate(0)';}else{c.style.display='none';i.style.transform='rotate(180deg)';} };
    document.querySelectorAll('[data-category]').forEach(btn => btn.addEventListener('click', e => {
        let cat = e.target.dataset.category;
        filterByCategory(cat, e.target);
    }));

    window.filterByCategory = (cat, triggerEl = null) => {
        document.querySelectorAll('[data-category]').forEach(b=>b.classList.remove('active')); 
        if(triggerEl) {
            triggerEl.classList.add('active');
        } else {
            let el = document.querySelector(`[data-category="${cat}"]`);
            if(el) el.classList.add('active');
        }
        State.filters.category=cat; 
        State.page=1; 
        applyFilters();
        window.scrollTo({ top: document.getElementById('featured-products').offsetTop - 100, behavior: 'smooth' });
    };

    window.filterByCompany = (companyName) => {
        // Mock filtering by company - we just reset category, maybe filter by "all", and show toast
        showToast(`Показаны товары компании: ${companyName}`);
        filterByCategory('all');
        // Randomize the product array to simulate different products per company
        State.products = State.products.sort(() => Math.random() - 0.5);
        applyFilters();
        window.scrollTo({ top: document.getElementById('featured-products').offsetTop - 100, behavior: 'smooth' });
    };
    document.querySelectorAll('.size-btn').forEach(btn => btn.addEventListener('click', e => {
        document.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));
        if(!e.target.classList.contains('active-temp')){e.target.classList.add('active','active-temp');State.filters.size=e.target.dataset.size;}else{e.target.classList.remove('active-temp');State.filters.size=null;} State.page=1; applyFilters();
    }));
    const sSelect = document.getElementById('sort-select'); if(sSelect) sSelect.addEventListener('change', e => { State.filters.sort=e.target.value; applyFilters(); });
    const cBtn = document.getElementById('cart-btn'); if(cBtn) cBtn.addEventListener('click', () => { document.getElementById('cart-sidebar').classList.add('show'); renderCart(); });
    const fBtn = document.getElementById('favorites-btn'); if(fBtn) fBtn.addEventListener('click', () => { document.getElementById('favorites-sidebar').classList.add('show'); renderFavorites(); });
    const sOver = document.getElementById('sidebar-overlay'); if(sOver) sOver.addEventListener('click', closeSidebars);
    
    // Proper Click Dropdown Logic
    document.querySelectorAll('.has-dropdown, .has-mega, .vseobuch-wrap').forEach(el => {
        let toggleArea = el.querySelector('.nav-link') || el;
        toggleArea.addEventListener('click', function(e) {
            if (e.target.closest('.micro-dropdown') || e.target.closest('.nav-dropdown') || e.target.closest('.mega-menu') || e.target.closest('.vseobuch-dd')) return;
            const anchor = e.target.closest('a');
            if (anchor && anchor.getAttribute('href') && anchor.getAttribute('href') !== '#' && anchor.getAttribute('href').trim() !== '') {
                // Allow real navigation for links with a valid href
                return;
            }
            e.preventDefault();
            const wasShow = el.classList.contains('show');
            document.querySelectorAll('.has-dropdown, .has-mega, .vseobuch-wrap').forEach(x => x.classList.remove('show'));
            if (!wasShow) el.classList.add('show');
        });
    });

    window.addEventListener('click', (e) => {
        if (!e.target.closest('.has-dropdown') && !e.target.closest('.has-mega') && !e.target.closest('.vseobuch-wrap')) {
            document.querySelectorAll('.has-dropdown, .has-mega, .vseobuch-wrap').forEach(x => x.classList.remove('show'));
        }
    });

    document.querySelectorAll('.mega-col a').forEach(a=>{ if(!a.id&&!a.onclick) a.onclick = ()=>mockClick(a.innerText.trim()||"Меню"); });
    document.querySelector('.search-btn').onclick = () => mockClick("Глобальный поиск");

    window.setGridTab = function(tabName, el) {
        document.querySelectorAll('.grid-tab').forEach(b => {
            b.classList.remove('active');
            b.style.color = 'var(--grey-500)';
            b.style.borderBottom = '3px solid transparent';
        });
        el.classList.add('active');
        el.style.color = '#f25c05';
        el.style.borderBottom = '3px solid #f25c05';
        State.filters.tab = tabName;
        State.page = 1;
        applyFilters();
    };
}


window.closeSidebars = () => document.querySelectorAll('.sidebar').forEach(s => s.classList.remove('show'));

function applyFilters() {
    let r = State.products;
    if (State.filters.category !== 'all') r = r.filter(p => p.category === State.filters.category);
    if (State.filters.size) r = r.filter(p => String(p.size) === String(State.filters.size));
    if (State.filters.school && State.filters.school !== 'all') r = r.filter(p => p.school === State.filters.school || (p.schools && p.schools.includes(State.filters.school)));
    if (State.filters.gender && State.filters.gender !== 'all') r = r.filter(p => p.gender === State.filters.gender || (p.name.ru.toLowerCase().includes(State.filters.gender === 'male' ? 'брюки' : 'юбка')));
    if (State.filters.type && State.filters.type !== 'all') r = r.filter(p => p.type === State.filters.type || (p.name.ru.toLowerCase().includes(State.filters.type === 'knitwear' ? 'трикотаж' : 'классик')));
    
    // Price Filters
    if (State.filters.priceMin) r = r.filter(p => p.price >= State.filters.priceMin);
    if (State.filters.priceMax) r = r.filter(p => p.price <= State.filters.priceMax);
    
    // Stock Filter
    if (State.filters.inStock) r = r.filter(p => p.stock > 0);

    // Tab filtering
    if (State.filters.tab === 'sale') r = r.filter(p => p.tag === 'sale' || p.discount > 0);
    if (State.filters.tab === 'leaders') r = r.filter(p => p.tag === 'hit' || p.rating > 4.7);
    
    if (State.filters.sort === 'price-low') r.sort((a,b)=>a.price-b.price); 
    else if (State.filters.sort === 'price-high') r.sort((a,b)=>b.price-a.price);
    else if (State.filters.sort === 'newest') r.sort((a,b)=>(b.tag === 'new' ? 1 : -1));
    else r.sort((a,b)=>b.rating-a.rating);

    State.filtered = r; 
    
    // Handle empty state
    const grid = document.getElementById('featured-grid');
    const emptyState = document.getElementById('empty-state');
    const featuredSection = document.getElementById('featured-products');
    
    if (r.length === 0) {
        if (grid) grid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        if (featuredSection) featuredSection.style.display = 'none';
    } else {
        if (grid) grid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        if (featuredSection) featuredSection.style.display = 'block';
        renderProducts(); 
    }
    
    const pc = document.getElementById('products-count'); if(pc) pc.innerText = State.filtered.length;
}

window.resetFilters = () => {
    State.filters = { category: 'all', query: '', size: null, school: null, sort: 'popularity', tab: 'popular', priceMin: null, priceMax: null, inStock: false };
    State.page = 1;
    document.getElementById('main-search-input').value = '';
    
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.catalog-sidebar a').forEach(a => a.classList.remove('active'));
    let defaultCat = document.querySelector('.catalog-sidebar a');
    if(defaultCat) defaultCat.classList.add('active');

    const minEl = document.getElementById('filter-price-min');
    const maxEl = document.getElementById('filter-price-max');
    const stockEl = document.getElementById('filter-in-stock');
    if(minEl) minEl.value = '';
    if(maxEl) maxEl.value = '';
    if(stockEl) stockEl.checked = false;

    applyFilters();
    showToast('Поиск сброшен. Показаны популярные товары.');
};

window.applyPriceFilter = () => {
    const min = document.getElementById('filter-price-min').value;
    const max = document.getElementById('filter-price-max').value;
    State.filters.priceMin = min ? parseInt(min) : null;
    State.filters.priceMax = max ? parseInt(max) : null;
    State.page = 1;
    applyFilters();
};

window.toggleInStock = (checked) => {
    State.filters.inStock = checked;
    State.page = 1;
    applyFilters();
};

function getPName(p) { return p.name[State.lang] || p.name.ru; }

function renderProducts() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    
    // 1. Show Skeletons
    grid.innerHTML = Array(8).fill(0).map(() => `
        <div class="product-card skeleton-card">
            <div class="skeleton" style="aspect-ratio:1/1; border-radius:12px; margin-bottom:15px;"></div>
            <div class="skeleton skeleton-text" style="width:70%;"></div>
            <div class="skeleton skeleton-text" style="width:40%;"></div>
        </div>
    `).join('');

    // 2. Render actual products after a small delay
    setTimeout(() => {
        const start = (State.page - 1) * State.perPage;
        const end = start + State.perPage;
        const items = State.filtered.slice(start, end);

        if (items.length === 0) {
            const emptyState = document.getElementById('empty-state');
            if (emptyState) emptyState.style.display = 'block';
            grid.style.display = 'none';
            return;
        }

        grid.style.display = 'grid';
        const emptyState = document.getElementById('empty-state');
        if (emptyState) emptyState.style.display = 'none';

        try {
            grid.innerHTML = items.map((p, index) => {
                let currentPrice = State.isB2B && p.isB2bAvailable ? p.b2bPrice : p.price;
                let formatPrice = val => {
                    if (val === undefined || val === null || isNaN(val)) return '0.00 KZT';
                    return Number(val).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' KZT';
                };
                
                let stickersHtml = '<div class="product-stickers">';
                let discount = p.discount || Math.floor(Math.random() * 3 + 2) * 10;
                stickersHtml += `<span class="sticker sale" style="background:#f25c05; color:#fff; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 0.8rem;">-${discount}%</span>`;
                stickersHtml += '</div>';

                let starsHtml = '';
                for(let i=0; i<5; i++) starsHtml += '<i class="fas fa-star" style="color: #f25c05; font-size: 0.85rem; margin-right: 2px;"></i>';

                let safeName = 'Неизвестный товар';
                try { safeName = getPName(p) || p.name; } catch(e) {}

                let safeImg = fallBackImg;
                if (p.images && p.images.length > 0) safeImg = p.images[0];

                return `
                <div class="product-card fade-up visible" onclick="openProduct(${p.id || 1})">
                    <div class="product-image-container" style="padding: 20px;">
                        <img src="${safeImg}" loading="lazy" class="main-img" onerror="this.src='${fallBackImg}'" alt="" style="width: 100%; height: auto; aspect-ratio: 1/1; object-fit: contain;">
                        ${stickersHtml}
                    </div>
                    <div class="product-card-body" style="padding: 15px 20px 20px; background: #fff;">
                        <div style="margin-bottom: 10px; display:flex;">${starsHtml}</div>
                        <h3 style="font-size: 1.1rem; color: #333; font-weight: 500; margin-bottom: 15px;" title="${safeName}">${safeName}</h3>
                        <div class="product-price" style="font-size: 1.25rem; font-weight: 700; color: #333;">${formatPrice(currentPrice)}</div>
                    </div>
                </div>`;
            }).join('');
        } catch (e) {
            console.error("Critical rendering error:", e);
            grid.innerHTML = `<div class="product-card visible"><div class="product-card-body"><h3>Ошибка загрузки товаров. Обновите страницу.</h3></div></div>`;
        }
        
        // Render Pagination
        const total = Math.ceil(State.filtered.length / State.perPage);
        let pagHtml = '';
        if (total > 1) {
            for (let i = 1; i <= total; i++) {
                pagHtml += `<button class="page-btn ${i === State.page ? 'active' : ''}" onclick="setPage(${i})">${i}</button>`;
            }
        }
        const pagEl = document.getElementById('pagination');
        if (pagEl) pagEl.innerHTML = pagHtml;
    }, 400);
}

window.setPage = (p) => { 
    State.page = p; 
    renderProducts(); 
    window.scrollTo({ top: document.getElementById('featured-products').offsetTop - 100, behavior: 'smooth' }); 
};

window.toggleB2B = (isB2b) => {
    State.isB2B = isB2b;
    showToast(isB2b ? 'Включены оптовые цены. Минимальный заказ - 1 ростовка.' : 'Включены розничные цены');
    renderProducts();
};

// ==================== MODALS ====================
window.openProduct = (id) => { State.activeProductId = id; populateModal(id); document.getElementById('product-modal').classList.add('show'); document.body.style.overflow = 'hidden'; };
window.closeModal = () => { document.getElementById('product-modal').classList.remove('show'); document.body.style.overflow = 'auto'; State.activeProductId = null; };

// Size Guide Modals
window.openSizeGuide = () => { document.getElementById('size-guide-modal').classList.add('show'); };
window.closeSizeGuide = () => { document.getElementById('size-guide-modal').classList.remove('show'); };

function populateModal(id) {
    const p = State.products.find(x => x.id === id); if(!p) return;
    document.getElementById('modal-main-img').src = p.images[0];
    document.getElementById('modal-main-img').onerror = function() {this.src=fallBackImg};
    document.getElementById('gallery-thumbnails').innerHTML = p.images.map((img, i) => `<img src="${img}" onerror="this.src='${fallBackImg}'" class="gallery-thumb ${i===0?'active':''}" onclick="changeModalImage(this, '${img}')">`).join('');
    document.getElementById('modal-product-name').innerText = getPName(p); document.getElementById('modal-category').innerText = t('filter_cat_' + p.category.substring(0,3));
    document.getElementById('modal-product-price').innerHTML = p.discount ? `<span style="text-decoration:line-through;color:var(--grey-500);margin-right:10px;">${p.price.toLocaleString()}</span>${Math.round(p.price*0.9).toLocaleString()} ₸` : `${p.price.toLocaleString()} ₸`;
    document.getElementById('modal-product-desc').innerText = p.description[State.lang] || p.description.ru || p.description;
    
    // Add "View Full Details" link
    const modalDetails = document.querySelector('.modal-details');
    let fullPageLink = modalDetails.querySelector('.view-full-details-link');
    if (!fullPageLink) {
        fullPageLink = document.createElement('a');
        fullPageLink.className = 'view-full-details-link';
        fullPageLink.style = 'display:block; margin-bottom:20px; color:var(--grey-500); text-decoration:underline; font-size:0.9rem; font-weight:500; text-transform:uppercase; letter-spacing:1px;';
        fullPageLink.innerText = 'Подробнее о товаре';
        modalDetails.insertBefore(fullPageLink, document.getElementById('modal-product-desc'));
    }
    fullPageLink.href = `product.html?id=${p._id || p.id}`;

    // Size Grid
    const sizes = ['116', '122', '128', '134', '140', '146', '152', '158', '164'];
    document.getElementById('modal-size-grid').innerHTML = sizes.map(s => 
        `<button class="size-btn ${p.size == s ? 'active' : ''}" onclick="document.querySelectorAll('#modal-size-grid .size-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active');">${s}</button>`
    ).join('');

    // Colors
    const colorsList = ['#1a2b4c', '#000000', '#5c5c5c', '#6b1c23', '#2d4c3b']; 
    const colorNames = ['Синий', 'Черный', 'Серый', 'Бордовый', 'Зеленый'];
    
    let colorSection = `
        <div style="margin-bottom:20px;">
            <div style="font-weight:600; font-size:0.9rem; margin-bottom:10px;">ЦВЕТ: <span id="modal-selected-color" style="font-weight:400; color:var(--grey-500);">${p.color || 'Стандартный'}</span></div>
            <div id="modal-color-swatches" style="display:flex; gap:10px;">
                ${colorsList.map((c, i) => `
                    <div onclick="document.getElementById('modal-selected-color').innerText='${colorNames[i]}'; document.querySelectorAll('.color-swatch').forEach(el=>el.style.borderWidth='2px'); this.style.borderWidth='4px'; this.style.borderColor='#000';" 
                         class="color-swatch" 
                         style="width:35px; height:35px; border-radius:50%; background:${c}; cursor:pointer; border:2px solid ${p.color === colorNames[i] ? '#000' : 'transparent'}; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Populating Store Availability
    const stores = [
        { name: 'Алматы, ТРЦ MEGA Center', stock: p.stock > 0 ? 'В наличии' : 'Нет', color: p.stock > 0 ? '#2e7d32' : '#d32f2f' },
        { name: 'Астана, ТРЦ Хан Шатыр', stock: p.stock > 5 ? 'В наличии' : (p.stock > 0 ? 'Мало' : 'Нет'), color: p.stock > 5 ? '#2e7d32' : (p.stock > 0 ? '#f57c00' : '#d32f2f') }
    ];
    let storeHtml = `
        <div style="margin-top:30px; border-top:1px solid var(--grey-100); padding-top:20px;">
            <div style="font-weight:600; font-size:0.9rem; margin-bottom:15px;">НАЛИЧИЕ В МАГАЗИНАХ:</div>
            <div style="display:flex; flex-direction:column; gap:8px;">
                ${stores.map(st => `
                    <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                        <span style="color:var(--grey-800);"><i class="fas fa-map-marker-alt" style="margin-right:8px; color:var(--grey-300);"></i> ${st.name}</span>
                        <span style="font-weight:700; color:${st.color};">${st.stock}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Injecting into modal details
    const modalDetails = document.querySelector('.modal-details');
    // We'll replace the static size-grid part with dynamic swatches and availability
    const actions = document.querySelector('.modal-actions');
    if (!modalDetails.querySelector('#modal-color-swatches')) {
        const wrap = document.createElement('div');
        wrap.id = 'modal-dynamic-content';
        wrap.innerHTML = colorSection + storeHtml;
        modalDetails.insertBefore(wrap, actions);
    } else {
        document.getElementById('modal-dynamic-content').innerHTML = colorSection + storeHtml;
    }
    
    const stockStatusEl = document.getElementById('modal-stock-status');
    if (stockStatusEl) {
        if (p.stock > 0) {
            stockStatusEl.innerText = 'В НАЛИЧИИ';
            stockStatusEl.style.background = '#e8f5e9';
            stockStatusEl.style.color = '#2e7d32';
        } else {
            stockStatusEl.innerText = 'НЕТ В НАЛИЧИИ';
            stockStatusEl.style.background = '#ffebee';
            stockStatusEl.style.color = '#c62828';
        }
    }

    // Safety check for params if it exists
    const paramEl = document.getElementById('modal-product-param');
    if (paramEl && p.details) paramEl.innerHTML = (p.details[State.lang] || p.details.ru || p.details).replace(/\n/g, '<br>');

    
    const addBtn = document.getElementById('modal-add-to-cart');
    if (p.stock === 0) {
        addBtn.innerText = "УВЕДОМИТЬ О ПОСТУПЛЕНИИ";
        addBtn.style.background = "var(--grey-500)";
        addBtn.onclick = () => { showToast('Мы уведомим вас о поступлении товара!'); closeModal(); };
    } else {
        addBtn.innerText = t('modal_add_cart');
        addBtn.style.background = "var(--black)";
        addBtn.onclick = () => { 
            const existing = State.cart.find(c => c.id === p.id);
            if(existing) { existing.cartQty = (existing.cartQty || 1) + 1; }
            else { State.cart.push({...p, cartQty: 1}); }
            saveData(); updateSidebarUI(); showToast(t('modal_add_cart')+'!'); closeModal(); document.getElementById('cart-sidebar').classList.add('show'); renderCart(); 
        };
    }
    
    // Add WhatsApp button next to Add to Cart
    const waBtn = document.createElement('button');
    waBtn.className = 'wa-btn-large';
    waBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    waBtn.title = "Консультация в WhatsApp";
    waBtn.onclick = () => orderViaWhatsApp(p.id);
    
    const actionsCont = document.querySelector('.modal-actions');
    const existingWa = actionsCont.querySelector('.wa-btn-large');
    if (existingWa) existingWa.remove();
    actionsCont.insertBefore(waBtn, document.getElementById('modal-add-to-favorites'));

    document.getElementById('related-grid').innerHTML = State.products.filter(x => x.category === p.category && x.id !== p.id).slice(0,4).map(rp => `<div class="product-card" onclick="openProduct(${rp.id})"><div class="product-image-container aspect-square"><img src="${rp.images[0]}" onerror="this.src='${fallBackImg}'" alt=""></div><div class="product-card-body"><h3>${getPName(rp)}</h3></div></div>`).join('');
}

window.changeModalImage = (el, src) => { const img = document.getElementById('modal-main-img'); img.src = src; img.onerror=()=>{img.src=fallBackImg;}; document.querySelectorAll('.gallery-thumb').forEach(t=>t.classList.remove('active')); el.classList.add('active'); };
window.toggleAccordion = (el) => { const c = el.nextElementSibling; const i = el.querySelector('i'); const isOpen = c.classList.contains('show'); document.querySelectorAll('.accordion-content').forEach(x=>x.classList.remove('show')); document.querySelectorAll('.accordion-header i').forEach(x=>x.className='fas fa-plus'); if(!isOpen){ c.classList.add('show'); i.className='fas fa-minus'; } };

function toggleFav(id) { 
    const idx = State.favorites.findIndex(f => f.id === id); 
    if(idx > -1) {
        State.favorites.splice(idx, 1);
        showToast('Удалено из избранного');
    } else {
        State.favorites.push({ id });
        showToast('Добавлено в избранное');
    } 
    saveData(); 
    updateSidebarUI(); 
    renderProducts(); 
    renderFavorites();
}
window.updateCartQty = (idx, delta) => {
    if(!State.cart[idx]) return;
    State.cart[idx].cartQty = (State.cart[idx].cartQty || 1) + delta;
    if(State.cart[idx].cartQty <= 0) {
        State.cart.splice(idx, 1);
    }
    saveData(); updateSidebarUI(); renderCart();
};

function renderCart() { 
    let sum=0; 
    document.getElementById('cart-list').innerHTML = State.cart.map((item, i) => { 
        const p = State.products.find(x => x._id === item.id || x.id === item.id || x.id === item);
        if (!p) return '';
        const qty = item.cartQty || 1;
        const price = (p.discount ? Math.round(p.price * 0.9) : p.price);
        sum += (price * qty); 
        return `
            <div style="display:flex; gap:15px; margin-bottom:20px; padding-bottom:15px; border-bottom:1px solid var(--grey-50);">
                <img src="${p.images[0]}" onerror="this.src='${fallBackImg}'" style="width:80px; height:80px; object-fit:cover; border-radius:12px;">
                <div style="flex:1;">
                    <b style="font-size:0.9rem; display:block; margin-bottom:4px;">${getPName(p)}</b>
                    <span style="color:var(--grey-500); font-size:0.85rem;">${price.toLocaleString()} ₸</span>
                    <div style="margin-top:10px; display:flex; justify-content:space-between; align-items:center;">
                        <div style="display:flex; align-items:center; border:1px solid var(--grey-200); border-radius:4px; overflow:hidden;">
                            <button onclick="updateCartQty(${i}, -1)" style="border:none; background:var(--grey-50); padding:5px 10px; cursor:pointer;">-</button>
                            <span style="padding:0 10px; font-size:0.9rem; font-weight:600;">${qty}</span>
                            <button onclick="updateCartQty(${i}, 1)" style="border:none; background:var(--grey-50); padding:5px 10px; cursor:pointer;">+</button>
                        </div>
                        <button onclick="State.cart.splice(${i},1); saveData(); updateSidebarUI(); renderCart();" style="border:none; background:none; color:var(--grey-300); cursor:pointer; font-size:0.8rem; text-decoration:underline; padding:0;">Удалить</button>
                    </div>
                </div>
            </div>`; 
    }).join(''); 
    document.getElementById('cart-final-sum').innerText = sum.toLocaleString()+' ₸'; 
}
function renderFavorites() { 
    if (State.favorites.length === 0) {
        document.getElementById('favorites-list').innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; height:100%; padding:20px; padding-top:60px;">
                <i class="far fa-heart" style="font-size: 6rem; color: var(--grey-100); margin-bottom: 20px;"></i>
                <div style="font-size: 1rem; color: var(--grey-500); margin-bottom: 30px;">Ваш список избранного пуст</div>
                <button class="button button-primary" onclick="closeSidebars()" style="padding: 14px 30px; font-weight:bold; border-radius:50px;">НАЧАТЬ ПОКУПКИ</button>
            </div>`;
    } else {
        document.getElementById('favorites-list').innerHTML = State.favorites.map(item => {
            const p = State.products.find(x => x._id === item.id || x.id === item.id || x.id === item);
            if (!p) return '';
            return `
                <div style="display:flex; gap:15px; margin-bottom:20px; padding-bottom:15px; border-bottom:1px solid var(--grey-50); align-items:center;">
                    <img src="${p.images[0]}" onerror="this.src='${fallBackImg}'" style="width:70px; height:70px; object-fit:cover; border-radius:12px; cursor:pointer;" onclick="window.location.href='product.html?id=${p._id || p.id}'">
                    <div style="flex:1;">
                        <b style="font-size:0.9rem; display:block; margin-bottom:4px; cursor:pointer;" onclick="window.location.href='product.html?id=${p._id || p.id}'">${getPName(p)}</b>
                        <span style="color:var(--grey-500); font-size:0.85rem;">${p.price.toLocaleString()} ₸</span>
                    </div>
                    <button onclick="toggleFav('${p._id || p.id}')" style="background:none; border:none; color:var(--grey-200); cursor:pointer;"><i class="fas fa-trash"></i></button>
                </div>`;
        }).join(''); 
    }
}
function updateSidebarUI() { 
    const cc = document.getElementById('cart-count'); if(cc) cc.innerText = State.cart.length; 
    const fc = document.getElementById('favorites-count'); if(fc) fc.innerText = State.favorites.length; 
}
function saveData() { localStorage.setItem('mektep_cart', JSON.stringify(State.cart)); localStorage.setItem('mektep_favs', JSON.stringify(State.favorites)); }
window.showToast = (msg) => { document.querySelectorAll('.toast').forEach(t=>t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<i class="fas fa-check-circle" style="color:var(--white);"></i> ${msg}`; document.body.appendChild(t); setTimeout(()=>t.style.opacity='0', 2500); setTimeout(()=>t.remove(), 2800); };
window.checkoutOrder = () => { if(State.cart.length>0) window.location.href = 'checkout.html'; };

window.notifyTelegramOwner = (orderData) => {
    // Simulated Telegram Bot API call
    console.log("Sending Telegram Notification to Owner...", orderData);
    // Real implementation would be: fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(msg)}`)
};

window.orderViaWhatsApp = (productId = null) => {
    let msg = "Здравствуйте! Хочу заказать товар: ";
    if (productId) {
        const p = State.products.find(x => x.id === productId);
        msg += `${getPName(p)} (${p.price.toLocaleString()} ₸). Ссылка: ${window.location.origin}/product.html?id=${p.id}`;
    } else if (State.cart.length > 0) {
        msg = "Здравствуйте! Мой заказ в BMC Sales:\n";
        State.cart.forEach(item => {
            const p = State.products.find(x => x.id === (item.id || item));
            if(p) msg += `- ${getPName(p)} x ${item.cartQty || 1} (${(p.price * (item.cartQty || 1)).toLocaleString()} ₸)\n`;
        });
        const total = State.cart.reduce((acc, item) => {
            const p = State.products.find(x => x.id === (item.id || item));
            return acc + (p ? p.price * (item.cartQty || 1) : 0);
        }, 0);
        msg += `\nИтого: ${total.toLocaleString()} ₸`;
    } else {
        msg = "Здравствуйте! Нужна консультация по товару.";
    }
    const phone = "77017777777"; // Sample BMC phone
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
};

window.prefetchProduct = (id) => {
    const p = State.products.find(x => x.id === id);
    if(p && p.images && p.images[0]) {
        const img = new Image();
        img.src = p.images[0];
    }
};

// DARK MODE
function initDarkMode() {
    const isDark = localStorage.getItem('bmc_dark_mode') === 'true';
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.querySelectorAll('.theme-toggle').forEach(el => el.innerHTML = '<i class="fas fa-sun"></i>');
    }
}
window.toggleTheme = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('bmc_dark_mode', 'false');
        document.querySelectorAll('.theme-toggle').forEach(el => el.innerHTML = '<i class="fas fa-moon"></i>');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('bmc_dark_mode', 'true');
        document.querySelectorAll('.theme-toggle').forEach(el => el.innerHTML = '<i class="fas fa-sun"></i>');
    }
}
document.addEventListener('DOMContentLoaded', initDarkMode);

// SMART SEARCH
window.handleSmartSearch = (q) => {
    const dd = document.getElementById('smart-search-dropdown');
    if(!dd) return;
    if(q.trim().length < 2) { dd.style.display = 'none'; return; }
    
    // search in products
    let res = State.products.filter(p => getPName(p).toLowerCase().includes(q.toLowerCase()));
    if(res.length === 0) {
        dd.innerHTML = '<div style="padding:10px; color:var(--grey-500);">Ничего не найдено</div>';
    } else {
        dd.innerHTML = res.slice(0,5).map(p => `
            <div class="ss-item" onclick="openProduct(${p.id}); document.getElementById('smart-search-dropdown').style.display='none';">
                <img src="${p.images[0]}" onerror="this.src=fallBackImg">
                <div><b>${getPName(p)}</b><br><span>${p.price.toLocaleString()} ₸</span></div>
            </div>
        `).join('');
    }
    dd.style.display = 'block';
}

function initSlider() { 
    const s = document.querySelectorAll('.slide'); if(!s.length) return;
    let curr = 0; const goTo = n => { s[curr].classList.remove('active'); curr = (n + s.length) % s.length; s[curr].classList.add('active'); }; 
    const nSlide = document.getElementById('nextSlide'); if(nSlide) nSlide.onclick=()=>goTo(curr+1); 
    const pSlide = document.getElementById('prevSlide'); if(pSlide) pSlide.onclick=()=>goTo(curr-1); 
    setInterval(()=>goTo(curr+1), 6000); 
}

// ==================== SOCIAL PROOF ====================
function initSocialProof() {
    const names = ["Александр", "Марина", "Диас", "Аружан", "Виктор", "Елена", "Кайрат", "Айгерим"];
    let count = 0;
    const interval = setInterval(() => {
        if (count >= 5) { clearInterval(interval); return; }
        if (!State.products.length) return;
        if (Math.random() > 0.6) {
            count++;
            const name = names[Math.floor(Math.random() * names.length)];
            const prod = State.products[Math.floor(Math.random() * State.products.length)];
            if (!prod) return;
            
            const el = document.createElement('div');
            el.className = 'social-proof';
            el.innerHTML = `
                <img src="${prod.images[0]}" onerror="this.src=fallBackImg">
                <div class="social-proof-info">
                    <span class="social-proof-name">${name} из г. Алматы</span>
                    <span>только что заказал(а) <b style="color:var(--black);">${getPName(prod)}</b></span>
                    <div class="social-proof-time"><i class="fas fa-history"></i> 2 минуты назад</div>
                </div>
            `;
            document.body.appendChild(el);
            setTimeout(() => el.classList.add('show'), 100);
            setTimeout(() => {
                el.classList.remove('show');
                setTimeout(() => el.remove(), 700);
            }, 6000);
        }
    }, 30000);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initSocialProof, 5000);
    
    // Smart School Search
    const schoolSelect = document.querySelector('.filters-sidebar .search-scope');
    if (schoolSelect) {
        schoolSelect.addEventListener('change', (e) => {
            const school = e.target.options[e.target.selectedIndex].text;
            if(e.target.value) {
                showToast('Показана форма для: ' + school);
                State.filters.school = school;
            } else {
                State.filters.school = null;
            }
            State.page = 1;
            applyFilters();
        });
    }
});


window.prefetchProduct = (id) => {
    // Hidden prefetch simulation for fast loading
    // In real app, this would fetch data and add to cache
};

window.orderViaWhatsApp = () => {
    if(State.cart.length === 0) {
        showToast('Корзина пуста');
        return;
    }
    let text = 'Здравствуйте! Хочу оформить заказ:\\n\\n';
    State.cart.forEach(item => {
        text += `- ${item.name.ru || item.name} (арт. ${item.id}), размер ${item.size}\\n`;
    });
    text += `\\nИтого: ${document.getElementById('cart-final-sum').innerText}\\nМой адрес: `;
    const url = `https://wa.me/787789847830?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    requestPushPermission();
};

function requestPushPermission() {
    if ('Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission().then(perm => {
            if (perm === 'granted') {
                new Notification('BMC Sales', { body: 'Уведомления успешно подключены!' });
            }
        });
    } else if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('BMC Sales', { body: 'Ваш заказ оформлен и скоро будет обработан!' });
    }
}

// Page Transitions Interceptor
document.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (link && link.href && !link.href.includes('#') && !link.href.startsWith('javascript') && link.target !== '_blank' && link.host === window.location.host) {
        e.preventDefault();
        document.body.style.transition = "opacity 0.3s ease";
        document.body.style.opacity = 0;
        setTimeout(() => { window.location = link.href; }, 300);
    }
});
