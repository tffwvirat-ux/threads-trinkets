// Product detail page functionality
let currentProduct = null;
let selectedSize = 'M';

document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProduct(productId);
    } else {
        window.location.href = 'products.html';
    }
    
    setupQuantityControls();
    setupSizeSelection();
    setupAddToCart();
    setupBuyNow();
    checkUserStatus();
});

function loadProduct(id) {
    currentProduct = products.find(p => p.id === id);
    
    if (!currentProduct) {
        window.location.href = 'products.html';
        return;
    }
    
    document.getElementById('productName').textContent = currentProduct.name;
    document.getElementById('productPrice').textContent = `₹${currentProduct.price.toLocaleString('en-IN')}`;
    document.getElementById('productDescription').textContent = currentProduct.description;
    
    // Load main image
    const mainImage = document.getElementById('mainImage');
    mainImage.src = currentProduct.images[0];
    mainImage.alt = currentProduct.name;
    
    // Load thumbnails
    const thumbnailsContainer = document.getElementById('thumbnails');
    thumbnailsContainer.innerHTML = currentProduct.images.map((img, index) => `
        <img src="${img}" alt="${currentProduct.name}" 
             class="${index === 0 ? 'active' : ''}"
             onclick="changeMainImage('${img}', this)">
    `).join('');
    
    // Load features
    const featuresContainer = document.getElementById('productFeatures');
    featuresContainer.innerHTML = currentProduct.features.map(feature => 
        `<li>${feature}</li>`
    ).join('');
}

function changeMainImage(src, thumbnail) {
    document.getElementById('mainImage').src = src;
    document.querySelectorAll('.thumbnail-images img').forEach(img => 
        img.classList.remove('active')
    );
    thumbnail.classList.add('active');
}

function setupQuantityControls() {
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    
    decreaseBtn.addEventListener('click', () => {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue < 10) {
            quantityInput.value = currentValue + 1;
        }
    });
}

function setupSizeSelection() {
    const sizeButtons = document.querySelectorAll('.size-btn');
    
    sizeButtons.forEach(button => {
        button.addEventListener('click', () => {
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            selectedSize = button.textContent;
        });
    });
}

function setupAddToCart() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    
    addToCartBtn.addEventListener('click', () => {
        const quantity = parseInt(document.getElementById('quantity').value);
        const cart = new ShoppingCart();
        cart.addItem(currentProduct, quantity, selectedSize);
    });
}

function setupBuyNow() {
    const buyNowBtn = document.getElementById('buyNowBtn');
    
    buyNowBtn.addEventListener('click', () => {
        const user = localStorage.getItem('currentUser');
        
        if (!user) {
            localStorage.setItem('redirectAfterLogin', window.location.href);
            window.location.href = 'login.html';
            return;
        }
        
        const quantity = parseInt(document.getElementById('quantity').value);
        const cart = new ShoppingCart();
        cart.addItem(currentProduct, quantity, selectedSize);
        window.location.href = 'cart.html';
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
