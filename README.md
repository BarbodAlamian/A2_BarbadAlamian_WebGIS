# WebGIS Course Assignment 2 – Barbad Alamian

## 🎯 Overview

This project implements an **interactive web map** using the **OpenLayers** library and integrates external APIs for **geocoding** and **weather data**. The assignment demonstrates knowledge of asynchronous JavaScript, Fetch API, and modern web mapping techniques.

---

## 🗺 Project Features

### Part 1 – Interactive Map with Geocoding Search

* OpenLayers map initialization with **OpenStreetMap base layer**.
* **Search bar** for city names.
* **Geocoding** via external API to retrieve coordinates.
* Adding **Markers** at city locations.
* Clickable **Popup** showing:

  * City name
  * Coordinates (latitude & longitude)
  * Weather information (temperature, condition, humidity)
* Multiple Markers with **different colors**.
* **Clear All Markers** button to remove all Markers from the map.
* Map **centers and zooms** to selected city.

### Part 2 – Weather Data Display

* Fetch weather data from **OpenWeatherMap API** for each Marker.
* Display relevant weather information inside Popup.
* Handle loading states and errors properly.

---

## 🛠 Technologies Used

* **OpenLayers** – Interactive web mapping
* **JavaScript (ES6+)** – Application logic, event handling
* **Fetch API** – HTTP requests for geocoding & weather data
* **HTML5 & CSS3** – Responsive design and layout
* No external frameworks (pure vanilla JS)

---

## 📁 Project Structure

```
WebGIS_Assignment2/
├── index.html         # Main HTML page with map container
├── style.css          # Styling for map and UI elements
├── script.js          # JavaScript logic: OpenLayers map, geocoding, weather
├── README.md          # Project documentation
└── assets/            # Optional resources (images, icons)
```

---

## ⚙ Setup & Installation

1. Clone the repository:

```bash
git clone https://github.com/BarbodAlamian/A2_BarbadAlamian_WebGIS.git
```

2. Open the project folder.
3. Start a **local server** (required for Fetch API to work):

   * VSCode: Install **Live Server** extension → `Right-click index.html → Open with Live Server`
   * Or Python: `python -m http.server`
4. Open `http://localhost:5500/index.html` in your browser.
5. Test:

   * Enter city names (e.g., Tehran, Mashhad, Shiraz)
   * Click markers to see Popup with city info and weather.
   * Use **Clear All Markers** button to remove all markers.

---

## 🔑 API Keys

> For security reasons, API keys are **not included in this repository**.

* **Geocoding API:** Use OpenMapQuest or other geocoding service.
* **Weather API:** OpenWeatherMap API (`https://openweathermap.org/api`)

**Usage:** Replace `YOUR_API_KEY` in `script.js` locally before testing.

---

## 📊 API Comparison

| API Name                  | Free Tier Limits | Paid Pricing | Rate Limit | Notes                   |
| ------------------------- | ---------------- | ------------ | ---------- | ----------------------- |
| OpenMapQuest              | 15,000/mo        | $50/month    | 15 req/sec | Simple JSON geocoding   |
| Nominatim (OpenStreetMap) | Unlimited        | Free         | 1 req/sec  | Open-source, no account |
| Google Geocoding API      | 2,500/day        | $5/1000 req  | 50 req/sec | Paid after free limit   |

**Selected API:** OpenMapQuest – reliable free tier, good response speed.

---

| Weather API    | Free Tier Limits | Paid Pricing | Rate Limit | Notes                      |
| -------------- | ---------------- | ------------ | ---------- | -------------------------- |
| OpenWeatherMap | 60 calls/min     | $40/month    | 60 req/min | Comprehensive weather data |
| WeatherAPI.com | 1,000/day        | $20/month    | 60 req/min | Historical & current data  |
| Weatherbit.io  | 150/day          | $35/month    | 30 req/min | Free limited to 150 calls  |

**Selected API:** OpenWeatherMap – free tier sufficient, accurate and reliable.

---

## 📌 Design & Features

* Fully responsive layout.
* Clean and minimal interface.
* Map zoom, pan, and marker interaction.
* Popup styling for readability.
* Markers differentiated by color for multiple cities.

---

## 📝 Commit Messages

* "Add base OpenLayers map with OpenStreetMap layer"
* "Implement geocoding search functionality with Fetch API"
* "Add weather data display on map click"
* "Fix Marker positioning, center map on city, and Weather API fully working"
* "Update README with API comparison and project documentation"

---

## ✅ Learning Outcomes

* Integrate **OpenLayers** for interactive web maps.
* Use **Fetch API** to retrieve geocoding and weather data asynchronously.
* Handle API responses and errors gracefully.
* Display dynamic information with **Popups**.
* Create a clean and functional **UI/UX** for web GIS applications.

---

## 📂 Additional Notes

* Project tested on **modern browsers** (Chrome, Edge, Firefox).
* Must use a **local server** for API calls due to CORS restrictions.
* All **API keys** should be submitted separately through the VC system.

---

## 📧 Contact

**Student:** Barbad Alamian
**Email:** [alamianbarbod@gmail.com](mailto:alamianbarbod@gmail.com)
**GitHub:** [BarbodAlamian](https://github.com/BarbodAlamian)
