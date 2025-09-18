// shop.js - Enhanced shop functionality
let shopCart = [];
let currentPage = 1;
let itemsPerPage = 12;
let totalProducts = 200;
let filteredProducts = [];
let currentSort = 'featured';
let activeFilters = {
  categories: [],
  sizes: [],
  colors: [],
  features: [],
  priceMin: 0,
  priceMax: 200
};

// Enhanced product data with more details
const enhancedProducts = [
  // T-Shirts (100 items)
  ...Array.from({length: 100}, (_, i) => ({
    id: `tshirt-${i + 1}`,
    name: `Graphic Tee #${i + 1}`,
    price: 29.99 + (i % 20),
    originalPrice: 39.99 + (i % 20),
    category: 'tshirts',
    type: 'T-Shirt',
    image: '👕',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['black', 'white', 'red', 'gray'],
    features: i < 20 ? ['limited', 'new'] : i < 40 ? ['new'] : i < 60 ? ['sale'] : [],
    rating: 4 + Math.random(),
    reviews: Math.floor(Math.random() * 200) + 10,
    inStock: Math.random() > 0.1,
    description: `Exclusive streetwear graphic tee with unique underground artwork design.`,
    isNew: i < 30,
    isLimited: i < 10,
    onSale: i >= 60 && i < 80
  })),
  // Hoodies (50 items)
  ...Array.from({length: 50}, (_, i) => ({
    id: `hoodie-${i + 1}`,
    name: `Street Hoodie #${i + 1}`,
    price: 59.99 + (i % 30),
    originalPrice: 79.99 + (i % 30),
    category: 'hoodies',
    type: 'Hoodie',
    image: '🧥',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['black', 'white', 'red', 'gray'],
    features: i < 10 ? ['limited', 'new'] : i < 20 ? ['new'] : i < 30 ? ['sale'] : [],
    rating: 4 + Math.random(),
    reviews: Math.floor(Math.random() * 150) + 15,
    inStock: Math.random() > 0.1,
    description: `Premium quality hoodie with bold street-inspired graphics.`,
    isNew: i < 15,
    isLimited: i < 5,
    onSale: i >= 30 && i < 40
  })),
  // Crop Hoodies (50 items - ladies only)
  ...Array.from({length: 50}, (_, i) => ({
    id: `crop-hoodie-${i + 1}`,
    name: `Crop Hoodie #${i + 1} (Ladies)`,
    price: 54.99 + (i % 25),
    originalPrice: 69.99 + (i % 25),
    category: 'crop-hoodies',
    type: 'Crop Hoodie',
    image: '👚',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['black', 'white', 'red', 'gray'],
    features: i < 10 ? ['limited', 'new'] : i < 20 ? ['new'] : i < 30 ? ['sale'] : [],
    rating: 4 + Math.random(),
    reviews: Math.floor(Math.random() * 120) + 8,
    inStock: Math.random() > 0.1,
    description: `Stylish crop hoodie designed exclusively for the modern street fashion enthusiast.`,
    isNew: i < 12,
    isLimited: i < 3,
    onSale: i >= 25 && i < 35
  }))
];

// Initialize shop page
document.addEventListener('DOMContentLoaded', () => {
  filteredProducts = [...enhancedProducts];
  renderProducts();
  setupShopEventListeners();
  updateResultsCount();
});

// Render products with pagination
function renderProducts() {
  const productGrid = document.getElementById('shopProductGrid');
  if (!productGrid) return;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  productGrid.innerHTML = productsToShow.map(product => {
    const discount = product.onSale ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    return `
      <div class="product-card" data-id="${product.id}">
        ${product.isNew ? '<div class="product-badge new">NEW</div>' : ''}
        ${product.isLimited ? '<div class="product-badge limited">LIMITED</div>' : ''}
        ${product.onSale ? `<div class="product-badge sale">-${discount}%</div>` : ''}
        
        <div class="product-image" onclick="openQuickView('${product.id}')">
          ${product.image}
          <div class="product-overlay">
            <button class="quick-view-btn">Quick View</button>
          </div>
        </div>
        
        <div class="product-info">
          <div class="product-rating">
            <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
            <span class="rating-count">(${product.reviews})</span>
          </div>
          
          <h3 onclick="goToProduct('${product.id}')">${product.name}</h3>
          
          <div class="product-price">
            <span class="current-price">${product.price.toFixed(2)}</span>
            ${product.onSale ? `<span class="original-price">${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          
          <div class="product-actions">
            <button class="add-to-cart ${!product.inStock ? 'out-of-stock' : ''}" 
                    onclick="addToCart('${product.id}')" 
                    ${!product.inStock ? 'disabled' : ''}>
              ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button class="wishlist-btn" onclick="toggleWishlist('${product.id}')">❤️</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  renderPagination();
}

// Setup shop event listeners
function setupShopEventListeners() {
  // Filter toggle
  const filterToggle = document.getElementById('filterToggle');
  if (filterToggle) {
    filterToggle.addEventListener('click', () => {
      const sidebar = document.getElementById('shopSidebar');
      sidebar.classList.toggle('mobile-open');
    });
  }

  // Sort functionality
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      sortProducts();
      renderProducts();
    });
  }

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const view = e.target.dataset.view;
      const productGrid = document.getElementById('shopProductGrid');
      productGrid.className = view === 'list' ? 'product-grid-list' : 'product-grid-shop';
    });
  });

  // Filter checkboxes
  document.querySelectorAll('input[name="category"]').forEach(checkbox => {
    checkbox.addEventListener('change', updateFilters);
  });
  
  document.querySelectorAll('input[name="size"]').forEach(checkbox => {
    checkbox.addEventListener('change', updateFilters);
  });
  
  document.querySelectorAll('input[name="color"]').forEach(checkbox => {
    checkbox.addEventListener('change', updateFilters);
  });
  
  document.querySelectorAll('input[name="feature"]').forEach(checkbox => {
    checkbox.addEventListener('change', updateFilters);
  });

  // Price range
  const priceSlider = document.getElementById('priceSlider');
  if (priceSlider) {
    priceSlider.addEventListener('input', (e) => {
      activeFilters.priceMax = parseInt(e.target.value);
      document.getElementById('priceMax').value = e.target.value;
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = e.target.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing with email: ${email}`);
      e.target.reset();
    });
  }
}

// Update filters and re-render products
function updateFilters() {
  // Get category filters
  activeFilters.categories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
    .map(cb => cb.value);
  
  // Get size filters
  activeFilters.sizes = Array.from(document.querySelectorAll('input[name="size"]:checked'))
    .map(cb => cb.value);
  
  // Get color filters
  activeFilters.colors = Array.from(document.querySelectorAll('input[name="color"]:checked'))
    .map(cb => cb.value);
  
  // Get feature filters
  activeFilters.features = Array.from(document.querySelectorAll('input[name="feature"]:checked'))
    .map(cb => cb.value);

  applyFilters();
}

// Apply filters to products
function applyFilters() {
  filteredProducts = enhancedProducts.filter(product => {
    // Category filter
    if (activeFilters.categories.length > 0 && !activeFilters.categories.includes('all')) {
      if (!activeFilters.categories.includes(product.category)) return false;
    }
    
    // Size filter
    if (activeFilters.sizes.length > 0) {
      if (!activeFilters.sizes.some(size => product.sizes.includes(size.toUpperCase()))) return false;
    }
    
    // Color filter
    if (activeFilters.colors.length > 0) {
      if (!activeFilters.colors.some(color => product.colors.includes(color))) return false;
    }
    
    // Feature filter
    if (activeFilters.features.length > 0) {
      if (!activeFilters.features.some(feature => product.features.includes(feature))) return false;
    }
    
    // Price filter
    if (product.price < activeFilters.priceMin || product.price > activeFilters.priceMax) return false;
    
    return true;
  });

  currentPage = 1;
  sortProducts();
  renderProducts();
  updateResultsCount();
}

// Sort products
function sortProducts() {
  switch (currentSort) {
    case 'newest':
      filteredProducts.sort((a, b) => b.isNew - a.isNew);
      break;
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'popularity':
      filteredProducts.sort((a, b) => b.reviews - a.reviews);
      break;
    default: // featured
      filteredProducts.sort((a, b) => (b.isLimited * 2 + b.isNew) - (a.isLimited * 2 + a.isNew));
  }
}

// Render pagination
function renderPagination() {
  const pagination = document.getElementById('pagination');
  if (!pagination) return;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  let paginationHTML = '';
  
  // Previous button
  paginationHTML += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">← Previous</button>`;
  
  // Page numbers
  for (let i = 1; i <= Math.min(totalPages, 5); i++) {
    paginationHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
  }
  
  if (totalPages > 5) {
    paginationHTML += '<span class="page-dots">...</span>';
    paginationHTML += `<button class="page-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
  }
  
  // Next button
  paginationHTML += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next →</button>`;
  
  pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  if (page >= 1 && page <= totalPages) {
    currentPage = page;
    renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Update results count
function updateResultsCount() {
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    const endIndex = Math.min(currentPage * itemsPerPage, filteredProducts.length);
    resultsCount.textContent = `Showing ${startIndex}-${endIndex} of ${filteredProducts.length} products`;
  }
}

// Quick view functionality
function openQuickView(productId) {
  const product = enhancedProducts.find(p => p.id === productId);
  if (!product) return;

  document.getElementById('quickViewImage').textContent = product.image;
  document.getElementById('quickViewTitle').textContent = product.name;
  document.getElementById('quickViewPrice').textContent = `${product.price.toFixed(2)}`;
  
  const modal = document.getElementById('quickViewModal');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function addQuickToCart() {
  // Add quick view item to cart
  alert('Item added to cart!');
  closeQuickView();
}

function viewFullProduct() {
  // Navigate to full product page
  window.location.href = 'product.html';
}

// Clear all filters
function clearAllFilters() {
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('priceMin').value = '';
  document.getElementById('priceMax').value = '';
  document.getElementById('priceSlider').value = 200;
  
  activeFilters = {
    categories: [],
    sizes: [],
    colors: [],
    features: [],
    priceMin: 0,
    priceMax: 200
  };
  
  applyFilters();
}

// Go to product page
function goToProduct(productId) {
  localStorage.setItem('currentProduct', productId);
  window.location.href = 'product.html';
}

// Toggle wishlist
function toggleWishlist(productId) {
  // Wishlist functionality
  const btn = event.target;
  btn.style.color = btn.style.color === 'red' ? '' : 'red';
  alert('Wishlist functionality - item ' + (btn.style.color === 'red' ? 'added!' : 'removed!'));
}

// Add to cart (enhanced)
function addToCart(productId) {
  const product = enhancedProducts.find(p => p.id === productId);
  if (!product || !product.inStock) return;

  if (!shopCart) shopCart = [];
  
  const existingItem = shopCart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    shopCart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  showAddToCartAnimation(productId);
}

function showAddToCartAnimation(productId) {
  const productCard = document.querySelector(`[data-id="${productId}"]`);
  if (productCard) {
    productCard.style.transform = 'scale(1.05)';
    setTimeout(() => {
      productCard.style.transform = '';
    }, 200);
  }
  
  // Show notification
  showNotification('Item added to cart!', 'success');
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? '#00ff00' : '#ff0040'};
    color: #000;
    padding: 1rem 2rem;
    border-radius: 10px;
    z-index: 4000;
    font-weight: bold;
    animation: slideInRight 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// ========================================
// product.js - Individual product page functionality
// ========================================

let currentProduct = null;
let selectedSize = 'M';
let selectedColor = 'black';
let productQuantity = 1;
let currentImageIndex = 0;

// Initialize product page
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.pathname.includes('product.html')) {
    loadProduct();
    setupProductEventListeners();
    loadRelatedProducts();
  }
});

function loadProduct() {
  const productId = localStorage.getItem('currentProduct') || 'tshirt-1';
  currentProduct = enhancedProducts.find(p => p.id === productId) || enhancedProducts[0];
  
  if (currentProduct) {
    renderProductDetails();
  }
}

function renderProductDetails() {
  // Update breadcrumb
  document.getElementById('productCategory').textContent = currentProduct.type + 's';
  document.getElementById('productName').textContent = currentProduct.name;
  
  // Update product details
  document.getElementById('detailProductTitle').textContent = currentProduct.name;
  document.getElementById('detailProductPrice').textContent = `${currentProduct.price.toFixed(2)}`;
  document.getElementById('productSKU').textContent = currentProduct.id.toUpperCase();
  document.getElementById('productCategoryMeta').textContent = currentProduct.type + 's';
  
  // Update main image
  document.getElementById('mainProductImage').textContent = currentProduct.image;
}

function setupProductEventListeners() {
  // Size selection
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      selectedSize = e.target.dataset.size;
    });
  });
  
  // Color selection
  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      selectedColor = e.target.dataset.color;
    });
  });
  
  // Thumbnail gallery
  document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      currentImageIndex = index;
      // Update main image based on thumbnail
    });
  });
  
  // Product tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tabId = e.target.dataset.tab;
      switchTab(tabId);
    });
  });
}

function changeQuantity(change) {
  const quantityInput = document.getElementById('productQuantity');
  const newQuantity = Math.max(1, Math.min(10, productQuantity + change));
  productQuantity = newQuantity;
  quantityInput.value = newQuantity;
}

function addProductToCart() {
  if (!currentProduct) return;
  
  const cartItem = {
    ...currentProduct,
    selectedSize,
    selectedColor,
    quantity: productQuantity
  };
  
  // Add to cart logic
  addToCart(currentProduct.id);
  showNotification(`Added ${productQuantity} x ${currentProduct.name} (${selectedSize}, ${selectedColor}) to cart!`, 'success');
}

function buyNow() {
  addProductToCart();
  // Redirect to checkout
  setTimeout(() => {
    window.location.href = 'checkout.html';
  }, 500);
}

function toggleWishlist() {
  const btn = event.target;
  btn.textContent = btn.textContent === '❤️ Add to Wishlist' ? '💖 Remove from Wishlist' : '❤️ Add to Wishlist';
  btn.style.background = btn.textContent.includes('Remove') ? '#ff0040' : '#333';
}

function switchTab(tabId) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
  
  // Update tab content
  document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
}

function loadRelatedProducts() {
  const relatedGrid = document.getElementById('relatedProducts');
  if (!relatedGrid || !currentProduct) return;
  
  // Get 4 related products from the same category
  const relatedProducts = enhancedProducts
    .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, 4);
  
  relatedGrid.innerHTML = relatedProducts.map(product => `
    <div class="product-card" onclick="goToProduct('${product.id}')">
      <div class="product-image">${product.image}</div>
      <div class="product-info">
        <h4>${product.name}</h4>
        <div class="product-price">${product.price.toFixed(2)}</div>
        <button class="add-to-cart" onclick="event.stopPropagation(); addToCart('${product.id}')">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function toggleFaq(element) {
  const faqItem = element.parentElement;
  const isActive = faqItem.classList.contains('active');
  
  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Open clicked item if it wasn't active
  if (!isActive) {
    faqItem.classList.add('active');
  }
}

// ========================================
// contact.js - Contact page functionality
// ========================================

// Initialize contact page
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.pathname.includes('contact.html')) {
    setupContactEventListeners();
  }
});

function setupContactEventListeners() {
  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmission);
  }
  
  // FAQ toggles
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => toggleFaq(question));
  });
}

function handleContactSubmission(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const contactData = Object.fromEntries(formData.entries());
  
  // Validate required fields
  const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
  const missingFields = requiredFields.filter(field => !contactData[field]);
  
  if (missingFields.length > 0) {
    alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
    return;
  }
  
  // Simulate form submission
  setTimeout(() => {
    showContactSuccessModal(contactData);
    e.target.reset();
  }, 1000);
  
  // Show loading state
  const submitBtn = e.target.querySelector('.submit-btn');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1000);
}

function showContactSuccessModal(contactData) {
  const modal = document.getElementById('contactSuccessModal');
  if (!modal) return;
  
  // Generate message ID
  const messageId = '#MSG-2025-' + Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  document.getElementById('messageId').textContent = messageId;
  document.getElementById('messageSubject').textContent = contactData.subject;
  
  modal.style.display = 'flex';
}

function closeContactModal() {
  const modal = document.getElementById('contactSuccessModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

// Support functions
function openLiveChat() {
  alert('Live chat feature would open here! Currently connecting you to our support team...');
}

function trackOrder() {
  const orderNumber = prompt('Please enter your order number:');
  if (orderNumber) {
    alert(`Tracking order ${orderNumber}... (This would redirect to tracking page)`);
  }
}

function startReturn() {
  alert('Return process initiated! You would be redirected to our returns portal.');
}

function viewSizeGuide() {
  alert('Size guide would open in a modal or new page.');
}

function openHelpCenter() {
  alert('Help center would open with comprehensive FAQ and guides.');
}

function openDirections() {
  alert('This would open directions to our studio in your default maps app.');
}

function scheduleVisit() {
  alert('Studio visit scheduler would open here. You could book an appointment!');
}

// Global cart functions (shared across all pages)
function toggleCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (cartSidebar) {
    cartSidebar.classList.toggle('open');
  }
}

function updateCartUI() {
  const cart = shopCart || [];
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');

  if (!cartCount || !cartItems || !cartTotal) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = `${totalPrice.toFixed(2)}`;

  cartItems.innerHTML = cart.length === 0 ? 
    '<div style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</div>' :
    cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">${item.image}</div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">${item.price.toFixed(2)}</div>
          <div class="quantity-controls">
            <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
            <button class="qty-btn" onclick="removeFromCart('${item.id}')" style="margin-left: 10px; background: #ff0040;">×</button>
          </div>
        </div>
      </div>
    `).join('');
}

function updateQuantity(productId, change) {
  if (!shopCart) return;
  
  const item = shopCart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    }
  }
  updateCartUI();
}

function removeFromCart(productId) {
  if (!shopCart) return;
  
  shopCart = shopCart.filter(item => item.id !== productId);
  updateCartUI();
}

function proceedToCheckout() {
  if (!shopCart || shopCart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  // Store cart data for checkout page
  sessionStorage.setItem('checkoutCart', JSON.stringify(shopCart));
  window.location.href = 'checkout.html';
}