# Threads & Trinkets - Premium E-Commerce Website

A modern, responsive e-commerce website for premium fashion clothing and accessories.

## Features

- **Multiple Pages**: Home, Products, Product Detail, About Us, Contact, Cart, Login/Signup, Virtual Try-On AI
- **Shopping Cart**: Add to cart functionality with persistent storage
- **Product Details**: Detailed product pages with multiple images and size selection
- **Authentication**: Login and signup system with localStorage
- **Virtual Try-On AI**: AI-powered fashion visualization using Google Gemini API
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Category Filtering**: Filter products by Women, Men, and Accessories
- **User-Friendly UI**: Clean, modern design with smooth animations

## Pages

1. **Home (index.html)**: Hero section, category cards, and featured products
2. **Products (products.html)**: All products with category filtering
3. **Product Detail (product-detail.html)**: Detailed product view with image gallery, size selection, and quantity controls
4. **Cart (cart.html)**: Shopping cart with order summary and checkout
5. **Login/Signup (login.html)**: User authentication
6. **About Us (about.html)**: Company information and values
7. **Contact (contact.html)**: Contact form and information
8. **Virtual Try-On AI (try-on.html)**: AI-powered fashion visualization with Gemini API

## How to Use

1. Open `index.html` in your web browser
2. Browse products by clicking "Shop Now" or navigating to Products page
3. Click on any product to view details
4. Select size and quantity, then add to cart
5. View cart by clicking the cart icon in navigation
6. To checkout, you'll need to login or create an account
7. Complete your purchase from the cart page

### Using Virtual Try-On AI

1. Navigate to "Try-On AI" from the menu
2. Upload a full-body photo (click or drag & drop)
3. Select a product you want to try on
4. Enter your Gemini API key (get it from [Google AI Studio](https://makersuite.google.com/app/apikey))
5. Click "Generate Try-On" to see AI-powered fashion analysis
6. The AI will provide detailed descriptions of how the product would look on you
7. Add the product to cart directly from the results

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- LocalStorage for data persistence

## File Structure

```
├── index.html              # Home page
├── products.html           # Products listing
├── product-detail.html     # Product details
├── cart.html              # Shopping cart
├── login.html             # Login/Signup
├── about.html             # About us
├── contact.html           # Contact page
├── try-on.html            # Virtual Try-On AI
├── css/
│   └── style.css          # All styles
├── js/
│   ├── products-data.js   # Product data
│   ├── cart.js            # Cart functionality
│   ├── main.js            # Home page logic
│   ├── products.js        # Products page logic
│   ├── product-detail.js  # Product detail logic
│   ├── cart-page.js       # Cart page logic
│   ├── auth.js            # Authentication logic
│   ├── contact.js         # Contact form logic
│   └── try-on.js          # Virtual Try-On AI logic
└── README.md              # This file
```

## Features Breakdown

### Shopping Cart
- Add products with different sizes
- Update quantities
- Remove items
- Persistent storage using localStorage
- Real-time cart count in navigation

### Authentication
- User registration
- Login system
- Protected checkout (requires login)
- User data stored in localStorage

### Product Management
- 8 sample products across 3 categories
- Multiple product images
- Size selection (XS, S, M, L, XL)
- Quantity controls
- Product features list

### Virtual Try-On AI
- Upload user photos (click or drag & drop)
- Select products to visualize
- AI-powered fashion analysis using Google Gemini API
- Detailed styling recommendations
- Direct add-to-cart from results
- API key stored securely in localStorage

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Notes

- This is a frontend-only implementation
- Data is stored in browser's localStorage
- Images are loaded from Unsplash
- No backend or payment processing included
- Virtual Try-On AI requires a valid Gemini API key
- API key is stored locally in your browser for convenience

## Getting Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in the Try-On AI page
5. The key will be saved in your browser for future use

## API Usage

The Virtual Try-On feature uses Google's Gemini 1.5 Flash model to:
- Analyze uploaded user photos
- Understand product details
- Generate detailed fashion recommendations
- Provide styling suggestions based on body type and preferences
