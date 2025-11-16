# Virtual Try-On AI Setup Guide

## Quick Start

1. **Open the Website**
   - Simply open `index.html` in your web browser
   - No installation or server required!

2. **Navigate to Try-On AI**
   - Click "Try-On AI" in the navigation menu
   - Or visit `try-on.html` directly

## Setting Up Gemini API

### Step 1: Get Your API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key" or "Get API Key"
4. Copy the generated API key

### Step 2: Configure the Try-On Feature

1. Open the Try-On AI page
2. Scroll to the "Gemini API Configuration" section
3. Paste your API key in the input field
4. The key will be automatically saved in your browser

## How to Use Virtual Try-On

### Step 1: Upload Your Photo
- Click the upload area or drag and drop an image
- Use a full-body photo for best results
- Supported formats: JPG, PNG, WEBP
- The photo stays on your device (not uploaded to any server)

### Step 2: Select a Product
- Browse through the product grid
- Click on any product to select it
- The selected product will be highlighted

### Step 3: Generate Try-On
- Click the "Generate Try-On" button
- Wait for the AI to analyze (usually 5-10 seconds)
- View your personalized fashion analysis

## What the AI Provides

The Gemini AI will analyze your photo and the selected product to provide:

1. **Color & Style Analysis**: How the product's color and style complement your appearance
2. **Fit Assessment**: Recommendations based on your body type
3. **Styling Suggestions**: What accessories and items would pair well
4. **Fashion Recommendations**: Overall styling tips and advice

## Features

- **Secure**: Your API key is stored only in your browser
- **Private**: Photos are processed client-side and sent directly to Google's API
- **Fast**: Results typically appear in 5-10 seconds
- **Convenient**: Add products directly to cart from results

## Troubleshooting

### "API request failed" Error
- Check that your API key is correct
- Ensure you have an active internet connection
- Verify your API key has not expired

### "Please complete all steps" Message
- Make sure you've uploaded a photo
- Ensure you've selected a product
- Verify your API key is entered

### Slow Response
- Large images may take longer to process
- Try using a smaller image (under 2MB recommended)
- Check your internet connection speed

## API Limits

Google's Gemini API has usage limits:
- Free tier: 60 requests per minute
- If you exceed limits, wait a minute and try again
- For heavy usage, consider upgrading your API plan

## Privacy & Security

- Your photos are sent directly to Google's Gemini API
- No photos are stored on any server
- API keys are stored in browser localStorage
- Clear your browser data to remove stored API keys

## Tips for Best Results

1. **Photo Quality**
   - Use well-lit photos
   - Full-body shots work best
   - Clear, unobstructed view
   - Stand against a plain background

2. **Product Selection**
   - Choose products that match your style
   - Consider the occasion
   - Think about your existing wardrobe

3. **Understanding Results**
   - AI provides suggestions, not absolute rules
   - Use recommendations as inspiration
   - Trust your personal style preferences

## Support

For issues or questions:
- Check the main README.md file
- Review Google's Gemini API documentation
- Ensure your browser supports modern JavaScript features

## Browser Compatibility

Works best on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires JavaScript enabled and localStorage support.
