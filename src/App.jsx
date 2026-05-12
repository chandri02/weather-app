import { useState } from "react";
import "./App.css";
import axios from "axios"
export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "3e6303385062b6eb4aa8efea48c8c781";

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city");
      return;
    }
    setError("");
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/find?q=${city}&appid=${API_KEY}&units=metric`
      );
      console.log(response, "res");
      if (response.data.count > 0) {
        setWeather(response.data.list[0]);
      } else {
        setError("city not found");
      }
    } catch (error) {
      setError("An error occurred. please try again");
    }
  };
  return (
    <div className="app">
      <div className="container">
        <h1 className="title">CWA Weather App</h1>
        <div className="search-container">
          <input
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input"
          />
          <button onClick={fetchWeather} className="button">
            Search
          </button>
        </div>
        {error && <p className="error">{error}</p>}
        {weather && (
          <div className="weather-card">
            <h2 className="city">
              {weather.name}, {weather.sys.country}
            </h2>
            <img
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
              className="weather-icon"
            />
            <p className="temperature">
              {Math.round(weather.main.temp)} degree C
            </p>
            <p className="feels-like">
              {" "}
              Feels Like: {Math.round(weather.main.feels_like)} degree celcius
            </p>
            <p className="description">{weather.weather[0].description}</p>
            <p className="info">Humidity: {weather.main.humidity}</p>
            <p className="info">Wind Speed: {weather.wind.speed}</p>
          </div>
        )}
      </div>
    </div>
  );
}