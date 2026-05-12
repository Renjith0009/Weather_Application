import React from "react";

function WeatherCard({ data }) {

  const iconCode = data.weather[0].icon;

  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <div id="weather-card" className="weather-card">

      <h2>{data.name}</h2>

      <img src={iconUrl} alt="weather icon" />

      <p>
        Temperature: {data.main.temp}°C
      </p>

      <p>
        Weather: {data.weather[0].description}
      </p>

      <p>
        Humidity: {data.main.humidity}%
      </p>

    </div>
  );
}

export default WeatherCard;