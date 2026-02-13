import { filterByCategory, searchImages } from './logic.js';

// دیتای ساختگی برای تست
const mockData = [
    { id: 1, category: 'nature', tags: ['tree'], alt: 'forest' },
    { id: 2, category: 'cars', tags: ['bmw'], alt: 'car' },
    { id: 3, category: 'nature', tags: ['river'], alt: 'water' }
];

describe('Image Gallery Logic', () => {
    
    // تست اول: فیلتر کردن
    test('filterByCategory should return only nature images', () => {
        const result = filterByCategory(mockData, 'nature');
        expect(result.length).toBe(2);
        expect(result[0].category).toBe('nature');
    });

    // تست دوم: وقتی همه را انتخاب میکنیم
    test('filterByCategory should return all images if category is all', () => {
        const result = filterByCategory(mockData, 'all');
        expect(result.length).toBe(3);
    });

    // تست سوم: جستجو
    test('searchImages should find image by tag', () => {
        const result = searchImages(mockData, 'bmw');
        expect(result.length).toBe(1);
        expect(result[0].tags).toContain('bmw');
    });
});