import React, { useState } from "react";
import WeatherForm from "./components/WeatherForm";
import WeatherCard from "./components/WeatherCard";
import { fetchWeather } from "./services/api";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    try {
      setError("");
      const res = await fetchWeather(city);
      setWeather(res.data);
    } catch (err) {
      setError("City not found or API error");
      setWeather(null);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌦️ Weather App</h1>

      <WeatherForm onSearch={handleSearch} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <WeatherCard data={weather} />
    </div>
  );
}

export default App;