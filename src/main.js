import { filterByCategory, searchImages } from './logic.js';

let allImages = [];

const galleryGrid = document.getElementById('gallery-grid');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn'); // کلاس دکمه‌ها در HTML باید filter-btn باشد
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-btn');

// بارگذاری عکس‌ها
async function loadImages() {
    try {
        const response = await fetch('./data.json');
        if (!response.ok) throw new Error('Failed to load data');
        allImages = await response.json();
        renderGallery(allImages);
    } catch (error) {
        console.error('Error:', error);
        galleryGrid.innerHTML = '<p>Error loading images. Please run with Live Server.</p>';
    }
}

// نمایش گالری
function renderGallery(images) {
    galleryGrid.innerHTML = '';
    if (images.length === 0) {
        galleryGrid.innerHTML = '<p>No images found.</p>';
        return;
    }

    images.forEach(img => {
        const figure = document.createElement('figure');
        // Lazy loading
        figure.innerHTML = `
            <img src="${img.thumbUrl}" alt="${img.alt}" loading="lazy" width="300">
        `;
        figure.addEventListener('click', () => openLightbox(img));
        galleryGrid.appendChild(figure);
    });
}

// لایت‌باکس (نمایش عکس بزرگ)
function openLightbox(img) {
    lightboxImg.src = img.fullUrl;
    lightbox.classList.remove('hidden');
}

// بستن لایت‌باکس
closeBtn.addEventListener('click', () => {
    lightbox.classList.add('hidden');
    lightboxImg.src = '';
});

// سرچ و فیلتر (از توابع logic.js استفاده می‌کنیم)
// (این بخش را ساده نوشتم تا فقط کار کند)
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const filtered = searchImages(allImages, query);
        renderGallery(filtered);
    });
}

// اجرا
loadImages();