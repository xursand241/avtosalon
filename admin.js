let cars = JSON.parse(localStorage.getItem('cars_data')) || [];
const carListBody = document.getElementById('admin-car-list');
const carForm = document.getElementById('car-form');
const adminModal = document.getElementById('admin-modal');
const notification = document.getElementById('notification');

document.addEventListener('DOMContentLoaded', () => {
    // Check if previously authenticated in this session
    if (sessionStorage.getItem('admin_authenticated') === 'true') {
        showAdmin();
    }

    document.getElementById('current-date').textContent = new Date().toLocaleDateString('uz-UZ', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
});

function checkAuth() {
    const code = document.getElementById('admin-passcode').value;
    const errorEl = document.getElementById('auth-error');

    if (code === '1234') {
        sessionStorage.setItem('admin_authenticated', 'true');
        showAdmin();
    } else {
        errorEl.textContent = 'Invalid Passcode. Access Denied.';
    }
}

function showAdmin() {
    document.getElementById('login-wall').style.display = 'none';
    document.getElementById('admin-app').style.display = 'grid';
    renderAdminTable();
    updateStats();
}

function logoutAdmin() {
    sessionStorage.removeItem('admin_authenticated');
    window.location.reload();
}

function updateStats() {
    if (!document.getElementById('total-cars')) return;
    document.getElementById('total-cars').textContent = cars.length;
    const brands = [...new Set(cars.map(c => c.brand))];
    document.getElementById('total-brands').textContent = brands.length;
    const total = cars.reduce((acc, c) => acc + c.price, 0);
    document.getElementById('avg-price').textContent = '$' + new Intl.NumberFormat('en-US').format(total);
}

function renderAdminTable(data = cars) {
    if (!carListBody) return;
    carListBody.innerHTML = '';
    data.forEach((car) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td style="font-family: monospace; color: var(--color-primary);">#${car.id}</td>
            <td><img src="${car.image}" class="admin-car-img" style="width:100px; height:60px; object-fit:cover; border-radius:10px;"></td>
            <td>
                <div style="font-weight:700; font-size:1.1rem;">${car.brand} ${car.model}</div>
                <div style="font-size:0.8rem; color:var(--color-text-muted);">${car.type.toUpperCase()}</div>
            </td>
            <td><span style="background:rgba(255,255,255,0.05); padding:5px 12px; border-radius:100px; font-size:0.7rem;">${car.type}</span></td>
            <td class="price-cell" style="font-family: var(--font-heading);">$${new Intl.NumberFormat('en-US').format(car.price)}</td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon edit" onclick="editCar(${car.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon delete" onclick="deleteCar(${car.id})"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        carListBody.appendChild(row);
    });
}

function handleSearch() {
    const query = document.getElementById('admin-search').value.toLowerCase();
    const filtered = cars.filter(c =>
        c.brand.toLowerCase().includes(query) ||
        c.model.toLowerCase().includes(query)
    );
    renderAdminTable(filtered);
}

function openAddModal() {
    document.getElementById('modal-title').textContent = 'Register New Asset';
    carForm.reset();
    document.getElementById('car-index').value = '';
    adminModal.style.display = 'block';
}

function closeAdminModal() { adminModal.style.display = 'none'; }

function editCar(id) {
    const car = cars.find(c => c.id === id);
    if (!car) return;
    document.getElementById('modal-title').textContent = 'Edit Asset';
    document.getElementById('car-index').value = id;
    document.getElementById('form-brand').value = car.brand;
    document.getElementById('form-model').value = car.model;
    document.getElementById('form-type').value = car.type;
    document.getElementById('form-price').value = car.price;
    document.getElementById('form-image').value = car.image;
    document.getElementById('form-hp').value = car.hp || '';
    document.getElementById('form-speed').value = car.speed || '';
    document.getElementById('form-desc-uz').value = car.desc_uz || '';
    document.getElementById('form-desc-ru').value = car.desc_ru || '';
    adminModal.style.display = 'block';
}

function deleteCar(id) {
    if (confirm('Permanently delete this asset from registry?')) {
        cars = cars.filter(c => c.id !== id);
        saveAndRefresh();
        showNotification('Asset successfully de-registered');
    }
}

function handleCarSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('car-index').value;
    const brand = document.getElementById('form-brand').value;
    const model = document.getElementById('form-model').value;

    const carData = {
        id: id ? parseInt(id) : Date.now(),
        brand: brand,
        model: model,
        type: document.getElementById('form-type').value,
        price: parseInt(document.getElementById('form-price').value),
        image: document.getElementById('form-image').value,
        hp: parseInt(document.getElementById('form-hp').value) || null,
        speed: document.getElementById('form-speed').value,
        desc_uz: document.getElementById('form-desc-uz').value,
        desc_ru: document.getElementById('form-desc-ru').value,
        name_uz: `${brand} ${model}`, // Auto-naming
        name_ru: `${brand} ${model}`
    };

    if (id) {
        const index = cars.findIndex(c => c.id === parseInt(id));
        cars[index] = carData;
        showNotification('Registry updated');
    } else {
        cars.push(carData);
        showNotification('New asset registered');
    }
    saveAndRefresh();
    closeAdminModal();
}

function saveAndRefresh() {
    localStorage.setItem('cars_data', JSON.stringify(cars));
    renderAdminTable();
    updateStats();
}

function showNotification(msg) {
    if (!notification) return;
    notification.textContent = msg;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
}
