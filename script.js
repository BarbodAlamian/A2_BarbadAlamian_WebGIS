// ===============================
// WebGIS Assignment 2
// Base Map using OpenLayers
// Student: Barbad Alamian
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

console.log("OpenLayers map loaded successfully");
