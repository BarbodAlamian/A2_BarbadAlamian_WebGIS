// ===============================
// WebGIS Assignment 2 – Part 1 + Weather API
// Student: Barbad Alamian
// ===============================

// Global variables
let markersLayer = new ol.layer.Vector({
    source: new ol.source.Vector()
});

const map = new ol.Map({
    target: 'map',
    layers: [
        new ol.layer.Tile({ source: new ol.source.OSM() }),
        markersLayer
    ],
    view: new ol.View({
        center: ol.proj.fromLonLat([51.3890, 35.6892]), // Tehran default
        zoom: 5
    })
});

// Colors for markers
const colors = ["red", "blue", "green", "orange", "purple"];
let colorIndex = 0;

// Helper function to create a marker
function createMarker(lon, lat, cityName, weatherData) {
    const marker = new ol.Feature({
        geometry: new ol.geom.Point(ol.proj.fromLonLat([lon, lat])),
        name: cityName,
        weather: weatherData
    });

    const color = colors[colorIndex % colors.length];
    colorIndex++;

    marker.setStyle(new ol.style.Style({
        image: new ol.style.Circle({
            radius: 7,
            fill: new ol.style.Fill({ color }),
            stroke: new ol.style.Stroke({ color: 'white', width: 2 })
        })
    }));

    markersLayer.getSource().addFeature(marker);

    // Popup overlay
    const overlay = new ol.Overlay({
        element: document.createElement('div'),
        positioning: 'bottom-center',
        stopEvent: false,
    });

    overlay.getElement().className = 'popup';
    overlay.getElement().innerHTML = `
        <b>${cityName}</b><br>
        Lon: ${lon.toFixed(4)}, Lat: ${lat.toFixed(4)}<br>
        Temp: ${weatherData.temp} °C<br>
        Weather: ${weatherData.description}<br>
        Humidity: ${weatherData.humidity}%
    `;

    map.addOverlay(overlay);
    overlay.setPosition(ol.proj.fromLonLat([lon, lat]));
}

// Clear all markers
document.getElementById("clearBtn").addEventListener("click", () => {
    markersLayer.getSource().clear();
    map.getOverlays().clear();
    colorIndex = 0;
});

// Geocoding & Weather Fetch
document.getElementById("searchBtn").addEventListener("click", async () => {
    const input = document.getElementById("cityInput").value;
    const cities = input.split(",").map(c => c.trim()).filter(c => c !== "");

    for (let city of cities) {
        try {
            // 1️⃣ Geocoding using OpenWeatherMap (simple way)
            let geoResponse = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${OPENWEATHERMAP_API_KEY}`);
            let geoData = await geoResponse.json();

            if (!geoData || geoData.length === 0) {
                console.error(`City not found: ${city}`);
                alert(`City not found: ${city}`);
                continue;
            }

            const { lat, lon } = geoData[0];

            // 2️⃣ Fetch weather data
            let weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHERMAP_API_KEY}&units=metric`);
            let weather = await weatherResponse.json();

            const weatherData = {
                temp: weather.main.temp,
                description: weather.weather[0].description,
                humidity: weather.main.humidity
            };

            // 3️⃣ Add marker
            createMarker(lon, lat, city, weatherData);

            // 4️⃣ Center map on last city
            map.getView().animate({ center: ol.proj.fromLonLat([lon, lat]), zoom: 8 });

        } catch (err) {
            console.error(`Error fetching data for ${city}:`, err);
            alert(`Error fetching data for ${city}`);
        }
    }
});
