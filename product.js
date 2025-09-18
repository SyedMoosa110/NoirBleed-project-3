// Product Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeProductPage();
});

// Sample product data
const productData = {
    'graphic-tee-1': {
        name: 'Urban Rebellion Tee',
        price: 29.99,
        originalPrice: 39.99,
        category: 'T-Shirts',
        sku: 'NB-2025-001',
        description: 'Unleash your rebellious spirit with this exclusive graphic tee from NoIrBleed.',
        images: [
            "images/tshirt-men.png",
            "images/tshirt-women.png",
            "images/tshirt-black.png",
            "images/tshirt-white.png"
        ],
        colors: ['black', 'white', 'red', 'gray'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        stock: 8,
        reviews: 127,
        rating: 4.8
    }
};

let selectedProduct = productData['graphic-tee-1'];
let selectedSize = 'S';
let selectedColor = 'black';
let quantity = 1;

function initializeProductPage() {
    setupProductDetails();
    setupImageGallery();
    setupProductOptions();
    setupTabs();
    setupRelatedProducts();
    updateURLParams();
}

function setupProductDetails() {
    const product = selectedProduct;
    
    document.getElementById('detailProductTitle').textContent = product.name;
    document.getElementById('detailProductPrice').textContent = `$${product.price}`;
    document.getElementById('productSKU').textContent = product.sku;
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productCategoryMeta').textContent = product.category;
    document.getElementById('productName').textContent = product.name;
    document.querySelector('.stock-info').textContent = `Only ${product.stock} left in stock!`;
}

function setupImageGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainProductImage');
    
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
            mainImage.src = selectedProduct.images[index];
        });
    });
}

function setupProductOptions() {
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = btn.dataset.size;
        });
    });
    
    const colorButtons = document.querySelectorAll('.color-btn');
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            colorButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedColor = btn.dataset.color;
            updateProductImage();
        });
    });
}

function updateProductImage() {
    const mainImage = document.getElementById('mainProductImage');
    const colorImages = {
        black: "images/tshirt-black.png",
        white: "images/tshirt-white.png",
        red: "images/tshirt-red.png",
        gray: "images/tshirt-gray.png"
    };
    mainImage.src = colorImages[selectedColor] || "images/tshirt-men.png";
}

function changeQuantity(delta) {
    const quantityInput = document.getElementById('productQuantity');
    const newQuantity = parseInt(quantityInput.value) + delta;
    
    if (newQuantity >= 1 && newQuantity <= selectedProduct.stock) {
        quantity = newQuantity;
        quantityInput.value = quantity;
    }
}

function addProductToCart() {
    const product = {
        id: selectedProduct.sku,
        name: selectedProduct.name,
        price: selectedProduct.price,
        size: selectedSize,
        color: selectedColor,
        quantity: quantity,
        image: document.getElementById('mainProductImage').src
    };
    
    if (typeof addToCart === 'function') {
        addToCart(product);
    }
    
    showAddToCartSuccess();
}

function showAddToCartSuccess() {
    const successMsg = document.createElement('div');
    successMsg.className = 'add-to-cart-success';
    successMsg.innerHTML = `
        <div class="success-content">
            ✅ Added to cart successfully!
            <button onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #00ff00;
        color: #000;
        padding: 1rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
        if (successMsg.parentElement) {
            successMsg.remove();
        }
    }, 3000);
}

function buyNow() {
    addProductToCart();
    window.location.href = 'checkout.html';
}

function toggleWishlist() {
    const wishlistBtn = document.querySelector('.wishlist-btn');
    const isWishlisted = wishlistBtn.classList.contains('wishlisted');
    
    if (isWishlisted) {
        wishlistBtn.classList.remove('wishlisted');
        wishlistBtn.innerHTML = '🤍 Add to Wishlist';
    } else {
        wishlistBtn.classList.add('wishlisted');
        wishlistBtn.innerHTML = '❤️ Added to Wishlist';
    }
}

function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

function setupRelatedProducts() {
    const relatedGrid = document.getElementById('relatedProducts');
    // --- IMAGES UPDATED HERE ---
    const relatedProducts = [
        { id: 1, name: 'Street Art Hoodie', price: 59.99, image: 'images/hoodie-charcoal.jpeg' },
        { id: 2, name: 'Rebel Crop Hoodie', price: 34.99, image: 'images/hoodie-taupe.jpeg' },
        { id: 3, name: 'Urban Legend Tee', price: 29.99, image: 'images/tshirt-women.png' },
        { id: 4, name: 'Noir Graphic Hoodie', price: 64.99, image: 'images/hoodie-black.jpeg' }
    ];
    
    relatedGrid.innerHTML = relatedProducts.map(product => `
        <div class="related-product">
            <div class="related-image"><img src="${product.image}" alt="${product.name}"></div>
            <h4>${product.name}</h4>
            <p class="related-price">$${product.price}</p>
            <button class="quick-add-btn" onclick="quickAddToCart(${product.id})">
                Quick Add
            </button>
        </div>
    `).join('');
}

function quickAddToCart(productId) {
    console.log('Quick adding product:', productId);
    showAddToCartSuccess();
}

function updateURLParams() {
    const params = new URLSearchParams();
    params.set('size', selectedSize);
    params.set('color', selectedColor);
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', newUrl);
}

function loadURLParams() {
    const params = new URLSearchParams(window.location.search);
    
    if (params.get('size')) {
        selectedSize = params.get('size');
        document.querySelector(`[data-size="${selectedSize}"]`)?.classList.add('active');
    }
    
    if (params.get('color')) {
        selectedColor = params.get('color');
        document.querySelector(`[data-color="${selectedColor}"]`)?.classList.add('active');
        updateProductImage();
    }
}

loadURLParams();