
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const apiKey = import.meta.env.VITE_API_KEY;


  const searchCity = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );


      if (!response.ok) {
        throw new Error("City not found");
      }


      const data = await response.json();


      setWeatherData(data);

    } catch (err) {
      console.log(err)
      setError("❌ City not found");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
       <h1 className="app-title">🌦️ Weather App</h1>
<p className="app-subtitle">Check real-time weather anywhere</p>

      <div className="search">
        <input
          type="text"
          className="search-bar"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}


          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchCity();
            }
          }}
        />

        <button className="search-btn" onClick={searchCity}>
          <svg viewBox="0 0 640 640">
            <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
          </svg>
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && <p>{error}</p>}

      {/* Weather Data */}
      {weatherData && (
        <div className="weather">

          <h2 className="city">
            Weather in {weatherData.name}
          </h2>

          <h1 className="temp">
            {Math.round(weatherData.main.temp)}°C
          </h1>

          <div className="flex">

            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
            <div className="description">
              {weatherData.weather[0].main}
            </div>

          </div>

          <div className="humidity">
            Humidity: {weatherData.main.humidity}%
          </div>

          <div className="wind">
            Wind speed: {weatherData.wind.speed} km/h
          </div>

        </div>
      )}

    </div>
  );
}

export default App;

