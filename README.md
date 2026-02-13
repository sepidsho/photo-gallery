# Optimized Image Gallery Project

This is an individual assignment focused on building a performant image gallery using **Semantic HTML**, **CSS Grid**, and **Vanilla JavaScript**. The project emphasizes code quality, performance optimization, and unit testing with **Jest**.

## 🚀 Features

* **Dual Image Versions:**
    * **Thumbnails:** Optimized, small-sized images for the gallery grid to ensure fast loading.
    * **Full Version:** High-resolution images loaded only when the user clicks on a thumbnail (Lightbox).
* **Performance Optimization:**
    * Implemented **Lazy Loading** (`loading="lazy"`) for all grid images.
    * Minimized DOM manipulation by rendering from a JSON data source.
* **Search & Filtering:**
    * Filter images by specific categories (Nature, Cars, Architecture, Animals).
    * Real-time search functionality based on image tags and alt text.
* **Code Quality:**
    * Separation of concerns: Logic (`logic.js`) is separated from DOM manipulation (`main.js`).
    * **Semantic HTML5** elements (`<main>`, `<figure>`, `<nav>`, `<header>`) used for better accessibility (WCAG).

## 🧪 Testing

Unit tests are written using **Jest** to ensure the reliability of the filtering and search logic.

To run the tests:
```bash
npm test