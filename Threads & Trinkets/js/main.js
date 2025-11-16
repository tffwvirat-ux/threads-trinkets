// Home page functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    displayFeaturedProducts();
    checkUserStatus();
});

function displayFeaturedProducts() {
    const featuredProducts = products.slice(0, 4);
    const container = document.getElementById('featuredProducts');
    
    container.innerHTML = featuredProducts.map(product => `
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
