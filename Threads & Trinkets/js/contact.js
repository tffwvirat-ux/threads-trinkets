// Contact page functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    setupContactForm();
    checkUserStatus();
});

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Simulate form submission
        const cart = new ShoppingCart();
        cart.showNotification('Message sent successfully! We will get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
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
