# WebGIS Course Assignment 2 – Barbad Alamian

## 🎯 Overview

This project implements an **interactive web map** using the **OpenLayers** library and integrates external APIs for **geocoding** and **weather data**. The assignment demonstrates knowledge of asynchronous JavaScript, Fetch API, and modern web mapping techniques.

---

## 🗺 Project Features

### Part 1 – Interactive Map with Geocoding Search

* OpenLayers map initialization with **OpenStreetMap base layer**
* **Search bar** for multiple city names
* **Geocoding** via external API to retrieve coordinates
* Adding **Markers** at city locations
* Clickable **Popup** showing:

  * City name
  * Coordinates (latitude & longitude)
  * Weather information (temperature, condition, humidity)
* Multiple Markers with **different colors**
* **Clear All Markers** button to remove all Markers
* Map **centers and zooms** to selected city

### Part 2 – Weather Data Display

* Fetch weather data from **OpenWeatherMap API** for each Marker
* Display relevant weather information inside Popup
* Handle loading states and errors properly
* Supports multiple markers with distinct colors
* Local server required to avoid CORS issues

---

## 🛠 Technologies Used

* **OpenLayers 7.5.2** – Interactive web mapping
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
├── config.js          # API keys (ignored by Git)
├── .gitignore         # Ignores config.js to keep API keys private
├── README.md          # Project documentation
└── assets/            # Optional resources (images, icons)
```

### 🔒 .gitignore

```
# Ignore API keys
config.js
```

### ⚙️ config.js (local only, do NOT commit)

```javascript
// config.js
const OPENWEATHERMAP_API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
const GEOCODING_API_KEY = "YOUR_GEOCODING_API_KEY";
```

---

## ⚙ Setup & Installation

1. Clone the repository:

```bash
git clone https://github.com/BarbodAlamian/A2_BarbadAlamian_WebGIS.git
cd WebGIS_Assignment2
```

2. Create **config.js** locally with your API keys (see above)
3. Start a **local server** (required for Fetch API to work):

   * VSCode: Install **Live Server** extension → Right-click `index.html` → Open with Live Server
   * Python: `python -m http.server`
4. Open the map in your browser:

   ```
   http://127.0.0.1:5500/index.html
   ```
5. Test functionality:

   * Enter city names (e.g., Tehran, Mashhad, Shiraz)
   * Click **Search** → markers appear
   * Click markers → see Popup with city info and weather
   * Use **Clear All Markers** button

---

## 🔑 API Keys

* **Geocoding API:** OpenMapQuest or other geocoding service
* **Weather API:** OpenWeatherMap (`https://openweathermap.org/api`)

> **Important:** API keys are not included in this repository. Submit API keys separately in VC. Do not push keys to GitHub.

---

## 📊 API Comparison

### Geocoding APIs

| API Name                  | Free Tier Limits | Paid Pricing | Rate Limit | Notes                   |
| ------------------------- | ---------------- | ------------ | ---------- | ----------------------- |
| OpenMapQuest              | 15,000/mo        | $50/month    | 15 req/sec | Reliable, JSON response |
| Nominatim (OpenStreetMap) | Unlimited        | Free         | 1 req/sec  | Open-source, no account |
| Google Geocoding API      | 2,500/day        | $5/1000 req  | 50 req/sec | Paid after free limit   |

**Selected API:** OpenMapQuest – reliable free tier, good speed

### Weather APIs

| Weather API    | Free Tier Limits | Paid Pricing | Rate Limit | Notes                      |
| -------------- | ---------------- | ------------ | ---------- | -------------------------- |
| OpenWeatherMap | 60 calls/min     | $40/month    | 60 req/min | Comprehensive weather data |
| WeatherAPI.com | 1,000/day        | $20/month    | 60 req/min | Historical & current data  |
| Weatherbit.io  | 150/day          | $35/month    | 30 req/min | Limited free tier          |

**Selected API:** OpenWeatherMap – free tier sufficient and accurate

---

## 📌 Design & Features

* Fully responsive layout
* Clean and minimal interface
* Map zoom, pan, and marker interaction
* Popup styling for readability
* Markers differentiated by color for multiple cities
* Center map on selected city

---

## 📝 Commit Messages

* "Add base OpenLayers map with OpenStreetMap layer"
* "Implement geocoding search functionality with Fetch API"
* "Add weather data display on map click"
* "Fix Marker positioning, center map on city, and Weather API fully working"
* "Update README with API comparison and project documentation"

---

## ✅ Learning Outcomes

* Integrate **OpenLayers** for interactive web maps
* Use **Fetch API** for geocoding & weather asynchronously
* Handle API responses and errors gracefully
* Display dynamic information with **Popups**
* Create clean and functional **UI/UX** for web GIS applications
* Maintain API security using `.gitignore` and `config.js`

---

## 📂 Additional Notes

* Must use **local server** for API calls due to CORS
* Tested on modern browsers: Chrome, Edge, Firefox
* API keys should be submitted separately via VC, not in repo
* Regular commits with descriptive messages improve evaluation

---

## 📧 Contact

**Student:** Barbad Alamian
**Email:** [alamianbarbod@gmail.com](mailto:alamianbarbod@gmail.com)
**GitHub:** [BarbodAlamian](https://github.com/BarbodAlamian)
