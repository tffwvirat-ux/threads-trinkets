// Cart page functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    displayCartItems();
    setupCheckout();
    checkUserStatus();
});

function displayCartItems() {
    const cart = new ShoppingCart();
    const container = document.getElementById('cartItems');
    
    if (cart.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some items to get started!</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        updateCartSummary(0);
        return;
    }
    
    container.innerHTML = cart.items.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>Size: ${item.size}</p>
                <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button class="qty-btn" onclick="updateItemQuantity(${item.id}, '${item.size}', ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" min="1" max="10" readonly>
                        <button class="qty-btn" onclick="updateItemQuantity(${item.id}, '${item.size}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeItem(${item.id}, '${item.size}')">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary(cart.getTotal());
}

function updateItemQuantity(id, size, quantity) {
    if (quantity < 1 || quantity > 10) return;
    
    const cart = new ShoppingCart();
    cart.updateQuantity(id, size, quantity);
    displayCartItems();
}

function removeItem(id, size) {
    const cart = new ShoppingCart();
    cart.removeItem(id, size);
    displayCartItems();
}

function updateCartSummary(subtotal) {
    const shipping = subtotal > 0 ? 100 : 0;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    checkoutBtn.addEventListener('click', () => {
        const cart = new ShoppingCart();
        
        if (cart.items.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        const user = localStorage.getItem('currentUser');
        
        if (!user) {
            localStorage.setItem('redirectAfterLogin', 'cart.html');
            window.location.href = 'login.html';
            return;
        }
        
        // Redirect to checkout page
        window.location.href = 'checkout.html';
    });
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
