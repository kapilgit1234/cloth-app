// Enhanced Product Data with descriptions
const products = [
    {
        id: 1,
        name: "Men's Casual Shirt",
        brand: "Urban Classics",
        price: 1299,
        category: "Shirts",
        image: "👕",
        discount: 20,
        description: "Comfortable casual shirt made from 100% cotton. Perfect for everyday wear.",
        features: ["100% Cotton", "Regular Fit", "Machine Wash", "Long Sleeves"]
    },
    {
        id: 2,
        name: "Women's Summer Dress",
        brand: "Fashionista",
        price: 2499,
        category: "Dresses",
        image: "👗",
        discount: 15,
        description: "Elegant summer dress with floral pattern. Lightweight and breathable fabric.",
        features: ["Polyester Blend", "Floral Print", "Knee Length", "Machine Wash"]
    },
    {
        id: 3,
        name: "Men's Slim Fit Jeans",
        brand: "Denim Co.",
        price: 1899,
        category: "Jeans",
        image: "👖",
        discount: 25,
        description: "Stylish slim fit jeans with premium denim fabric. Perfect for casual outings.",
        features: ["98% Cotton, 2% Elastane", "Slim Fit", "Stretchable", "5 Pockets"]
    },
    {
        id: 4,
        name: "Women's Floral Top",
        brand: "Style Queen",
        price: 899,
        category: "Tops",
        image: "🎽",
        discount: 10,
        description: "Beautiful floral top with comfortable fabric. Great for summer parties.",
        features: ["Rayon Fabric", "Floral Pattern", "Round Neck", "Hand Wash"]
    },
    {
        id: 5,
        name: "Men's Cotton T-Shirt",
        brand: "Basic Wear",
        price: 599,
        category: "T-Shirts",
        image: "👕",
        discount: 0,
        description: "Basic cotton t-shirt available in multiple colors. Essential wardrobe item.",
        features: ["100% Cotton", "Regular Fit", "Round Neck", "Machine Wash"]
    },
    {
        id: 6,
        name: "Women's Skinny Jeans",
        brand: "Denim Co.",
        price: 1999,
        category: "Jeans",
        image: "👖",
        discount: 20,
        description: "Comfortable skinny jeans with stretch fabric. Perfect for all-day wear.",
        features: ["Stretch Denim", "Skinny Fit", "High Waist", "5 Pockets"]
    },
    {
        id: 7,
        name: "Unisex Hoodie",
        brand: "Comfort Zone",
        price: 2299,
        category: "Sweaters",
        image: "🧥",
        discount: 30,
        description: "Warm and comfortable hoodie for chilly days. Available in multiple colors.",
        features: ["Fleece Lining", "Kangaroo Pocket", "Drawstring Hood", "Machine Wash"]
    },
    {
        id: 8,
        name: "Women's A-Line Skirt",
        brand: "Chic Style",
        price: 1499,
        category: "Skirts",
        image: "👗",
        discount: 0,
        description: "Elegant A-line skirt that flatters all body types. Perfect for office wear.",
        features: ["Polyester Blend", "A-Line Cut", "Mid Length", "Dry Clean"]
    },
    {
        id: 9,
        name: "Men's Formal Blazer",
        brand: "Executive Wear",
        price: 3499,
        category: "Blazers",
        image: "🧥",
        discount: 20,
        description: "Premium formal blazer for office meetings and special occasions.",
        features: ["Wool Blend", "Notch Lapel", "Two Button", "Dry Clean Only"]
    },
    {
        id: 10,
        name: "Women's Jumpsuit",
        brand: "Trendy Styles",
        price: 2799,
        category: "Jumpsuits",
        image: "👚",
        discount: 15,
        description: "Stylish jumpsuit with trendy pattern. Perfect for parties and dates.",
        features: ["Crepe Fabric", "Wide Leg", "V Neck", "Hand Wash"]
    },
    {
        id: 11,
        name: "Men's Shorts",
        brand: "Summer Vibes",
        price: 799,
        category: "Shorts",
        image: "🩳",
        discount: 10,
        description: "Comfortable cotton shorts perfect for summer outings and casual wear.",
        features: ["100% Cotton", "Regular Fit", "Drawstring Waist", "Machine Wash"]
    },
    {
        id: 12,
        name: "Women's Cardigan",
        brand: "Cozy Wear",
        price: 1699,
        category: "Sweaters",
        image: "🧶",
        discount: 25,
        description: "Soft and cozy cardigan for chilly evenings. Goes with everything.",
        features: ["Cashmere Blend", "Button Front", "Long Sleeves", "Hand Wash"]
    },
    {
        id: 13,
        name: "Men's Polo T-Shirt",
        brand: "Sporty Wear",
        price: 999,
        category: "T-Shirts",
        image: "👕",
        discount: 15,
        description: "Classic polo t-shirt for smart casual look. Made from breathable fabric.",
        features: ["Pique Cotton", "Polo Collar", "Short Sleeves", "Machine Wash"]
    },
    {
        id: 14,
        name: "Women's Winter Coat",
        brand: "Warmth Co.",
        price: 3999,
        category: "Coats",
        image: "🧥",
        discount: 30,
        description: "Warm winter coat with insulation. Perfect for cold weather conditions.",
        features: ["Thermal Lining", "Water Resistant", "Hooded", "Dry Clean"]
    },
    {
        id: 15,
        name: "Men's Track Pants",
        brand: "Active Wear",
        price: 1299,
        category: "Pants",
        image: "👖",
        discount: 20,
        description: "Comfortable track pants for workouts and casual wear.",
        features: ["Polyester Blend", "Elastic Waist", "Side Stripes", "Machine Wash"]
    },
    {
        id: 16,
        name: "Women's Blouse",
        brand: "Office Chic",
        price: 1199,
        category: "Tops",
        image: "👚",
        discount: 10,
        description: "Elegant blouse for office wear. Made from premium quality fabric.",
        features: ["Silk Blend", "Button Front", "Long Sleeves", "Dry Clean"]
    }
];

// Shopping Cart
let cart = [];
let totalPrice = 0;
let subtotal = 0;
let discountAmount = 0;

// Current filter and sort state
let currentCategory = 'all';
let currentSort = 'default';
let currentFilters = {
    maxPrice: 5000,
    brands: [],
    discounts: []
};
let currentPage = 1;
let productsPerPage = 8;
let wishlist = [];

// DOM Elements
const productsContainer = document.getElementById('products-container');
const cartCount = document.querySelector('.cart-count');
const cartSidebar = document.querySelector('.cart-sidebar');
const cartItemsContainer = document.querySelector('.cart-items');
const totalPriceElement = document.getElementById('total-price');
const subtotalPriceElement = document.getElementById('subtotal-price');
const discountAmountElement = document.getElementById('discount-amount');
const navCartLink = document.querySelector('.nav-cart');
const categoryButtons = document.querySelectorAll('.category-btn');
const sortSelect = document.getElementById('sort-by');
const filtersPanel = document.getElementById('filters-panel');
const filterBtn = document.getElementById('filter-btn');
const applyFiltersBtn = document.querySelector('.apply-filters');
const clearFiltersBtn = document.querySelector('.clear-filters');
const priceSlider = document.getElementById('price-slider');
const maxPriceElement = document.getElementById('max-price');
const productModal = document.getElementById('product-modal');
const pagination = document.getElementById('pagination');
const prevPageBtn = document.querySelector('.prev-page');
const nextPageBtn = document.querySelector('.next-page');
const currentPageElement = document.querySelector('.current-page');
const totalPagesElement = document.querySelector('.total-pages');

// Initialize the app
function init() {
    displayProducts();
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
    
    // Load wishlist from localStorage
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Show initial notification
    showNotification('Welcome to StyleHub! Discover the latest fashion trends. 👗', 'info');
}

// Display products with pagination
function displayProducts() {
    // Filter products
    let filteredProducts = filterProducts();
    
    // Sort products
    filteredProducts = sortProducts(filteredProducts);
    
    // Calculate pagination
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    // Clear container
    productsContainer.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try changing your filters or search term</p>
            </div>
        `;
        pagination.style.display = 'none';
        return;
    }
    
    // Display products
    productsToShow.forEach(product => {
        const isWishlisted = wishlist.includes(product.id);
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Calculate discounted price
        const discountedPrice = product.discount > 0 
            ? product.price * (1 - product.discount / 100)
            : product.price;
        
        productCard.innerHTML = `
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="product-img">${product.image}</div>
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-brand">${product.brand}</div>
                <div class="product-price">
                    ₹${Math.round(discountedPrice)}
                    ${product.discount > 0 ? 
                        `<span class="original-price">₹${product.price}</span>
                         <span class="discount">${product.discount}% OFF</span>` 
                        : ''
                    }
                </div>
                <div class="product-category">${product.category}</div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="view-details" onclick="showProductDetails(${product.id})">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </div>
            </div>
        `;
        productsContainer.appendChild(productCard);
    });
    
    // Update pagination
    updatePagination(filteredProducts.length);
}

// Filter products based on current filters
function filterProducts() {
    return products.filter(product => {
        // Category filter
        if (currentCategory !== 'all' && product.category !== currentCategory) {
            return false;
        }
        
        // Price filter
        const discountedPrice = product.discount > 0 
            ? product.price * (1 - product.discount / 100)
            : product.price;
        
        if (discountedPrice > currentFilters.maxPrice) {
            return false;
        }
        
        // Brand filter
        if (currentFilters.brands.length > 0 && !currentFilters.brands.includes(product.brand)) {
            return false;
        }
        
        // Discount filter
        if (currentFilters.discounts.length > 0) {
            const meetsDiscount = currentFilters.discounts.some(minDiscount => 
                product.discount >= parseInt(minDiscount)
            );
            if (!meetsDiscount) return false;
        }
        
        return true;
    });
}

// Sort products
function sortProducts(productsArray) {
    switch(currentSort) {
        case 'price-low':
            return [...productsArray].sort((a, b) => {
                const priceA = a.discount > 0 ? a.price * (1 - a.discount/100) : a.price;
                const priceB = b.discount > 0 ? b.price * (1 - b.discount/100) : b.price;
                return priceA - priceB;
            });
        case 'price-high':
            return [...productsArray].sort((a, b) => {
                const priceA = a.discount > 0 ? a.price * (1 - a.discount/100) : a.price;
                const priceB = b.discount > 0 ? b.price * (1 - b.discount/100) : b.price;
                return priceB - priceA;
            });
        case 'name':
            return [...productsArray].sort((a, b) => a.name.localeCompare(b.name));
        case 'discount':
            return [...productsArray].sort((a, b) => b.discount - a.discount);
        default:
            return productsArray;
    }
}

// Update pagination
function updatePagination(totalProducts) {
    const totalPages = Math.ceil(totalProducts / productsPerPage);
    
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    currentPageElement.textContent = currentPage;
    totalPagesElement.textContent = totalPages;
    
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
}

// Show product details modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const discountedPrice = product.discount > 0 
        ? product.price * (1 - product.discount / 100)
        : product.price;
    
    // Update modal content
    document.getElementById('modal-image').textContent = product.image;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-brand').textContent = product.brand;
    document.getElementById('modal-price').innerHTML = `
        ₹${Math.round(discountedPrice)}
        ${product.discount > 0 ? 
            `<span class="original-price">₹${product.price}</span>
             <span class="discount">${product.discount}% OFF</span>` 
            : ''
        }
    `;
    document.getElementById('modal-category').textContent = product.category;
    document.getElementById('modal-description-text').textContent = product.description;
    
    // Update features list
    const featuresList = document.getElementById('modal-features');
    featuresList.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    // Set modal actions
    const modalQtyInput = document.getElementById('modal-qty');
    modalQtyInput.value = 1;
    
    const addToCartBtn = document.querySelector('.add-to-cart-modal');
    addToCartBtn.onclick = () => {
        const quantity = parseInt(modalQtyInput.value);
        for (let i = 0; i < quantity; i++) {
            addToCart(product.id);
        }
        showNotification(`${quantity} × ${product.name} added to cart! 🎉`, 'success');
        productModal.classList.remove('active');
    };
    
    const buyNowBtn = document.querySelector('.buy-now');
    buyNowBtn.onclick = () => {
        const quantity = parseInt(modalQtyInput.value);
        for (let i = 0; i < quantity; i++) {
            addToCart(product.id);
        }
        productModal.classList.remove('active');
        cartSidebar.classList.add('active');
        showNotification('Proceed to checkout', 'info');
    };
    
    // Quantity controls
    document.querySelector('.qty-btn.minus').onclick = () => {
        if (modalQtyInput.value > 1) {
            modalQtyInput.value = parseInt(modalQtyInput.value) - 1;
        }
    };
    
    document.querySelector('.qty-btn.plus').onclick = () => {
        if (modalQtyInput.value < 10) {
            modalQtyInput.value = parseInt(modalQtyInput.value) + 1;
        }
    };
    
    // Show modal
    productModal.classList.add('active');
}

// Toggle wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index === -1) {
        wishlist.push(productId);
        showNotification('Added to wishlist ❤️', 'success');
    } else {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist', 'warning');
    }
    
    // Update localStorage
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // Update UI
    const wishlistBtn = document.querySelector(`.wishlist-btn[onclick="toggleWishlist(${productId})"]`);
    if (wishlistBtn) {
        wishlistBtn.classList.toggle('active');
    }
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex !== -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    saveCartToStorage();
}

// Remove from cart
function removeFromCart(productId) {
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex !== -1) {
        const itemName = cart[existingItemIndex].name;
        cart.splice(existingItemIndex, 1);
        updateCartDisplay();
        saveCartToStorage();
        showNotification(`${itemName} removed from cart`, 'warning');
        
        if (cart.length === 0) {
            setTimeout(() => {
                cartSidebar.classList.remove('active');
            }, 500);
        }
    }
}

// Update item quantity in cart
function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const newQuantity = cart[itemIndex].quantity + change;
        
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        
        cart[itemIndex].quantity = newQuantity;
        updateCartDisplay();
        saveCartToStorage();
    }
}

// Update cart display
function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    subtotal = 0;
    discountAmount = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <p>Add some items to get started!</p>
            </div>
        `;
        totalPriceElement.textContent = '0';
        subtotalPriceElement.textContent = '0';
        discountAmountElement.textContent = '0';
        cartCount.textContent = '0';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        const discountedPrice = item.discount > 0 
            ? item.price * (1 - item.discount / 100)
            : item.price;
        
        const itemSubtotal = item.price * item.quantity;
        const itemDiscounted = discountedPrice * item.quantity;
        
        subtotal += itemSubtotal;
        discountAmount += (itemSubtotal - itemDiscounted);
        
        cartItem.innerHTML = `
            <div class="cart-item-img">${item.image}</div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-brand">${item.brand}</div>
                <div class="cart-item-price">₹${Math.round(discountedPrice)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Update cart count and prices
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    totalPrice = subtotal - discountAmount;
    
    totalPriceElement.textContent = Math.round(totalPrice);
    subtotalPriceElement.textContent = Math.round(subtotal);
    discountAmountElement.textContent = Math.round(discountAmount);
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Show notification
function showNotification(message, type = 'success') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 
                          type === 'info' ? 'info-circle' : 
                          'exclamation-triangle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) notification.remove();
            }, 300);
        }
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Cart toggle
    navCartLink.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.add('active');
    });
    
    // Close cart
    document.querySelector('.close-cart').addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });
    
    // Close modal
    document.querySelector('.close-modal').addclick = () => {
        productModal.classList.remove('active');
    };
    
    // Close modal on outside click
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('active');
        }
    });
    
    // Category filter
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            currentPage = 1;
            displayProducts();
        });
    });
    
    // Sort filter
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        displayProducts();
    });
    
    // Filter panel toggle
    filterBtn.addEventListener('click', () => {
        filtersPanel.classList.toggle('active');
    });
    
    // Price slider
    priceSlider.addEventListener('input', (e) => {
        currentFilters.maxPrice = parseInt(e.target.value);
        maxPriceElement.textContent = `₹${e.target.value}`;
    });
    
    // Apply filters
    applyFiltersBtn.addEventListener('click', () => {
        // Get selected brands
        currentFilters.brands = Array.from(document.querySelectorAll('input[name="brand"]:checked'))
            .map(cb => cb.value);
        
        // Get selected discounts
        currentFilters.discounts = Array.from(document.querySelectorAll('input[name="discount"]:checked'))
            .map(cb => cb.value);
        
        currentPage = 1;
        displayProducts();
        filtersPanel.classList.remove('active');
        showNotification('Filters applied successfully!', 'success');
    });
    
    // Clear filters
    clearFiltersBtn.addEventListener('click', () => {
        currentFilters = {
            maxPrice: 5000,
            brands: [],
            discounts: []
        };
        
        // Reset UI
        priceSlider.value = 5000;
        maxPriceElement.textContent = '₹5000';
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        categoryButtons.forEach(b => b.classList.remove('active'));
        categoryButtons[0].classList.add('active');
        currentCategory = 'all';
        sortSelect.value = 'default';
        currentSort = 'default';
        currentPage = 1;
        
        displayProducts();
        filtersPanel.classList.remove('active');
        showNotification('All filters cleared!', 'info');
    });
    
    // Pagination
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    nextPageBtn.addEventListener('click', () => {
        const totalProducts = filterProducts().length;
        const totalPages = Math.ceil(totalProducts / productsPerPage);
        
        if (currentPage < totalPages) {
            currentPage++;
            displayProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // Checkout
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty! Add items first.', 'warning');
            return;
        }
        
        const confirmed = confirm(`Proceed to checkout with ₹${Math.round(totalPrice)}?`);
        if (confirmed) {
            showNotification('Order placed successfully! Thank you for shopping. 🎉', 'success');
            cart = [];
            updateCartDisplay();
            saveCartToStorage();
            setTimeout(() => {
                cartSidebar.classList.remove('active');
            }, 1000);
        }
    });
    
    // Search functionality
    const searchInput = document.querySelector('.nav-search input');
    const searchButton = document.querySelector('.nav-search button');
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            displayProducts();
            return;
        }
        
        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
        
        currentPage = 1;
        
        if (filteredProducts.length === 0) {
            productsContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No products found for "${query}"</h3>
                    <p>Try a different search term</p>
                </div>
            `;
            pagination.style.display = 'none';
        } else {
            displayProducts(filteredProducts);
        }
    }
}

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', init);

// Make functions available globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.showProductDetails = showProductDetails;
window.toggleWishlist = toggleWishlist;