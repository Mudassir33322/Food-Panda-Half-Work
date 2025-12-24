// Foodpanda Clone - JavaScript

// Mock Data - Populated with names from your request
const restaurants = [
    {
        id: 1,
        name: "Broadway Pizza - Centaurus",
        rating: 4.6,
        ratingCount: "3000+",
        time: "15-40 min",
        deliveryFee: "Free delivery",
        tags: "$$ • Pizza",
        discount: "Rs. 50 off",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/v2ng-listing.jpg",
        priceVal: 1200
    },
    {
        id: 2,
        name: "Savour Foods - Blue Area",
        rating: 4.9,
        ratingCount: "50000+",
        time: "25-50 min",
        deliveryFee: "Rs. 124",
        tags: "$$ • Pakistani",
        discount: "",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/k0mp-listing.jpg",
        priceVal: 550
    },
    {
        id: 3,
        name: "Burger Lab - Islamabad",
        rating: 4.7,
        ratingCount: "100+",
        time: "20-45 min",
        deliveryFee: "Rs. 114",
        tags: "$$ • Burgers",
        discount: "Rs. 530 off",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/n0ip-listing.jpg",
        priceVal: 850
    },
    {
        id: 4,
        name: "Domino's Pizza - F-7",
        rating: 4.8,
        ratingCount: "10000+",
        time: "40-70 min",
        deliveryFee: "Rs. 129",
        tags: "$$$ • Pizza",
        discount: "2 small pizzas - 850",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/w4mc-listing.jpg",
        priceVal: 900
    },
    {
        id: 5,
        name: "Chaaye Khana",
        rating: 4.8,
        ratingCount: "5000+",
        time: "20-35 min",
        deliveryFee: "Rs. 99",
        tags: "$$ • Cafe",
        discount: "15% off",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/t6cx-listing.jpg",
        priceVal: 600
    },
    {
        id: 6,
        name: "KFC - F6",
        rating: 4.5,
        ratingCount: "1000+",
        time: "30-45 min",
        deliveryFee: "Rs. 50",
        tags: "$$ • Fast Food",
        discount: "",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/k2ne-listing.jpg",
        priceVal: 750
    },
    {
        id: 7,
        name: "Tehzeeb Bakers",
        rating: 4.9,
        ratingCount: "2000+",
        time: "15-30 min",
        deliveryFee: "Rs. 100",
        tags: "$$ • Bakery",
        discount: "10% off",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/b7mx-listing.jpg",
        priceVal: 400
    },
    {
        id: 8,
        name: "Ranchers - F 11",
        rating: 4.8,
        ratingCount: "5000+",
        time: "30-55 min",
        deliveryFee: "Rs. 174",
        tags: "$$ • Fast Food",
        discount: "Flat 20% off",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/w9nj-listing.jpg",
        priceVal: 700
    },
    {
        id: 9,
        name: "Cheezious",
        rating: 4.7,
        ratingCount: "15000+",
        time: "45-60 min",
        deliveryFee: "Rs. 150",
        tags: "$$ • Pizza • Fast Food",
        discount: "",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/u9ke-listing.jpg",
        priceVal: 1100
    },
    {
        id: 10,
        name: "Layer's Bakeshop",
        rating: 5.0,
        ratingCount: "5000+",
        time: "10-25 min",
        deliveryFee: "Rs. 114",
        tags: "$$$ • Cakes",
        discount: "",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/v6le-listing.jpg",
        priceVal: 950
    },
    {
        id: 11,
        name: "Cheese Stick",
        rating: 4.9,
        ratingCount: "500+",
        time: "15-40 min",
        deliveryFee: "Rs. 114",
        tags: "$$ • Fast Food",
        discount: "",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/s9tf-listing.jpg",
        priceVal: 350
    },
    {
        id: 12,
        name: "Howdy - Centaurus Mall",
        rating: 4.9,
        ratingCount: "100+",
        time: "15-40 min",
        deliveryFee: "Rs. 104",
        tags: "$$$ • Fast Food",
        discount: "Up to 20% off",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/v2fq-listing.jpg",
        priceVal: 1300
    }
];

const brands = [
    { name: "KFC", img: "https://images.deliveryhero.io/image/fd-pk/LH/k2ne-listing.jpg" },
    { name: "McDonald's", img: "https://images.deliveryhero.io/image/fd-pk/LH/v4rh-listing.jpg" },
    { name: "Broadway", img: "https://images.deliveryhero.io/image/fd-pk/LH/v2ng-listing.jpg" },
    { name: "Dominos", img: "https://images.deliveryhero.io/image/fd-pk/LH/w4mc-listing.jpg" },
    { name: "Subway", img: "https://images.deliveryhero.io/image/fd-pk/LH/u7yd-listing.jpg" },
    { name: "Burger Lab", img: "https://images.deliveryhero.io/image/fd-pk/LH/n0ip-listing.jpg" },
    { name: "OPTP", img: "https://images.deliveryhero.io/image/fd-pk/LH/w7ax-listing.jpg" },
    { name: "Cheezious", img: "https://images.deliveryhero.io/image/fd-pk/LH/u9ke-listing.jpg" },
];

const cart = [];

// DOM Elements
const restaurantGrid = document.getElementById('restaurant-grid');
const brandsCarousel = document.getElementById('brands-carousel');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartBody = document.getElementById('cart-body');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

// --- Render Functions ---

function renderBrands() {
    brandsCarousel.innerHTML = brands.map(brand => `
        <div class="brand-item">
            <img src="${brand.img}" alt="${brand.name}" class="brand-img">
            <span class="brand-name">${brand.name}</span>
        </div>
    `).join('');
}

function renderRestaurants() {
    restaurantGrid.innerHTML = restaurants.map(rest => `
        <div class="vendor-card" onclick="openRestaurant(${rest.id})">
            <div class="card-image-container">
                ${rest.discount ? `<span class="badge-discount">${rest.discount}</span>` : ''}
                <img src="${rest.image}" alt="${rest.name}">
                <div class="delivery-time-pill">${rest.time}</div>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h4 class="vendor-name">${rest.name}</h4>
                    <div class="rating-box">
                        <i class="fas fa-star"></i> ${rest.rating} (${rest.ratingCount})
                    </div>
                </div>
                <div class="vendor-meta">${rest.tags}</div>
                <div class="vendor-meta">
                    <strong>${rest.deliveryFee}</strong>
                </div>
                <!-- Interactive Button -->
                <button class="add-to-cart-btn" onclick="addToCart(event, ${rest.id})">
                    Add to Cart (Rs. ${rest.priceVal})
                </button>
            </div>
        </div>
    `).join('');
}

// --- Cart Logic ---

window.addToCart = function (e, id) {
    e.stopPropagation(); // Prevent card click

    const rest = restaurants.find(r => r.id === id);
    if (!rest) return;

    cart.push(rest);
    updateCartIcon();

    // Custom Toast instead of Alert
    showToast(`${rest.name} added to cart!`);

    // Optional: Open cart immediately
    // openCart();
};

function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;

    container.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function updateCartIcon() {
    const count = cart.length;
    cartCount.innerText = count;

    // Enable/Disable icon
    if (count > 0) {
        cartBtn.classList.add('active');
        checkoutBtn.classList.add('active');
        checkoutBtn.disabled = false;
    } else {
        cartBtn.classList.remove('active');
        checkoutBtn.classList.remove('active');
        checkoutBtn.disabled = true;
    }
}

function renderCartItems() {
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart-msg">
                <img src="https://images.deliveryhero.io/image/foodpanda/home-vendor-placeholder.png" alt="" style="width: 100px; opacity: 0.5;">
                <p>Hungry? Add items to your cart!</p>
            </div>
        `;
        cartTotal.innerText = 'Rs. 0';
        return;
    }

    let total = 0;
    cartBody.innerHTML = cart.map((item, index) => {
        total += item.priceVal;
        return `
        <div class="cart-item">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <small>Rs. ${item.priceVal}</small>
            </div>
            <div class="cart-action">
                <i class="fas fa-trash" style="cursor:pointer; color:red;" onclick="removeFromCart(${index})"></i>
            </div>
        </div>
    `;
    }).join('');

    cartTotal.innerText = `Rs. ${total}`;
}

window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCartIcon();
    renderCartItems();
}

function openCart() {
    // Strict check: Only open if active class is present
    if (!cartBtn.classList.contains('active')) return;

    renderCartItems();
    cartSidebar.classList.add('open');
    cartOverlay.style.display = 'block';
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.style.display = 'none';
}

// Event Listeners
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderBrands();
    renderRestaurants();
    setupLanguageSelector();
    setupSearchModal();
});

function setupLanguageSelector() {
    const langItems = document.querySelectorAll('.lang-item');
    const langDisplay = document.querySelector('.lang-selector span'); // The "EN" span

    langItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling issues

            // 1. Remove active from all
            langItems.forEach(i => i.classList.remove('active'));

            // 2. Add active to clicked
            item.classList.add('active');

            // 3. Update Head Text (UR/EN)
            const text = item.innerText.trim(); // "Urdu" or "English"
            if (text === "Urdu") {
                langDisplay.innerText = "UR";
            } else {
                langDisplay.innerText = "EN";
            }
        });
    });
}

// --- Search Modal Logic ---
function setupSearchModal() {
    const searchTrigger = document.getElementById('search-trigger');
    const searchModal = document.getElementById('search-modal');
    const closeSearchBtn = document.getElementById('close-search-btn');
    const mainSearchInput = document.getElementById('main-search-input');
    const searchResultsList = document.getElementById('search-results-list');

    // Open Modal
    searchTrigger.addEventListener('click', () => {
        searchModal.style.display = 'flex'; // Flex to center if needed, or block
        mainSearchInput.value = ''; // Reset
        mainSearchInput.focus();
        renderSearchResults([]); // Clear previous results or show empty state
    });

    // Close Modal
    closeSearchBtn.addEventListener('click', () => {
        searchModal.style.display = 'none';
    });

    // Close on overlay click
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.style.display = 'none';
        }
    });

    // Search Input Listener
    mainSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length === 0) {
            renderSearchResults([]); // Show empty state
            return;
        }

        // Filter Logic
        const filtered = restaurants.filter(rest => {
            return rest.name.toLowerCase().includes(query) ||
                rest.tags.toLowerCase().includes(query);
        });

        renderSearchResults(filtered);
    });

    function renderSearchResults(results) {
        if (results.length === 0 && mainSearchInput.value.length === 0) {
            searchResultsList.innerHTML = `
                <div class="empty-search-state">
                    <i class="fa-solid fa-utensils"></i>
                    <p>Start typing to find food...</p>
                </div>
            `;
            return;
        }

        if (results.length === 0) {
            searchResultsList.innerHTML = `
                <div class="empty-search-state">
                    <p>No restaurants found for "${mainSearchInput.value}"</p>
                </div>
            `;
            return;
        }

        searchResultsList.innerHTML = results.map(rest => `
            <div class="search-result-item" onclick="openRestaurant(${rest.id})">
                <img src="${rest.image}" alt="${rest.name}" class="s-res-img">
                <div class="s-res-info">
                    <h5>${rest.name}</h5>
                    <span>${rest.tags} • ${rest.time}</span>
                </div>
            </div>
        `).join('');
    }
}
// === ENHANCEMENTS START ===

// Enhanced initialization with loading states
document.addEventListener('DOMContentLoaded', () => {
    showLoadingState();

    // Simulate data loading
    setTimeout(() => {
        renderBrands();
        renderRestaurants();
        setupLanguageSelector();
        setupSearchModal();
        setupEventListeners();
        hideLoadingState();
        initializeCartFromStorage(); // Load cart from localStorage
    }, 500);

    // Add scroll effect to header
    window.addEventListener('scroll', handleHeaderScroll);
});

function showLoadingState() {
    const grid = document.getElementById('restaurant-grid');
    const carousel = document.getElementById('brands-carousel');

    // Show shimmer loading for grid
    grid.innerHTML = Array(8).fill().map(() => `
        <div class="vendor-card loading-shimmer">
            <div class="card-image-container" style="background: #f0f0f0;"></div>
            <div class="card-content">
                <div class="loading-shimmer" style="height: 20px; width: 80%; margin-bottom: 10px;"></div>
                <div class="loading-shimmer" style="height: 15px; width: 60%;"></div>
            </div>
        </div>
    `).join('');

    // Show shimmer for carousel
    carousel.innerHTML = Array(6).fill().map(() => `
        <div class="brand-item">
            <div class="brand-img loading-shimmer"></div>
            <div class="brand-name loading-shimmer" style="height: 12px; width: 60px; margin: 8px auto 0;"></div>
        </div>
    `).join('');
}

function hideLoadingState() {
    // Remove shimmer classes
    document.querySelectorAll('.loading-shimmer').forEach(el => {
        el.style.animation = 'none';
    });
}

// LocalStorage for cart persistence
function initializeCartFromStorage() {
    const savedCart = localStorage.getItem('foodpanda_cart');
    if (savedCart) {
        try {
            const parsed = JSON.parse(savedCart);
            cart.length = 0; // Clear current cart
            parsed.forEach(item => cart.push(item));
            updateCartIcon();
        } catch (e) {
            console.error('Error loading cart:', e);
        }
    }
}

function saveCartToStorage() {
    localStorage.setItem('foodpanda_cart', JSON.stringify(cart));
}

// Enhanced add to cart with quantity tracking
window.addToCart = function (e, id) {
    e.stopPropagation();

    const rest = restaurants.find(r => r.id === id);
    if (!rest) return;

    // Check if item already in cart
    const existingItemIndex = cart.findIndex(item => item.id === id);

    if (existingItemIndex > -1) {
        // If item exists, increase quantity
        if (!cart[existingItemIndex].quantity) {
            cart[existingItemIndex].quantity = 1;
        }
        cart[existingItemIndex].quantity++;
        showToast(`${rest.name} quantity increased!`);
    } else {
        // Add new item with quantity
        rest.quantity = 1;
        cart.push(rest);
        showToast(`${rest.name} added to cart!`);
    }

    updateCartIcon();
    saveCartToStorage();
    renderCartItems();

    // Animate cart icon
    animateCartIcon();
};

function animateCartIcon() {
    const icon = document.getElementById('cart-btn');
    icon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        icon.style.transform = 'scale(1)';
    }, 300);
}

// Enhanced remove from cart
window.removeFromCart = function (index, e) {
    if (e) e.stopPropagation();

    const itemName = cart[index].name;
    cart.splice(index, 1);
    updateCartIcon();
    renderCartItems();
    saveCartToStorage();

    // Show removal toast
    showToast(`${itemName} removed from cart`, 'error');
};

// Enhanced cart rendering with quantities
function renderCartItems() {
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fas fa-shopping-bag" style="font-size: 48px; margin-bottom: 20px; opacity: 0.3;"></i>
                <h4>Your cart is empty</h4>
                <p>Add delicious items to get started!</p>
            </div>
        `;
        cartTotal.innerText = 'Rs. 0';
        return;
    }

    let total = 0;
    cartBody.innerHTML = cart.map((item, index) => {
        const itemTotal = item.priceVal * (item.quantity || 1);
        total += itemTotal;

        return `
        <div class="cart-item">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <div style="display: flex; align-items: center; gap: 15px; margin-top: 8px;">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity || 1}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <span style="color: var(--primary-pink); font-weight: 700; font-size: 16px;">
                        Rs. ${itemTotal}
                    </span>
                </div>
            </div>
            <div class="cart-action">
                <i class="fas fa-trash" style="cursor:pointer; color:#ff6b6b;" 
                   onclick="removeFromCart(${index}, event)"></i>
            </div>
        </div>
        `;
    }).join('');

    cartTotal.innerText = `Rs. ${total}`;
}

// Quantity update function
window.updateQuantity = function (index, change) {
    const item = cart[index];
    const newQuantity = (item.quantity || 1) + change;

    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }

    item.quantity = newQuantity;
    updateCartIcon();
    renderCartItems();
    saveCartToStorage();
};

// Enhanced toast with different types
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'error' ? 'fa-times-circle' : 'fa-check-circle';
    const iconColor = type === 'error' ? '#ff6b6b' : '#4cd964';

    toast.innerHTML = `
        <i class="fas ${icon}" style="color: ${iconColor};"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Header scroll effect
function handleHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        // Simulate checkout
        showToast('Order placed successfully!', 'success');

        // Clear cart after checkout
        cart.length = 0;
        updateCartIcon();
        renderCartItems();
        saveCartToStorage();

        // Close cart
        closeCart();
    });

    // Filter radio buttons
    document.querySelectorAll('input[name="sort"]').forEach(radio => {
        radio.addEventListener('change', function () {
            sortRestaurants(this.value);
        });
    });

    // Price range buttons
    document.querySelectorAll('.price-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.price-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterByPrice(this.textContent);
        });
    });
}

// Sort restaurants
function sortRestaurants(criteria) {
    let sorted = [...restaurants];

    switch (criteria) {
        case 'fastest':
            sorted.sort((a, b) => {
                const aTime = parseInt(a.time.split('-')[0]);
                const bTime = parseInt(b.time.split('-')[0]);
                return aTime - bTime;
            });
            break;
        case 'distance':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Default relevance sort
            break;
    }

    // Re-render with sorted restaurants
    restaurantGrid.innerHTML = sorted.map(rest => createRestaurantCard(rest)).join('');
}

// Filter by price
function filterByPrice(priceRange) {
    const priceLevel = priceRange.length; // $ = 1, $$ = 2, $$$ = 3
    const filtered = restaurants.filter(rest => {
        const restPriceLevel = rest.tags.includes('$$$') ? 3 :
            rest.tags.includes('$$') ? 2 : 1;
        return restPriceLevel <= priceLevel;
    });

    restaurantGrid.innerHTML = filtered.map(rest => createRestaurantCard(rest)).join('');
}

// Helper function to create restaurant card
function createRestaurantCard(rest) {
    return `
        <div class="vendor-card" onclick="openRestaurant(${rest.id})">
            <div class="card-image-container">
                ${rest.discount ? `<span class="badge-discount">${rest.discount}</span>` : ''}
                <img src="${rest.image}" alt="${rest.name}" loading="lazy">
                <div class="delivery-time-pill">${rest.time}</div>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h4 class="vendor-name">${rest.name}</h4>
                    <div class="rating-box">
                        <i class="fas fa-star"></i> ${rest.rating} (${rest.ratingCount})
                    </div>
                </div>
                <div class="vendor-meta">${rest.tags}</div>
                <div class="vendor-meta">
                    <strong>${rest.deliveryFee}</strong>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(event, ${rest.id})">
                    Add to Cart • Rs. ${rest.priceVal}
                </button>
            </div>
        </div>
    `;
}

// Open restaurant page (simulated)
window.openRestaurant = function (id) {
    const rest = restaurants.find(r => r.id === id);
    if (!rest) return;

    // Create modal for restaurant details
    const modal = document.createElement('div');
    modal.className = 'restaurant-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            <div class="modal-header" style="background-image: url('${rest.image}')">
                <div class="header-overlay">
                    <h2>${rest.name}</h2>
                    <div class="modal-rating">
                        <i class="fas fa-star"></i> ${rest.rating} (${rest.ratingCount}) • ${rest.time}
                    </div>
                </div>
            </div>
            <div class="modal-body">
                <p>${rest.tags} • ${rest.deliveryFee}</p>
                ${rest.discount ? `<p class="modal-discount">🎁 ${rest.discount}</p>` : ''}
                <button class="modal-order-btn" onclick="addToCartModal(${id})">
                    Order Now • Rs. ${rest.priceVal}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .restaurant-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 2000;
        }
        .modal-overlay {
            position: absolute;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            backdrop-filter: blur(5px);
        }
        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            width: 90%;
            max-width: 500px;
            border-radius: 20px;
            overflow: hidden;
            animation: modalSlide 0.3s ease-out;
        }
        .modal-header {
            height: 200px;
            background-size: cover;
            background-position: center;
            position: relative;
        }
        .header-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(transparent, rgba(0,0,0,0.8));
            color: white;
            padding: 20px;
        }
        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            z-index: 2;
        }
        .modal-body {
            padding: 20px;
        }
        .modal-order-btn {
            width: 100%;
            background: var(--primary-pink);
            color: white;
            border: none;
            padding: 15px;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 700;
            margin-top: 20px;
            cursor: pointer;
        }
        @keyframes modalSlide {
            from {
                opacity: 0;
                transform: translate(-50%, -40%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
    `;
    document.head.appendChild(style);
};

// Add to cart from modal
window.addToCartModal = function (id) {
    const rest = restaurants.find(r => r.id === id);
    if (rest) {
        addToCart({ stopPropagation: () => { } }, id);

        // Close modal
        document.querySelector('.restaurant-modal')?.remove();

        // Open cart
        openCart();
    }
};

// Enhanced search with debouncing
function setupSearchModal() {
    const searchTrigger = document.getElementById('search-trigger');
    const searchModal = document.getElementById('search-modal');
    const closeSearchBtn = document.getElementById('close-search-btn');
    const mainSearchInput = document.getElementById('main-search-input');
    const searchResultsList = document.getElementById('search-results-list');

    let searchTimeout;

    // Open Modal
    searchTrigger.addEventListener('click', () => {
        searchModal.style.display = 'flex';
        mainSearchInput.focus();
        document.body.style.overflow = 'hidden';
    });

    // Close Modal
    closeSearchBtn.addEventListener('click', () => {
        searchModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close on overlay click
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Debounced search input
    mainSearchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(e.target.value);
        }, 300);
    });

    function performSearch(query) {
        const searchTerm = query.toLowerCase().trim();

        if (searchTerm.length === 0) {
            renderSearchResults([]);
            return;
        }

        const filtered = restaurants.filter(rest => {
            return rest.name.toLowerCase().includes(searchTerm) ||
                rest.tags.toLowerCase().includes(searchTerm);
        });

        renderSearchResults(filtered, searchTerm);
    }

    function renderSearchResults(results, query = '') {
        if (results.length === 0 && query.length === 0) {
            searchResultsList.innerHTML = `
                <div class="empty-search-state">
                    <i class="fa-solid fa-utensils"></i>
                    <p>Start typing to find food...</p>
                </div>
            `;
            return;
        }

        if (results.length === 0) {
            searchResultsList.innerHTML = `
                <div class="empty-search-state">
                    <i class="fa-solid fa-search" style="font-size: 40px; margin-bottom: 15px; opacity: 0.5;"></i>
                    <h4>No results for "${query}"</h4>
                    <p style="color: #999; margin-top: 8px;">Try different keywords</p>
                </div>
            `;
            return;
        }

        searchResultsList.innerHTML = results.map(rest => `
            <div class="search-result-item" onclick="openRestaurant(${rest.id})">
                <img src="${rest.image}" alt="${rest.name}" class="s-res-img" loading="lazy">
                <div class="s-res-info">
                    <h5>${rest.name}</h5>
                    <span>${rest.tags}</span>
                    <div style="display: flex; justify-content: space-between; margin-top: 4px;">
                        <small><i class="far fa-clock"></i> ${rest.time}</small>
                        <small style="color: var(--primary-pink); font-weight: 700;">Rs. ${rest.priceVal}</small>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Add quantity controls styling
const quantityStyles = document.createElement('style');
quantityStyles.textContent = `
    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        background: #f7f7f7;
        padding: 5px;
        border-radius: 20px;
    }
    .quantity-btn {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: none;
        background: white;
        color: var(--primary-pink);
        font-weight: bold;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        transition: all 0.2s;
    }
    .quantity-btn:hover {
        background: var(--primary-pink);
        color: white;
    }
    .quantity-display {
        min-width: 24px;
        text-align: center;
        font-weight: 700;
    }
`;
document.head.appendChild(quantityStyles);

// === ENHANCEMENTS END ===