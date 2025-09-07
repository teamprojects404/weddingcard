const weddingCards = [
    {
        id: 1,
        name: "Royal Golden Elegance",
        style: "luxury",
        price: 2500,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=600&fit=crop&crop=center",
        description: "A luxurious wedding card featuring golden accents and elegant typography, perfect for a grand celebration."
    },
    {
        id: 2,
        name: "Vintage Rose Garden",
        style: "vintage",
        price: 1800,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "A romantic vintage-inspired design with delicate rose patterns and soft pastel colors."
    },
    {
        id: 3,
        name: "Modern Minimalist Blush",
        style: "modern",
        price: 1200,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Clean and contemporary design with minimalist aesthetics and subtle blush tones."
    },
    {
        id: 4,
        name: "Traditional Paisley Heritage",
        style: "traditional",
        price: 2200,
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&h=600&fit=crop&crop=center",
        description: "Classic traditional design featuring intricate paisley patterns and rich cultural motifs."
    },
    {
        id: 5,
        name: "Ethereal Watercolor Dreams",
        style: "modern",
        price: 1500,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Dreamy watercolor design with flowing colors and artistic brushstrokes."
    },
    {
        id: 6,
        name: "Classic Ivory Sophistication",
        style: "luxury",
        price: 3000,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=600&fit=crop&crop=center",
        description: "Elegant ivory design with sophisticated details and premium finishing."
    },
    {
        id: 7,
        name: "Bohemian Wildflower",
        style: "vintage",
        price: 1600,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Free-spirited bohemian design with wildflower patterns and earthy tones."
    },
    {
        id: 8,
        name: "Crystal Palace Grandeur",
        style: "luxury",
        price: 3500,
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&h=600&fit=crop&crop=center",
        description: "Opulent design with crystal-inspired elements and grand architectural details."
    },
    {
        id: 9,
        name: "Garden Party Pastels",
        style: "modern",
        price: 1400,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Fresh and cheerful design with pastel colors and garden party aesthetics."
    },
    {
        id: 10,
        name: "Royal Heritage Scroll",
        style: "traditional",
        price: 2800,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=600&fit=crop&crop=center",
        description: "Regal traditional design with heritage scroll patterns and royal motifs."
    },
    {
        id: 11,
        name: "Sunset Romance",
        style: "vintage",
        price: 1700,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Romantic vintage design with warm sunset colors and nostalgic charm."
    },
    {
        id: 12,
        name: "Contemporary Geometric",
        style: "modern",
        price: 1300,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Modern geometric design with clean lines and contemporary patterns."
    },
    {
        id: 13,
        name: "Enchanted Forest",
        style: "vintage",
        price: 1900,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Mystical forest design with magical elements and enchanting details."
    },
    {
        id: 14,
        name: "Art Deco Glamour",
        style: "luxury",
        price: 2600,
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&h=600&fit=crop&crop=center",
        description: "Glamorous Art Deco design with geometric patterns and luxurious details."
    },
    {
        id: 15,
        name: "Celestial Stars",
        style: "modern",
        price: 1800,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Starry night design with celestial elements and cosmic inspiration."
    },
    {
        id: 16,
        name: "Heritage Mandala",
        style: "traditional",
        price: 2400,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=600&fit=crop&crop=center",
        description: "Sacred mandala design with traditional patterns and spiritual significance."
    }
];

let currentSection = 'home';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...weddingCards];
let currentProduct = null;

// DOM elements
const sections = {
    home: document.getElementById('home'),
    products: document.getElementById('products'),
    cart: document.getElementById('cart'),
    checkout: document.getElementById('checkout')
};

const elements = {
    cartCount: document.getElementById('cartCount'),
    cartIcon: document.getElementById('cartIcon'),
    productsGrid: document.getElementById('productsGrid'),
    searchInput: document.getElementById('searchInput'),
    styleFilter: document.getElementById('styleFilter'),
    sortSelect: document.getElementById('sortSelect'),
    shopNowBtn: document.getElementById('shopNowBtn'),
    noResults: document.getElementById('noResults'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartSummary: document.getElementById('cartSummary'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    orderItems: document.getElementById('orderItems'),
    orderTotal: document.getElementById('orderTotal'),
    productModal: document.getElementById('productModal'),
    modalClose: document.getElementById('modalClose'),
    modalImage: document.getElementById('modalImage'),
    modalTitle: document.getElementById('modalTitle'),
    modalPrice: document.getElementById('modalPrice'),
    modalStyle: document.getElementById('modalStyle'),
    modalDescription: document.getElementById('modalDescription'),
    modalAddToCart: document.getElementById('modalAddToCart'),
    toast: document.getElementById('toast'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateCartDisplay();
    renderProducts();
    showSection('home');
});

// Initialize application
function initializeApp() {
    // Set initial active navigation
    updateNavigation();
    
    // Load cart from localStorage
    updateCartCount();
    
    // Set up intersection observer for navigation
    setupScrollNavigation();
    
    // Set hero background image
    setupHeroBackground();
}

// Setup hero background image
function setupHeroBackground() {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        // Set background image with fallback
        heroSection.style.backgroundImage = `url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&h=1080&fit=crop&crop=center'), linear-gradient(135deg, #667eea 0%, #764ba2 100%)`;
        heroSection.style.backgroundSize = 'cover';
        heroSection.style.backgroundPosition = 'center';
        heroSection.style.backgroundRepeat = 'no-repeat';
        heroSection.style.minHeight = '100vh';
    }
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('href').substring(1);
            showSection(section);
        });
    });

    // Shop Now button
    elements.shopNowBtn?.addEventListener('click', () => {
        showSection('products');
    });

    // Cart icon
    elements.cartIcon?.addEventListener('click', () => {
        showSection('cart');
    });

    // Search functionality
    elements.searchInput?.addEventListener('input', debounce(handleSearch, 300));

    // Filter and sort
    elements.styleFilter?.addEventListener('change', handleFilters);
    elements.sortSelect?.addEventListener('change', handleFilters);

    // Checkout button
    elements.checkoutBtn?.addEventListener('click', () => {
        showSection('checkout');
        populateOrderSummary();
    });

    // Checkout form
    elements.checkoutForm?.addEventListener('submit', handleCheckoutSubmit);
    
    // Setup UPI payment functionality
    setupUPIPayment();

    // Modal functionality
    elements.modalClose?.addEventListener('click', closeModal);
    elements.modalAddToCart?.addEventListener('click', handleModalAddToCart);
    
    // Close modal when clicking outside
    elements.productModal?.addEventListener('click', (e) => {
        if (e.target === elements.productModal) {
            closeModal();
        }
    });

    // Mobile menu toggle
    elements.mobileMenuToggle?.addEventListener('click', toggleMobileMenu);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyNavigation);
}

// Setup UPI Payment functionality
function setupUPIPayment() {
    // Wait for DOM to be fully loaded
    setTimeout(() => {
        const paymentOptions = document.querySelectorAll('input[name="payment"]');
        const upiSection = document.getElementById("upiTransactionSection");
        const placeOrderBtn = document.getElementById("placeOrderBtn");
        const transactionInput = document.getElementById("transactionId");
        const upiPayBtn = document.getElementById("upiPayBtn");

        // Check if elements exist before adding event listeners
        if (!paymentOptions.length || !upiSection || !placeOrderBtn || !transactionInput || !upiPayBtn) {
            console.warn('UPI payment elements not found, retrying...');
            // Retry after a short delay
            setTimeout(setupUPIPayment, 500);
            return;
        }

        // Payment option change handlers
        paymentOptions.forEach(option => {
            option.addEventListener("change", () => {
                if (option.value === "upi" && option.checked) {
                    upiSection.style.display = "block";
                    placeOrderBtn.disabled = true;
                    placeOrderBtn.textContent = "Place Order";
                    transactionInput.disabled = false; // Enable input immediately
                    transactionInput.value = ""; // Clear any existing value
                    transactionInput.focus(); // Focus on input
                } else if (option.value === "cod" && option.checked) {
                    upiSection.style.display = "none";
                    placeOrderBtn.disabled = false;
                    placeOrderBtn.textContent = "Place Order";
                    transactionInput.disabled = true;
                    transactionInput.value = ""; // Clear any existing value
                }
            });
        });

        // UPI Pay button click handler
        upiPayBtn.addEventListener("click", (e) => {
            e.preventDefault();
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            if (total <= 0) {
                showToast('Cart is empty!', 'error');
                return;
            }

            const upiID = "ssrajput7474@okhdfcbank"; // your UPI ID
            const name = "Wedding Cards Shop";
            const note = "Wedding Card Order";

            const upiLink = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(name)}&am=${total}&cu=INR&tn=${encodeURIComponent(note)}`;

            // Show confirmation before opening UPI
            if (confirm(`Redirecting to UPI payment for ₹${total.toLocaleString()}. Continue?`)) {
                // Open UPI app
                window.location.href = upiLink;
                
                // Update button states after UPI click
                upiPayBtn.textContent = "Payment Initiated";
                upiPayBtn.disabled = true;
                
                // Enable Transaction ID input and Place Order button
                transactionInput.disabled = false;
                placeOrderBtn.disabled = false;
                placeOrderBtn.textContent = "Confirm Order";
                
                // Focus on transaction ID input
                setTimeout(() => {
                    transactionInput.focus();
                }, 100);
                
                showToast('Please complete payment and enter transaction ID', 'info');
            }
        });

        // Transaction ID input change handler
        transactionInput.addEventListener('input', () => {
            const hasTransactionId = transactionInput.value.trim().length > 0;
            placeOrderBtn.disabled = !hasTransactionId;
            
            if (hasTransactionId) {
                placeOrderBtn.textContent = "Confirm Order";
                placeOrderBtn.style.background = "var(--primary-color)";
            } else {
                placeOrderBtn.textContent = "Enter Transaction ID";
                placeOrderBtn.style.background = "#ccc";
            }
        });

        console.log('UPI payment functionality initialized successfully');
    }, 100);
}

// Reset UPI payment state
function resetUPIPaymentState() {
    const upiSection = document.getElementById("upiTransactionSection");
    const placeOrderBtn = document.getElementById("placeOrderBtn");
    const transactionInput = document.getElementById("transactionId");
    const upiPayBtn = document.getElementById("upiPayBtn");
    
    if (upiSection) upiSection.style.display = "none";
    if (placeOrderBtn) {
        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = "Place Order";
        placeOrderBtn.style.background = "";
    }
    if (transactionInput) {
        transactionInput.disabled = true;
        transactionInput.value = "";
    }
    if (upiPayBtn) {
        upiPayBtn.textContent = "Pay via UPI";
        upiPayBtn.disabled = false;
    }
}

// Section Navigation
function showSection(sectionName) {
    // Hide all sections
    Object.values(sections).forEach(section => {
        if (section) section.style.display = 'none';
    });

    // Show target section
    if (sections[sectionName]) {
        sections[sectionName].style.display = 'block';
        currentSection = sectionName;
        
        // Update navigation
        updateNavigation();
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Section-specific actions
        switch (sectionName) {
            case 'products':
                renderProducts();
                break;
            case 'cart':
                renderCart();
                break;
            case 'checkout':
                populateOrderSummary();
                // Re-setup UPI payment when checkout section is shown
                setTimeout(setupUPIPayment, 100);
                break;
            case 'home':
                // Reset UPI payment state when going back to home
                resetUPIPaymentState();
                break;
        }
    }
}

function updateNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Product Rendering
function renderProducts() {
    if (!elements.productsGrid) return;
    
    elements.productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        elements.noResults.style.display = 'block';
        return;
    }
    
    elements.noResults.style.display = 'none';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        elements.productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDQwMCA2MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0yMDAgMzAwTDE1MCAyNTBIMjUwTDIwMCAzMDBaIiBmaWxsPSIjREREREREIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5OTk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPldlZGRpbmcgQ2FyZDwvdGV4dD4KPC9zdmc+'">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-style">${product.style}</p>
            <p class="product-price">₹${product.price.toLocaleString()}</p>
            <button class="add-to-cart-button" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-bag"></i>
                Add to Cart
            </button>
        </div>
    `;
    
    // Add click event for modal (excluding the button)
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.add-to-cart-button')) {
            openProductModal(product);
        }
    });
    
    return card;
}

// Product Modal
function openProductModal(product) {
    currentProduct = product;
    
    elements.modalImage.src = product.image;
    elements.modalImage.alt = product.name;
    elements.modalTitle.textContent = product.name;
    elements.modalPrice.textContent = `₹${product.price.toLocaleString()}`;
    elements.modalStyle.textContent = product.style;
    elements.modalDescription.textContent = product.description;
    
    elements.productModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    elements.productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentProduct = null;
}

function handleModalAddToCart() {
    if (currentProduct) {
        addToCart(currentProduct.id);
        closeModal();
    }
}

// Search and Filter Functionality
function handleSearch() {
    const searchTerm = elements.searchInput.value.toLowerCase().trim();
    applyFilters(searchTerm);
}

function handleFilters() {
    const searchTerm = elements.searchInput.value.toLowerCase().trim();
    applyFilters(searchTerm);
}

function applyFilters(searchTerm = '') {
    let filtered = [...weddingCards];
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.style.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply style filter
    const styleFilter = elements.styleFilter.value;
    if (styleFilter) {
        filtered = filtered.filter(product => product.style === styleFilter);
    }
    
    // Apply sorting
    const sortBy = elements.sortSelect.value;
    switch (sortBy) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    filteredProducts = filtered;
    renderProducts();
}

// Cart Management
function addToCart(productId) {
    const product = weddingCards.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showToast('Item quantity updated!', 'success');
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast('Item added to cart!', 'success');
    }
    
    updateCartDisplay();
    saveCartToStorage();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    saveCartToStorage();
    renderCart();
    showToast('Item removed from cart', 'info');
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartDisplay();
        saveCartToStorage();
        renderCart();
    }
}

function updateCartDisplay() {
    updateCartCount();
    updateCartSummary();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (elements.cartCount) {
        elements.cartCount.textContent = totalItems;
        elements.cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (elements.cartSubtotal) {
        elements.cartSubtotal.textContent = `₹${subtotal.toLocaleString()}`;
    }
    if (elements.cartTotal) {
        elements.cartTotal.textContent = `₹${subtotal.toLocaleString()}`;
    }
    if (elements.orderTotal) {
        elements.orderTotal.textContent = `₹${subtotal.toLocaleString()}`;
    }
}

function renderCart() {
    if (!elements.cartItems) return;
    
    if (cart.length === 0) {
        elements.cartEmpty.style.display = 'block';
        elements.cartSummary.style.display = 'none';
        elements.cartItems.innerHTML = '';
        return;
    }
    
    elements.cartEmpty.style.display = 'none';
    elements.cartSummary.style.display = 'block';
    
    elements.cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = createCartItem(item);
        elements.cartItems.appendChild(cartItem);
    });
    
    updateCartSummary();
}

function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik00MCA0MEwyNSA1NUg1NUw0MCA0MFoiIGZpbGw9IiNEREVERUQiLz4KPC9zdmc+'">
        <div class="cart-item-details">
            <h4 class="cart-item-name">${item.name}</h4>
            <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
        </div>
        <div class="cart-item-controls">
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    return cartItem;
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Checkout Functionality
function populateOrderSummary() {
    if (!elements.orderItems) return;
    
    elements.orderItems.innerHTML = '';
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toLocaleString()}</span>
        `;
        elements.orderItems.appendChild(orderItem);
    });
    
    updateCartSummary();
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(elements.checkoutForm);
    const paymentMethod = formData.get('payment');
    const transactionId = formData.get('transactionId');
    
    // Validate UPI payment
    if (paymentMethod === 'upi' && (!transactionId || transactionId.trim() === '')) {
        showToast('Please enter UPI transaction ID', 'error');
        return;
    }
    
    // Validate form
    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            city: formData.get('city'),
            state: formData.get('state'),
            pincode: formData.get('pincode')
        },
        payment: {
            method: paymentMethod,
            transactionId: transactionId || null
        },
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        orderDate: new Date().toISOString()
    };
    
    // Simulate order processing
    processOrder(orderData);
}

function processOrder(orderData) {
    // Show loading state
    const submitButton = elements.checkoutForm.querySelector('.place-order-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Processing...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate order ID
        const orderId = 'EWC' + Date.now().toString().slice(-6);
        
        // Clear cart
        cart = [];
        saveCartToStorage();
        updateCartDisplay();
        
        // Show success message
        showOrderSuccess(orderId, orderData);
        
        // Reset form
        elements.checkoutForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Go to home
        setTimeout(() => {
            showSection('home');
        }, 3000);
        
    }, 2000);
}

function showOrderSuccess(orderId, orderData) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px; text-align: center; padding: 2rem;">
            <div style="color: #28a745; font-size: 3rem; margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2 style="color: var(--primary-color); margin-bottom: 1rem;">Order Confirmed!</h2>
            <p style="margin-bottom: 1rem;"><strong>Order ID:</strong> ${orderId}</p>
            ${orderData.payment.transactionId ? `<p style="margin-bottom: 1rem;"><strong>Transaction ID:</strong> ${orderData.payment.transactionId}</p>` : ''}
            <p style="margin-bottom: 2rem; color: var(--text-secondary);">
                 You will receive a confirmation email shortly. Your order will be processed within 1-2 business days.
            </p>

            <button class="cta-button" onclick="this.closest('.modal').remove(); document.body.style.overflow = 'auto';">
    Continue Shopping
</button>

        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Auto remove after 10 seconds
    setTimeout(() => {
        if (modal.parentNode) {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    }, 10000);
}

// Toast Notifications
function showToast(message, type = 'success') {
    const toast = elements.toast;
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon');
    
    // Set message and icon
    toastMessage.textContent = message;
    
    switch (type) {
        case 'success':
            toastIcon.className = 'toast-icon fas fa-check-circle';
            toast.style.background = 'var(--primary-color)';
            break;
        case 'error':
            toastIcon.className = 'toast-icon fas fa-exclamation-circle';
            toast.style.background = '#dc3545';
            break;
        case 'info':
            toastIcon.className = 'toast-icon fas fa-info-circle';
            toast.style.background = '#17a2b8';
            break;
    }
    
    // Show toast
    toast.classList.add('show');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

function handleKeyNavigation(e) {
    // Close modal with Escape key
    if (e.key === 'Escape' && elements.productModal.style.display === 'flex') {
        closeModal();
    }
    
    // Quick navigation with Alt + number
    if (e.altKey) {
        switch (e.key) {
            case '1':
                showSection('home');
                break;
            case '2':
                showSection('products');
                break;
            case '3':
                showSection('cart');
                break;
        }
    }
}

function setupScrollNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.6,
        rootMargin: '-80px 0px -80px 0px'
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Performance optimization: Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml;base64,...';
        e.target.alt = 'Image not available';
    }
}, true);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupLazyLoading);
} else {
    setupLazyLoading();
}

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be implemented here for offline functionality
        console.log('Service Worker support detected');
    });
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.showSection = showSection;
window.openProductModal = openProductModal;
window.closeModal = closeModal;