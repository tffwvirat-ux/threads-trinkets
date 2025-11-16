// Checkout page functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    checkUserStatus();
    loadOrderSummary();
    setupPaymentMethods();
    setupPlaceOrder();
});

function loadOrderSummary() {
    const cart = new ShoppingCart();
    const orderItemsContainer = document.getElementById('orderItems');
    
    if (cart.items.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    // Display order items
    orderItemsContainer.innerHTML = cart.items.map(item => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="order-item-details">
                <h4>${item.name}</h4>
                <p>Size: ${item.size} | Qty: ${item.quantity}</p>
                <span class="order-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = cart.getTotal();
    const shipping = subtotal > 0 ? 100 : 0;
    const total = subtotal + shipping;
    
    document.getElementById('checkoutSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('checkoutShipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('checkoutTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function setupPaymentMethods() {
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    const cardPayment = document.getElementById('cardPayment');
    const upiPayment = document.getElementById('upiPayment');
    
    paymentOptions.forEach(option => {
        option.addEventListener('change', (e) => {
            cardPayment.style.display = 'none';
            upiPayment.style.display = 'none';
            
            if (e.target.value === 'card') {
                cardPayment.style.display = 'block';
            } else if (e.target.value === 'upi') {
                upiPayment.style.display = 'block';
            }
        });
    });
}

function setupPlaceOrder() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    
    placeOrderBtn.addEventListener('click', () => {
        // Validate form
        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }
        
        // Get form data
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const city = document.getElementById('city').value;
        const pincode = document.getElementById('pincode').value;
        
        // Generate order number
        const orderNumber = 'TT' + Date.now().toString().slice(-8);
        
        // Show success modal
        showSuccessModal(orderNumber);
        
        // Clear cart
        const cart = new ShoppingCart();
        cart.clearCart();
    });
}

function showSuccessModal(orderNumber) {
    const modal = document.getElementById('successModal');
    document.getElementById('orderNumber').textContent = orderNumber;
    modal.style.display = 'flex';
    
    // Add confetti effect
    createConfetti();
}

function createConfetti() {
    const colors = ['#c9a961', '#e74c3c', '#3498db', '#27ae60', '#9b59b6'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

function goToHome() {
    window.location.href = 'index.html';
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
