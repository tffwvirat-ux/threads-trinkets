// Products page functionality
let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    
    // Check URL for category parameter
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentCategory = categoryParam;
        document.querySelector(`[data-category="${categoryParam}"]`)?.classList.add('active');
        document.querySelector('[data-category="all"]')?.classList.remove('active');
    }
    
    displayProducts(currentCategory);
    setupFilters();
    checkUserStatus();
});

function displayProducts(category = 'all') {
    const container = document.getElementById('productsGrid');
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-card-content">
                <h3>${product.name}</h3>
                <div class="price">₹${product.price.toLocaleString('en-IN')}</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            currentCategory = category;
            displayProducts(category);
        });
    });
}

function viewProduct(id) {
    window.location.href = `product-detail.html?id=${id}`;
}

function quickAddToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        const cart = new ShoppingCart();
        cart.addItem(product);
    }
}

function checkUserStatus() {
    const user = localStorage.getItem('currentUser');
    const userIcon = document.getElementById('userIcon');
    
    if (user && userIcon) {
        const userData = JSON.parse(user);
        userIcon.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
        `;
        userIcon.title = userData.name;
    }
}
