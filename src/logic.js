// src/logic.js

export function filterByCategory(images, category) {
    if (!category || category === 'all') {
        return images;
    }
    return images.filter(img => img.category === category);
}

export function searchImages(images, query) {
    if (!query) {
        return images;
    }
    const lowerQuery = query.toLowerCase();
    return images.filter(img => 
        img.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
        img.alt.toLowerCase().includes(lowerQuery)
    );
}