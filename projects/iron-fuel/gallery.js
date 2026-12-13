const screens = {
    home: 'Главная страница',
    catalog: 'Каталог товаров',
    search: 'Поиск, фильтрация и сортировка',
    product: 'Карточка товара',
    sale: 'Зимняя распродажа',
    cart: 'Корзина и скидки',
    checkout: 'Оформление заказа',
    success: 'Подтверждение заказа',
    about: 'О компании',
    map: 'Карта и маршруты'
};
const grid = document.querySelector('.grid');
const tabs = document.querySelectorAll('.switch button');
const dialog = document.querySelector('dialog');
const frame = dialog.querySelector('.frame');
const image = frame.querySelector('img');
const zoom = document.querySelector('#zoom');
const desktop = Object.keys(screens);
const mobileFiles = desktop.filter(file => !['search', 'success'].includes(file));
let collection;
let current;

function showGallery(mobile) {
    grid.replaceChildren();
    grid.classList.toggle('mobile', mobile);
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(mobile === (i === 1))));
    const files = mobile ? mobileFiles : desktop;
    for (const file of files) {
        const label = screens[file];
        const button = document.createElement('button');
        const photo = new Image(mobile ? 390 : 1920, mobile ? 844 : 1080);
        photo.loading = 'lazy';
        photo.src = 'images/' + (mobile ? 'mobile-' : '') + file + '.png';
        photo.alt = '';
        button.append(photo, label + ' ↗');
        button.addEventListener('click', () => openPhoto(files, file));
        grid.append(button);
    }
}

function openPhoto(buttons, selected) {
    collection = buttons;
    current = buttons.indexOf(selected);
    const label = screens[selected];
    image.src = 'images/' + (collection === mobileFiles ? 'mobile-' : '') + selected + '.png';
    image.alt = label;
    document.querySelector('#caption').textContent = label;
    frame.classList.remove('full');
    zoom.textContent = '100%';
    if (!dialog.open) dialog.showModal();
}

function step(offset) {
    openPhoto(collection, collection[(current + offset + collection.length) % collection.length]);
}

tabs.forEach((tab, i) => tab.addEventListener('click', () => showGallery(i === 1)));
document.querySelector('.hero').onclick = () => openPhoto(desktop, 'home');
document.querySelector('#prev').onclick = () => step(-1);
document.querySelector('#next').onclick = () => step(1);
document.querySelector('#close').onclick = () => dialog.close();
dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
};
zoom.onclick = image.onclick = () => {
    zoom.textContent = frame.classList.toggle('full') ? 'Вписать' : '100%';
};
showGallery(false);
