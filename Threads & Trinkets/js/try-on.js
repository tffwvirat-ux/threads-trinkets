// Virtual Try-On AI functionality
let userPhotoFile = null;
let selectedProduct = null;
let userPhotoBase64 = null;

document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    setupUploadArea();
    displayProducts();
    setupGenerateButton();
    loadSavedApiKey();
    checkUserStatus();
});

function setupUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('userPhoto');
    
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handlePhotoUpload(file);
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#e74c3c';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#ddd';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#ddd';
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handlePhotoUpload(file);
        }
    });
}

function handlePhotoUpload(file) {
    userPhotoFile = file;
    const reader = new FileReader();
    
    reader.onload = (e) => {
        userPhotoBase64 = e.target.result;
        document.getElementById('userPhotoImg').src = e.target.result;
        document.getElementById('uploadArea').style.display = 'none';
        document.getElementById('userPhotoPreview').style.display = 'block';
        checkGenerateButton();
    };
    
    reader.readAsDataURL(file);
}

function removeUserPhoto() {
    userPhotoFile = null;
    userPhotoBase64 = null;
    document.getElementById('uploadArea').style.display = 'flex';
    document.getElementById('userPhotoPreview').style.display = 'none';
    document.getElementById('userPhoto').value = '';
    checkGenerateButton();
}

function displayProducts() {
    const container = document.getElementById('productSelector');
    
    container.innerHTML = products.map(product => `
        <div class="product-select-card ${selectedProduct?.id === product.id ? 'selected' : ''}" 
             onclick="selectProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-select-info">
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString('en-IN')}</p>
            </div>
        </div>
    `).join('');
}

function selectProduct(id) {
    selectedProduct = products.find(p => p.id === id);
    displayProducts();
    checkGenerateButton();
}

function checkGenerateButton() {
    const generateBtn = document.getElementById('generateBtn');
    const apiKey = document.getElementById('apiKey').value.trim();
    
    if (userPhotoFile && selectedProduct && apiKey) {
        generateBtn.disabled = false;
    } else {
        generateBtn.disabled = true;
    }
}

function setupGenerateButton() {
    const generateBtn = document.getElementById('generateBtn');
    const apiKeyInput = document.getElementById('apiKey');
    
    apiKeyInput.addEventListener('input', () => {
        checkGenerateButton();
        // Save API key to localStorage
        if (apiKeyInput.value.trim()) {
            localStorage.setItem('geminiApiKey', apiKeyInput.value.trim());
        }
    });
    
    generateBtn.addEventListener('click', generateTryOn);
}

function loadSavedApiKey() {
    const savedKey = localStorage.getItem('geminiApiKey');
    if (savedKey) {
        document.getElementById('apiKey').value = savedKey;
        checkGenerateButton();
    }
}


async function generateTryOn() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const resultContainer = document.getElementById('resultContainer');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const generateBtn = document.getElementById('generateBtn');
    
    if (!apiKey || !userPhotoBase64 || !selectedProduct) {
        alert('Please complete all steps before generating!');
        return;
    }
    
    // Show loading
    resultContainer.style.display = 'none';
    loadingSpinner.style.display = 'flex';
    generateBtn.disabled = true;
    
    try {
        // Convert base64 to proper format for Gemini
        const base64Data = userPhotoBase64.split(',')[1];
        
        // Prepare the prompt
        const prompt = `You are a fashion AI assistant. I want to visualize how the following clothing item would look on the person in the uploaded photo.

Product Details:
- Name: ${selectedProduct.name}
- Description: ${selectedProduct.description}
- Category: ${selectedProduct.category}

Please provide a detailed description of how this ${selectedProduct.name} would look on the person in the photo. Consider:
1. How the color and style would complement their appearance
2. The fit and proportions based on their body type
3. Styling suggestions and what accessories would pair well
4. Overall fashion assessment and recommendations

Be specific, creative, and helpful in your visualization description.`;

        // Call Gemini API
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        {
                            text: prompt
                        },
                        {
                            inline_data: {
                                mime_type: "image/jpeg",
                                data: base64Data
                            }
                        }
                    ]
                }]
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'API request failed');
        }
        
        const data = await response.json();
        
        // Extract the generated text
        const generatedText = data.candidates[0].content.parts[0].text;
        
        // Display result
        displayResult(generatedText);
        
    } catch (error) {
        console.error('Error:', error);
        resultContainer.style.display = 'block';
        resultContainer.innerHTML = `
            <div class="error-result">
                <h3>Error</h3>
                <p>${error.message}</p>
                <p>Please check your API key and try again.</p>
            </div>
        `;
    } finally {
        loadingSpinner.style.display = 'none';
        generateBtn.disabled = false;
    }
}

function displayResult(description) {
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.style.display = 'block';
    
    resultContainer.innerHTML = `
        <div class="try-on-result">
            <div class="result-images">
                <div class="result-image-container">
                    <h4>Your Photo</h4>
                    <img src="${userPhotoBase64}" alt="Your photo">
                </div>
                <div class="result-image-container">
                    <h4>Selected Product</h4>
                    <img src="${selectedProduct.image}" alt="${selectedProduct.name}">
                </div>
            </div>
            <div class="ai-description">
                <h3>AI Fashion Analysis</h3>
                <div class="description-content">
                    ${formatDescription(description)}
                </div>
                <div class="result-actions">
                    <button class="btn btn-primary" onclick="addSelectedProductToCart()">
                        Add ${selectedProduct.name} to Cart
                    </button>
                    <button class="btn btn-secondary" onclick="viewProductDetail()">
                        View Product Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

function formatDescription(text) {
    // Convert markdown-style formatting to HTML
    let formatted = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>');
    
    return `<p>${formatted}</p>`;
}

function addSelectedProductToCart() {
    if (selectedProduct) {
        const cart = new ShoppingCart();
        cart.addItem(selectedProduct);
    }
}

function viewProductDetail() {
    if (selectedProduct) {
        window.location.href = `product-detail.html?id=${selectedProduct.id}`;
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
