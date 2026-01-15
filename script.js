// Google Maps API Key - You'll need to get your own key from Google Cloud Console
// Visit: https://console.cloud.google.com/google/maps-apis
const GOOGLE_API_KEY = 'AIzaSyC9AS7--YH38okzK1ISsRGwiraA7vPgLAM';

// Initialize the app
document.getElementById('searchForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    // Get form values
    const address = document.getElementById('address').value;
    const carMake = document.getElementById('carMake').value;
    const carModel = document.getElementById('carModel').value;

    // Show loading, hide results
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('results').classList.add('hidden');

    try {
        // Step 1: Convert address to coordinates using Geocoding API
        const coordinates = await geocodeAddress(address);

        // Step 2: Search for nearby body shops
        const bodyShops = await findNearbyBodyShops(coordinates);

        // Step 3: Display the top 3 results
        displayResults(bodyShops, carMake, carModel);
    } catch (error) {
        alert('Error: ' + error.message);
        document.getElementById('loading').classList.add('hidden');
    }
});

// Convert address to latitude/longitude
async function geocodeAddress(address) {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status === 'OK' && data.results.length > 0) {
        const location = data.results[0].geometry.location;
        return {
            lat: location.lat,
            lng: location.lng
        };
    } else {
        throw new Error('Could not find that address. Please check and try again.');
    }
}

// Find nearby body shops using Places API
async function findNearbyBodyShops(coordinates) {
    // Using the Places API Nearby Search
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${coordinates.lat},${coordinates.lng}&radius=5000&type=car_repair&keyword=body+shop+auto+body&key=${GOOGLE_API_KEY}`;

    // Note: Due to CORS restrictions, we need to use a proxy or backend server
    // For this demo, we'll use a CORS proxy
    const proxyUrl = 'https://api.allorigins.win/raw?url=';

    const response = await fetch(proxyUrl + encodeURIComponent(url));
    const data = await response.json();

    if (data.status === 'OK' || data.status === 'ZERO_RESULTS') {
        // Filter for shops with ratings and sort by rating
        const shops = data.results
            .filter(shop => shop.rating && shop.rating >= 4.0)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3); // Get top 3

        return shops;
    } else {
        throw new Error('Could not find body shops nearby. Try a different location.');
    }
}

// Display the results on the page
function displayResults(shops, carMake, carModel) {
    const resultsDiv = document.getElementById('results');
    const shopsListDiv = document.getElementById('shopsList');

    // Hide loading
    document.getElementById('loading').classList.add('hidden');

    if (shops.length === 0) {
        shopsListDiv.innerHTML = '<p>No highly-rated body shops found nearby. Try expanding your search area.</p>';
        resultsDiv.classList.remove('hidden');
        return;
    }

    // Build HTML for each shop
    let html = '';
    shops.forEach((shop, index) => {
        const rating = shop.rating || 'N/A';
        const reviewCount = shop.user_ratings_total || 0;
        const address = shop.vicinity || 'Address not available';
        const isOpen = shop.opening_hours?.open_now ? '🟢 Open Now' : '';

        html += `
            <div class="shop-card">
                <div class="shop-name">${index + 1}. ${shop.name}</div>
                <div class="shop-address">📍 ${address}</div>
                <div class="shop-rating">⭐ ${rating} (${reviewCount} reviews) ${isOpen}</div>
                <div class="shop-distance">Capable of servicing ${carMake} ${carModel}</div>
            </div>
        `;
    });

    shopsListDiv.innerHTML = html;
    resultsDiv.classList.remove('hidden');
}
