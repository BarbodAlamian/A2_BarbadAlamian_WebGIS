// ===============================
// WebGIS Assignment 2 – Part 2
// Multiple markers with Popup
// Student: Barbad Alamian
// ===============================

// Base Map
const osmLayer = new ol.layer.Tile({ source: new ol.source.OSM() });
const mapView = new ol.View({ center: ol.proj.fromLonLat([51.3890, 35.6892]), zoom: 10 });
const map = new ol.Map({ target: 'map', layers: [osmLayer], view: mapView });

// Vector layer for markers
const vectorSource = new ol.source.Vector();
const vectorLayer = new ol.layer.Vector({ source: vectorSource });
map.addLayer(vectorLayer);

// Popup overlay
const popupContainer = document.createElement('div');
popupContainer.className = 'ol-popup';
const popup = new ol.Overlay({ element: popupContainer, positioning: 'bottom-center', offset: [0, -20], stopEvent: false });
map.addOverlay(popup);

// Input and buttons
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');

// Function to search city
async function searchCity() {
    const city = cityInput.value.trim();
    if (!city) { alert("لطفاً نام شهر را وارد کنید!"); return; }

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.length === 0) { alert("شهر پیدا نشد!"); return; }

        const firstResult = data[0];
        const lon = parseFloat(firstResult.lon);
        const lat = parseFloat(firstResult.lat);

        // Add new marker
        const marker = new ol.Feature({ geometry: new ol.geom.Point(ol.proj.fromLonLat([lon, lat])) });
        marker.set('info', `<b>${firstResult.display_name}</b><br>Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`);
        vectorSource.addFeature(marker);

        // Move map to marker
        map.getView().animate({ center: ol.proj.fromLonLat([lon, lat]), zoom: 12 });

    } catch (error) {
        console.error(error);
        alert("خطا در اتصال به سرویس Geocoding");
    }
}

// Show popup on click
map.on('click', function(evt) {
    const feature = map.forEachFeatureAtPixel(evt.pixel, function(feature) { return feature; });
    if (feature) {
        popup.setPosition(evt.coordinate);
        popup.getElement().innerHTML = feature.get('info');
    } else {
        popup.setPosition(undefined);
    }
});

// Clear all markers
clearBtn.addEventListener('click', () => {
    vectorSource.clear();
    popup.setPosition(undefined);
});

// Event listener for search button
searchBtn.addEventListener('click', searchCity);
