# Body Shop Finder App

A web application that helps users find the best auto body shops near them based on their location and vehicle information.

## What You've Built

This app has three main files:
- **index.html** - The structure of your web page (the form and layout)
- **style.css** - The styling that makes it look nice
- **script.js** - The logic that makes everything work

## How It Works

1. User enters their address and car make/model
2. The app converts the address to GPS coordinates
3. It searches for body shops within 5km (3 miles) radius
4. It filters for shops with ratings of 4.0 or higher
5. It displays the top 3 shops sorted by rating

## Setup Instructions

### Step 1: Get a Google Maps API Key

You need a free API key from Google to use their Maps and Places services:

1. Go to: https://console.cloud.google.com/
2. Create a new project (or select an existing one)
3. Enable these APIs:
   - Geocoding API
   - Places API
4. Create credentials (API Key)
5. Copy your API key

### Step 2: Add Your API Key

1. Open `script.js`
2. Find the line: `const GOOGLE_API_KEY = 'YOUR_API_KEY_HERE';`
3. Replace `YOUR_API_KEY_HERE` with your actual API key

### Step 3: Run the App

Since this is a simple HTML/CSS/JavaScript app, you can run it by:

**Option 1: Just open the file**
- Double-click `index.html`
- It will open in your web browser

**Option 2: Use a local server (recommended)**
- If you have Python installed, run:
  ```
  python3 -m http.server 8000
  ```
- Open your browser and go to: `http://localhost:8000`

## How to Use the App

1. Enter your full address (street, city, state)
2. Enter your car's make (e.g., Toyota, Honda, Ford)
3. Enter your car's model (e.g., Camry, Civic, F-150)
4. Click "Find Body Shops"
5. See the top 3 recommended shops with ratings and addresses

## Next Steps to Learn More

As a beginner, here's what you can explore:

1. **HTML Basics** - Open `index.html` and see how forms work
2. **CSS Styling** - Open `style.css` and try changing colors or sizes
3. **JavaScript Logic** - Open `script.js` and read the comments

## Potential Improvements

Once you're comfortable, you could add:
- Map view showing shop locations
- Ability to call the shop directly
- More filters (price range, specializations)
- User reviews displayed inline
- Save favorite shops

## Troubleshooting

**Issue: API Key Error**
- Make sure you replaced 'YOUR_API_KEY_HERE' with your actual key
- Check that you enabled both Geocoding and Places APIs

**Issue: CORS Error**
- This app uses a CORS proxy for demo purposes
- For production, you'd need a backend server

**Issue: No results found**
- Try a more specific address
- Try a different location
- The app searches within 5km - some areas may not have body shops

## Cost Note

Google Maps API has a free tier with $200/month credit. For personal use and learning, this should be plenty. Each search uses about 3 API calls.

## Learning Resources

- HTML: https://www.w3schools.com/html/
- CSS: https://www.w3schools.com/css/
- JavaScript: https://javascript.info/
- Google Maps API: https://developers.google.com/maps/documentation
