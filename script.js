// Initialize Data from LocalStorage or Default
const defaultCars = [
    { id: 1, brand: 'Bugatti', model: 'Chiron Super Sport', type: 'sport', price: 3850000, image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=1000', name_uz: 'Bugatti Chiron Super Sport', name_ru: 'Bugatti Chiron Super Sport', desc_uz: 'Dunyodagi eng tezkor va qimmat superkar.', desc_ru: 'Самый быстрый и дорогой суперкар в мире.', hp: 1600, speed: '2.4s' },
    { id: 2, brand: 'Ferrari', model: 'SF90 Spider', type: 'sport', price: 575000, image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000', name_uz: 'Ferrari SF90 Spider', name_ru: 'Ferrari SF90 Spider', desc_uz: 'Gibrid texnologiyasiga ega italyan asari.', desc_ru: 'Итальянский шедевр с гибридной технологией.', hp: 1000, speed: '2.5s' },
    { id: 3, brand: 'Rolls-Royce', model: 'Cullinan', type: 'suv', price: 485000, image: 'cullinan.png', name_uz: 'Rolls-Royce Cullinan', name_ru: 'Rolls-Royce Cullinan', desc_uz: 'Cheksiz hashamat va salobat timsoli.', desc_ru: 'Воплощение безграничной роскоши и величия.', hp: 600, speed: '5.2s' },
    { id: 4, brand: 'Lamborghini', model: 'Urus', type: 'suv', price: 265000, image: 'urus.png', name_uz: 'Lamborghini Urus', name_ru: 'Lamborghini Urus', desc_uz: 'Sport ruhiga ega dunyodagi eng tezkor SUV.', desc_ru: 'Самый быстрый SUV в мире с духом суперкара.', hp: 666, speed: '3.3s' },
    { id: 5, brand: 'Bentley', model: 'Bentayga EWB', type: 'suv', price: 235000, image: 'https://images.unsplash.com/photo-1631214500115-598fc2cb882e?auto=format&fit=crop&q=80&w=1000', name_uz: 'Bentley Bentayga EWB', name_ru: 'Bentley Bentayga EWB', desc_uz: 'Aristokratik ruh va yuqori darajadagi qulaylik.', desc_ru: 'Аристократический дух и высочайший уровень комфорта.', hp: 542, speed: '4.6s' },
    { id: 6, brand: 'Porsche', model: '911 Turbo S', type: 'sport', price: 230000, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000', name_uz: 'Porsche 911 Turbo S', name_ru: 'Porsche 911 Turbo S', desc_uz: 'Kundalik hayot uchun eng yaxshi superkar.', desc_ru: 'Лучший суперкар для повседневной жизни.', hp: 650, speed: '2.7s' },
    { id: 7, brand: 'Audi', model: 'e-tron GT', type: 'electric', price: 105000, image: 'etron.png', name_uz: 'Audi e-tron GT', name_ru: 'Audi e-tron GT', desc_uz: 'Elektr harakatlanishning yangi davri.', desc_ru: 'Новая эра электрической мобильности.', hp: 530, speed: '4.1s' },
    { id: 8, brand: 'Tesla', model: 'Model S Plaid', type: 'electric', price: 89990, image: 'tesla_s.png', name_uz: 'Tesla Model S Plaid', name_ru: 'Tesla Model S Plaid', desc_uz: 'Maksimal tezlik va futuristik texnologiya.', desc_ru: 'Максимальная скорость и футуристичные технологии.', hp: 1020, speed: '1.99s' },
    { id: 9, brand: 'Mercedes-Benz', model: 'S-Class S580', type: 'sedan', price: 125000, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000', name_uz: 'Mercedes-Benz S580', name_ru: 'Mercedes-Benz S580', desc_uz: 'Hashamatli sedanlar standarti.', desc_ru: 'Эталон роскошного седана.', hp: 496, speed: '4.4s' },
    { id: 10, brand: 'Toyota', model: 'Land Cruiser 300', type: 'suv', price: 115000, image: 'land_cruiser.png', name_uz: 'Toyota Land Cruiser 300', name_ru: 'Toyota Land Cruiser 300', desc_uz: 'Har qanday yo\'lda ishonchli hamroh.', desc_ru: 'Надежный спутник на любой дороге.', hp: 415, speed: '6.7s' },
    { id: 11, brand: 'BYD', model: 'Han EV', type: 'electric', price: 45000, image: 'byd_han.png', name_uz: 'BYD Han EV', name_ru: 'BYD Han EV', desc_uz: 'Zamonaviy elektr sedan.', desc_ru: 'Современный электрический седан.', hp: 517, speed: '3.9s' }
];

let cars = JSON.parse(localStorage.getItem('cars_data')) || defaultCars;

// Force update if default data is newer (has more items)
if (!localStorage.getItem('cars_data') || (Array.isArray(cars) && cars.length < defaultCars.length)) {
    cars = defaultCars;
    localStorage.setItem('cars_data', JSON.stringify(cars));
}

const translations = {
    uz: {
        contact: "Bog'lanish",
        hero_title: "Orzuingizdagi avtomobilni toping",
        hero_subtitle: "Premium klassdagi eng zamonaviy avtomobillar siz uchun",
        view_cars: "Ko'rish",
        all_brands: "Barcha Markalar",
        all_type: "Barcha Turlar",
        all_price: "Barcha Narxlar",
        price_text: "Narxi",
        from: "dan",
        electric: "Elektr",
        sedan: "Sedan",
        suv: "Yo'ltanlamas",
        sport: "Sportkar",
        marketplace_title: "Bizning Avtopark",
        services_title: "Xizmatlarimiz",
        contact_title: "Biz bilan bog'laning",
        hp: "ot kuchi",
        accel: "0-100 km/s",
        no_results: "Hech narsa topilmadi",
        no_favs: "Saralangan avtomobillar mavjud emas",
        loan_calc: "Kredit Kalkulyatori",
        down_payment: "Boshlang'ich to'lov",
        term: "Muddat (oy)",
        monthly: "Oylik to'lov",
        compare: "Solishtirish",
        low_price: "$150,000 gacha",
        high_price: "$150,000 dan yuqori"
    },
    ru: {
        contact: "Связаться",
        hero_title: "Найдите автомобиль своей мечты",
        hero_subtitle: "Самые современные автомобили премиум-класса для вас",
        view_cars: "Смотреть",
        all_brands: "Все Марки",
        all_type: "Все Типы",
        all_price: "Все Цены",
        price_text: "Цена",
        from: "от",
        electric: "Электро",
        sedan: "Седан",
        suv: "Внедорожник",
        sport: "Спорткар",
        marketplace_title: "Наш Автопарк",
        services_title: "Наши Услуги",
        contact_title: "Свяжитесь с нами",
        hp: "л.с.",
        accel: "0-100 км/ч",
        no_results: "Ничего не найдено",
        no_favs: "В списке избранного пока пусто",
        loan_calc: "Кредитный калькулятор",
        down_payment: "Первоначальный взнос",
        term: "Срок (мес)",
        monthly: "Ежемесячный платеж",
        compare: "Сравнить",
        low_price: "До $150,000",
        high_price: "Свыше $150,000"
    }
};

let currentLang = 'uz';
let favorites = JSON.parse(localStorage.getItem('fav_cars')) || [];
let compareList = [];
let showFavoritesOnly = false;

// DOM Elements
const carGrid = document.getElementById('car-grid');
const brandFilter = document.getElementById('brand-filter');
const typeFilter = document.getElementById('type-filter');
const priceFilter = document.getElementById('price-filter');
const langBtn = document.getElementById('lang-btn');
const searchInput = document.getElementById('search-input');
const favCountEl = document.getElementById('fav-count');
const modal = document.getElementById('car-modal');
const modalBody = document.getElementById('modal-body');
const notification = document.getElementById('notification');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const compareBar = document.getElementById('compare-bar');
const compareText = document.getElementById('compare-text');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populateBrandFilter();
    updateFavCount();
    renderCars(cars);
    updateLanguage();

    // Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.car-card, .service-card, .stat-item').forEach(el => observer.observe(el));

    // Navbar Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // Close Modal
    window.onclick = (e) => { if (e.target == modal) closeModal(); };
});

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function toggleLanguage() {
    currentLang = currentLang === 'uz' ? 'ru' : 'uz';
    updateLanguage();
    renderCars(getFilteredCars());
}

function updateLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
    });
    langBtn.textContent = currentLang === 'uz' ? 'RU' : 'UZ';
}

function populateBrandFilter() {
    if (!brandFilter) return;
    const brands = [...new Set(cars.map(car => car.brand))].sort();
    brandFilter.innerHTML = `<option value="all" data-i18n="all_brands">${translations[currentLang].all_brands}</option>`;
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
}

function searchCars() { renderCars(getFilteredCars()); }

function toggleFavoritesView() {
    showFavoritesOnly = !showFavoritesOnly;
    const btn = document.getElementById('favorites-btn');
    btn.classList.toggle('active');
    btn.querySelector('i').className = showFavoritesOnly ? 'fas fa-heart' : 'far fa-heart';
    renderCars(getFilteredCars());
}

function updateFavCount() { if (favCountEl) favCountEl.textContent = favorites.length; }

function toggleFavorite(e, id) {
    if (e) e.stopPropagation();
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
        showNotification(currentLang === 'uz' ? 'Saralanganlarga qo\'shildi' : 'Добавлено в избранное');
    } else {
        favorites.splice(index, 1);
    }
    localStorage.setItem('fav_cars', JSON.stringify(favorites));
    updateFavCount();
    renderCars(getFilteredCars());
}

function toggleCompare(e, id) {
    if (e) e.stopPropagation();
    const index = compareList.indexOf(id);
    if (index === -1) {
        if (compareList.length >= 3) {
            showNotification(currentLang === 'uz' ? 'Maksimal 3 ta mashina' : 'Максимум 3 машины');
            e.target.checked = false;
            return;
        }
        compareList.push(id);
    } else {
        compareList.splice(index, 1);
    }
    updateCompareBar();
}

function updateCompareBar() {
    if (compareList.length > 0) {
        compareBar.classList.add('active');
        compareText.textContent = `${compareList.length} ${currentLang === 'uz' ? 'ta tanlangan' : 'выбрано'}`;
    } else {
        compareBar.classList.remove('active');
    }
}

function openCompareModal() {
    const selectedCars = cars.filter(c => compareList.includes(c.id));
    modalBody.innerHTML = `
        <div class="compare-container" style="display:grid; grid-template-columns: repeat(${selectedCars.length}, 1fr); gap: 20px; padding: 20px;">
            ${selectedCars.map(car => `
                <div class="compare-col" style="text-align:center;">
                    <img src="${car.image}" style="width:100%; border-radius:10px; margin-bottom:15px;">
                    <h3>${car.brand} ${car.model}</h3>
                    <p class="car-price" style="font-size:1.5rem; color:var(--color-primary);">$${new Intl.NumberFormat('en-US').format(car.price)}</p>
                    <div style="margin-top:20px; text-align:left; font-size:0.9rem;">
                        <p><strong>HP:</strong> ${car.hp || '---'}</p>
                        <p><strong>0-100:</strong> ${car.speed || '---'}</p>
                        <p><strong>Type:</strong> ${car.type.toUpperCase()}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    modal.style.display = 'block';
}

function showNotification(msg) {
    if (!notification) return;
    notification.textContent = msg;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function getFilteredCars() {
    const brand = brandFilter?.value || 'all';
    const type = typeFilter?.value || 'all';
    const price = priceFilter?.value || 'all';
    const query = searchInput?.value.toLowerCase() || '';

    return cars.filter(car => {
        const matchBrand = brand === 'all' || car.brand === brand;
        const matchType = type === 'all' || car.type === type;
        const nameUz = car.name_uz?.toLowerCase() || '';
        const nameRu = car.name_ru?.toLowerCase() || '';
        const matchSearch = nameUz.includes(query) || nameRu.includes(query) || car.brand.toLowerCase().includes(query);
        const matchFav = !showFavoritesOnly || favorites.includes(car.id);

        let matchPrice = true;
        if (price === 'low') matchPrice = car.price < 150000;
        if (price === 'high') matchPrice = car.price >= 150000;

        return matchBrand && matchType && matchPrice && matchSearch && matchFav;
    });
}

function filterCars() { renderCars(getFilteredCars()); }

function renderCars(carsToRender) {
    if (!carGrid) return;
    carGrid.innerHTML = '';
    if (carsToRender.length === 0) {
        carGrid.innerHTML = `<div class="empty-state"><i class="fas fa-search"></i><p>${showFavoritesOnly ? translations[currentLang].no_favs : translations[currentLang].no_results}</p></div>`;
        return;
    }
    carsToRender.forEach(car => {
        const isFav = favorites.includes(car.id);
        const isComp = compareList.includes(car.id);
        const card = document.createElement('div');
        card.className = 'car-card';
        card.onclick = () => openModal(car.id);
        card.innerHTML = `
            <div class="compare-checkbox" onclick="event.stopPropagation()">
                <input type="checkbox" ${isComp ? 'checked' : ''} onchange="toggleCompare(event, ${car.id})" title="${translations[currentLang].compare}">
            </div>
            <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(event, ${car.id})">
                <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
            </button>
            <img src="${car.image}" alt="${car.brand}" class="car-image" loading="lazy">
            <div class="car-info">
                <div class="car-header">
                    <h3 class="car-title">${currentLang === 'uz' ? car.name_uz : car.name_ru}</h3>
                    <div class="car-price">$${new Intl.NumberFormat('en-US').format(car.price)}</div>
                </div>
                <div class="car-specs">
                    <span>${translations[currentLang][car.type] || car.type.toUpperCase()}</span>
                    ${car.hp ? `<span><i class="fas fa-bolt"></i> ${car.hp}</span>` : ''}
                </div>
            </div>
        `;
        carGrid.appendChild(card);
    });
}

function openModal(id) {
    const car = cars.find(c => c.id === id);
    if (!car) return;
    const name = currentLang === 'uz' ? car.name_uz : car.name_ru;
    const formattedPrice = new Intl.NumberFormat('en-US').format(car.price);

    modalBody.innerHTML = `
        <div class="modal-body-grid" style="display:grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div class="modal-img-wrap">
                <img src="${car.image}" style="width:100%; border-radius:15px;">
            </div>
            <div class="modal-info-wrap">
                <div class="modal-tabs">
                    <button class="tab-btn active" onclick="switchTab(event, 'specs')">Specs</button>
                    <button class="tab-btn" onclick="switchTab(event, 'calc')">${translations[currentLang].loan_calc}</button>
                </div>
                <div id="tab-specs" class="tab-content">
                    <h2 class="car-title" style="font-size:2rem; margin-bottom:10px;">${name}</h2>
                    <div class="modal-price" style="font-size:2.5rem; color:var(--color-primary); margin-bottom:20px;">$${formattedPrice}</div>
                    <div class="modal-specs-detailed">
                        <div class="spec-detail-item"><label>Brand</label><value>${car.brand}</value></div>
                        <div class="spec-detail-item"><label>HP</label><value>${car.hp || '---'}</value></div>
                        <div class="spec-detail-item"><label>0-100</label><value>${car.speed || '---'}</value></div>
                    </div>
                    <a href="https://t.me/avtosalon" class="btn-primary" style="display:block; text-align:center; margin-top:30px;">Zaxira qilish / Reserve</a>
                </div>
                <div id="tab-calc" class="tab-content" style="display:none;">
                    <div class="calculator-box">
                        <div class="calc-row">
                            <label>${translations[currentLang].down_payment}: $<span id="val-down">0</span></label>
                            <input type="range" id="input-down" min="0" max="${car.price}" step="1000" value="${car.price * 0.2}" oninput="updateLoan(${car.price})">
                        </div>
                        <div class="calc-row">
                            <label>${translations[currentLang].term}: <span id="val-term">24</span></label>
                            <input type="range" id="input-term" min="12" max="60" step="12" value="24" oninput="updateLoan(${car.price})">
                        </div>
                        <div class="calc-result">
                            <h4>${translations[currentLang].monthly}</h4>
                            <div class="calc-price" id="monthly-payment">$0</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    modal.style.display = 'block';
    updateLoan(car.price);
}

function switchTab(e, tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
    document.getElementById(`tab-${tab}`).style.display = 'block';
}

function updateLoan(price) {
    const down = parseInt(document.getElementById('input-down').value);
    const term = parseInt(document.getElementById('input-term').value);
    document.getElementById('val-down').textContent = new Intl.NumberFormat('en-US').format(down);
    document.getElementById('val-term').textContent = term;

    const principal = price - down;
    const rate = 0.12 / 12; // 12% Annual
    const monthly = (principal * rate) / (1 - Math.pow(1 + rate, -term));
    const finalMonthly = principal > 0 ? Math.round(monthly) : 0;

    document.getElementById('monthly-payment').textContent = '$' + new Intl.NumberFormat('en-US').format(finalMonthly);
}

function closeModal() { modal.style.display = 'none'; document.body.style.overflow = 'auto'; }

// PWA Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('SW Registered'))
            .catch(err => console.log('SW Error', err));
    });
}
