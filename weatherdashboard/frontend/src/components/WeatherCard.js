import React from "react";
import "../App.css";

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="card">
      <div className="city">{data.city}</div>
      <div className="region">
        {data.region}, {data.country}
      </div>

      <div className="temp">{data.temperature}°C</div>

      <div className="condition">{data.condition}</div>

      <div className="extra">
        <span>💧 {data.humidity}%</span>
        <span>🌬 {data.wind} kph</span>
      </div>
    </div>
  );
};

export default WeatherCard;