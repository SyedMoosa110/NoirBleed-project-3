// Shop Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeShopPage();
});

// Sample products database
const productsDatabase = [
    {
        id: 1,
        name: 'Urban Rebellion Tee',
        price: 29.99,
        originalPrice: 39.99,
        category: 'tshirts',
        image: 'images/tshirt-men.png',
        colors: ['black', 'white', 'red'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        features: ['limited', 'new'],
        rating: 4.8,
        reviews: 127,
        popularity: 95
    },
    {
        id: 2,
        name: 'Street Art Hoodie',
        price: 59.99,
        originalPrice: 79.99,
        category: 'hoodies',
        // --- IMAGE UPDATED HERE ---
        image: 'images/hoodie-charcoal.jpeg',
        colors: ['black', 'gray', 'red'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        features: ['sale', 'limited'],
        rating: 4.9,
        reviews: 203,
        popularity: 88
    },
    {
        id: 3,
        name: 'Noir Graphic Crop Hoodie',
        price: 54.99,
        originalPrice: 64.99,
        category: 'crop-hoodies',
        // --- IMAGE UPDATED HERE ---
        image: 'images/hoodie-black.jpeg',
        colors: ['black', 'white'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        features: ['new', 'sale'],
        rating: 4.7,
        reviews: 89,
        popularity: 76
    },
    {
        id: 4,
        name: 'Electric Series Tee',
        price: 32.99,
        category: 'tshirts',
        image: 'images/tshirt-women.png',
        colors: ['black', 'white', 'red', 'gray'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        features: ['new'],
        rating: 4.6,
        reviews: 156,
        popularity: 82
    },
    {
        id: 5,
        name: 'Rebellion Crop Hoodie',
        price: 49.99,
        category: 'crop-hoodies',
        // --- IMAGE UPDATED HERE ---
        image: 'images/hoodie-taupe.jpeg',
        colors: ['black', 'gray'],
        sizes: ['XS', 'S', 'M', 'L'],
        features: ['limited'],
        rating: 4.8,
        reviews: 92,
        popularity: 79
    },
    {
        id: 6,
        name: 'Underground Hoodie',
        price: 64.99,
        category: 'hoodies',
        // --- IMAGE UPDATED HERE ---
        image: 'images/hoodie-light-grey.jpeg',
        colors: ['black', 'gray', 'white'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        features: [],
        rating: 4.5,
        reviews: 134,
        popularity: 71
    }
];

let filteredProducts = [...productsDatabase];
let currentPage = 1;
let productsPerPage = 12;
let currentSort = 'featured';
let activeFilters = {
    category: [],
    size: [],
    color: [],
    feature: [],
    priceMin: 0,
    priceMax: 200
};

// (⚡ Keep the rest of your existing functions: initializeShopPage, filters, sort, pagination, quick view, cart etc.)
// No changes needed except the product.image updates above