HEAD
# Weather Search Application

## Overview

This is a React-based Weather Search Application that allows users to search for real-time weather information of cities using the OpenWeatherMap API. The application also displays default cities on load and supports debounced search along with infinite scrolling behavior.

## Features

- Search weather by city name
- Debounced API calls to reduce unnecessary requests
- Displays default cities on initial load
- Weather cards showing city name, temperature (°C), weather condition, humidity, and weather icon
- Infinite scroll support (loads more data when scrolling)
- Clean card-based responsive UI

## Tech Stack

- React.js (Functional Components)
- JavaScript (ES6+)
- Axios (API requests)
- CSS (Custom styling)
- OpenWeatherMap API

## Project Structure

weather-search-app/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── SearchBar.js
│   │   ├── WeatherCard.js
│   │
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   ├── reportWebVitals.js
│   ├── setupTests.js
│
├── package.json
└── README.md

## Installation & Setup

Clone the repository:
git clone <your-repo-link>

Move into the project folder:
cd weather-search-app

Install dependencies:
npm install

Start the development server:
npm start

The application will run at:
http://localhost:3000

## API Configuration

This project uses the OpenWeatherMap API.

API endpoint:
https://api.openweathermap.org/data/2.5/weather

Replace the API key inside SearchBar.js:
const API_KEY - "45da4a79d8091b2914fa722caceec306";

## Key Concepts Implemented

Debouncing:
Implemented using setTimeout inside useEffect to delay API calls while typing and reduce unnecessary requests.

Default Data Load:
On initial load, weather data for predefined cities is fetched using useEffect.

Infinite Scroll:
Detects when the user reaches the bottom of the page and triggers additional API calls.

Component-Based Architecture:
SearchBar.js handles input and API logic.
WeatherCard.js displays individual weather information.

## Future Improvements

- Add loading spinner during API calls
- Improve infinite scroll with pagination-based API
- Add error handling UI
- Add autocomplete city suggestions
- Store recent searches in local storage

## Author

Author: Renjith R
Role: Aspiring Full Stack Developer (MERN Stack)
Location: Chennai, India

--

This project was built for learning React concepts including API integration, debouncing, infinite scroll, and state management.


# Weather_Application
A React-based search bar application that demonstrates efficient API handling using debouncing and infinite scrolling.

 102d42d2c307c970cd7876b1812b859ec90d68dd
