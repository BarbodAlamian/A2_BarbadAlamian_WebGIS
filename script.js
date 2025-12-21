// ===============================
// WebGIS Assignment 2 – Final Stable Version
// Base Map + City Search + Multi Marker + Popup + Weather
// Student: Barbad Alamian
// ===============================

// OpenWeatherMap API Key
const apiKey = "21c9cbfb06f5723482359156f1395fe6";

// Marker array and colors
const markers = [];
const markerColors = ["red", "blue", "green", "orange", "purple"];
let colorIndex = 0;

// ===============================
// Initialize OpenLayers Map
// ===============================
const osmLayer = new ol.layer.Tile({
    source: new ol.source.OSM()
});

const mapView = new ol.View({
    center: ol.proj.fromLonLat([51.3890, 35.6892]), // Tehran
    zoom: 10
});

const map = new ol.Map({
    target: 'map',
    layers: [osmLayer],
    view: mapView
});

// ===============================
// Vector layer for all markers
// ===============================
const markerSource = new ol.source.Vector();
const markerLayer = new ol.layer.Vector({ source: markerSource });
map.addLayer(markerLayer);

// ===============================
// Popup overlay
// ===============================
const container = document.createElement('div');
container.id = 'popup';
container.style.cssText = 'background:white;padding:8px;border:1px solid black;border-radius:4px;';
document.body.appendChild(container);

const overlay = new ol.Overlay({
    element: container,
    positioning: 'bottom-center',
    stopEvent: false,
    offset: [0, -20]
});
map.addOverlay(overlay);

// ===============================
// Fetch weather
// ===============================
async function fetchWeather(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log("Weather API response:", data); // بررسی جواب API

        if (data.cod !== 200) return "Weather info not available";

        const temp = data.main.temp;
        const weather = data.weather[0].main;
        const humidity = data.main.humidity;

        return `Temperature: ${temp}°C<br>Weather: ${weather}<br>Humidity: ${humidity}%`;
    } catch (err) {
        console.error("Weather API error:", err);
        return "Weather info not available";
    }
}

// ===============================
// Search city and add marker
// ===============================
async function searchCity(cityName) {
    if (!cityName) return;

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${cityName}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.length === 0) {
        alert("City not found!");
        return;
    }

    const firstResult = data[0];
    const lat = parseFloat(firstResult.lat);
    const lon = parseFloat(firstResult.lon);

    if (isNaN(lat) || isNaN(lon)) {
        alert("Invalid coordinates!");
        return;
    }

    const coords = ol.proj.fromLonLat([lon, lat]);
    const color = markerColors[colorIndex % markerColors.length];
    colorIndex++;

    const marker = new ol.Feature({
        geometry: new ol.geom.Point(coords)
    });

    marker.setStyle(new ol.style.Style({
        image: new ol.style.Circle({
            radius: 8,
            fill: new ol.style.Fill({ color: color }),
            stroke: new ol.style.Stroke({ color: 'black', width: 1 })
        })
    }));

    // Fetch weather
    const weatherInfo = await fetchWeather(lat, lon);

    // Set marker info
    marker.set('info', `<b style="color:${color}">${firstResult.display_name}</b><br>
Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}<br>
${weatherInfo}`);

    // Add marker
    markerSource.addFeature(marker);
    markers.push(marker);

    // Center map on new Marker
    map.getView().animate({
        center: coords,
        zoom: 10,
        duration: 1000
    });
}

// ===============================
// Overlay popup on click
// ===============================
map.on('click', function (evt) {
    const feature = map.forEachFeatureAtPixel(evt.pixel, function (feat) {
        return feat;
    });

    if (feature) {
        const coordinates = feature.getGeometry().getCoordinates();
        overlay.setPosition(coordinates);
        container.innerHTML = feature.get('info');
    } else {
        overlay.setPosition(undefined);
    }
});

// ===============================
// Input, Search, Clear Buttons
// ===============================
document.addEventListener('DOMContentLoaded', () => {
    const input = document.createElement('input');
    input.id = 'cityInput';
    input.placeholder = 'Enter city name';
    input.style.cssText = 'padding:5px;margin:5px;width:200px;';
    document.body.insertBefore(input, document.getElementById('map'));

    const button = document.createElement('button');
    button.innerText = 'Search';
    button.style.cssText = 'padding:5px;margin:5px;';
    document.body.insertBefore(button, document.getElementById('map'));

    const clearBtn = document.createElement('button');
    clearBtn.innerText = 'Clear All Markers';
    clearBtn.style.cssText = 'padding:5px;margin:5px;';
    document.body.insertBefore(clearBtn, document.getElementById('map'));

    // Event listeners
    button.addEventListener('click', () => searchCity(input.value));
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchCity(input.value);
    });

    clearBtn.addEventListener('click', () => {
        markerSource.clear();
        markers.length = 0;
        colorIndex = 0;
    });
});
