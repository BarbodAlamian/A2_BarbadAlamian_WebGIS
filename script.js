// ===============================
// WebGIS Assignment 2
// Base Map + Part 1 – Geocoding
// Student: Barbad Alamian
// ===============================

// Base map layer (OpenStreetMap)
const osmLayer = new ol.layer.Tile({
    source: new ol.source.OSM()
});

// Map view centered on Tehran
const mapView = new ol.View({
    center: ol.proj.fromLonLat([51.3890, 35.6892]), // Tehran
    zoom: 10
});

// Create the map
const map = new ol.Map({
    target: 'map',
    layers: [osmLayer],
    view: mapView
});

// Debug alert
alert("JS Loaded: Base Map should appear now");
console.log("OpenLayers map loaded successfully");

// ===============================
// Part 1 – Geocoding using Nominatim
// ===============================

// References to input and button
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

// Vector layer for markers
const vectorSource = new ol.source.Vector();
const vectorLayer = new ol.layer.Vector({
    source: vectorSource
});
map.addLayer(vectorLayer);

// Popup overlay
const popup = new ol.Overlay({
    element: document.createElement('div'),
    positioning: 'bottom-center',
    stopEvent: false,
    offset: [0, -20]
});
map.addOverlay(popup);

popup.getElement().style.backgroundColor = 'white';
popup.getElement().style.padding = '5px';
popup.getElement().style.border = '1px solid black';
popup.getElement().style.borderRadius = '4px';

// Function to search city
async function searchCity() {
    const city = cityInput.value.trim();
    if (!city) {
        alert("لطفاً نام شهر را وارد کنید!");
        return;
    }

    // Nominatim API request
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.length === 0) {
            alert("شهر پیدا نشد!");
            return;
        }

        const firstResult = data[0];
        const lon = parseFloat(firstResult.lon);
        const lat = parseFloat(firstResult.lat);

        // Clear previous markers
        vectorSource.clear();

        // Add new marker
        const marker = new ol.Feature({
            geometry: new ol.geom.Point(ol.proj.fromLonLat([lon, lat]))
        });
        vectorSource.addFeature(marker);

        // Move map to city
        map.getView().animate({center: ol.proj.fromLonLat([lon, lat]), zoom: 12});

        // Show popup
        popup.setPosition(ol.proj.fromLonLat([lon, lat]));
        popup.getElement().innerHTML = `<b>${firstResult.display_name}</b>`;

    } catch (error) {
        console.error(error);
        alert("خطا در اتصال به سرویس Geocoding");
    }
}

// Event listener for search button
searchBtn.addEventListener('click', searchCity);
