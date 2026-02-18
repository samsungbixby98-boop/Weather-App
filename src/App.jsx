import { useState } from "react";
import { searchLocations, getCurrentWeather, weatherCodeToText } from "./api/openMeteo";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("");
  const [locations, setLocations] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!city) return;
    setLoading(true);
    const results = await searchLocations(city);
    setLocations(results);
    setLoading(false);
  }

  async function selectLocation(loc) {
    setLoading(true);
    const data = await getCurrentWeather(loc.latitude, loc.longitude);
    setWeather({ ...data.current, place: loc.name });
    setLocations([]);
    setLoading(false);
  }

  return (
    <div className="space-overlay flex items-center justify-center">
      <div className="weather-card w-[400px] text-center animate-fadeIn">
        <h1 className="text-3xl font-bold mb-4">Weather Dashboard</h1>

     <input
  className="w-full p-2 rounded bg-white/20 backdrop-blur border border-white/40 text-white placeholder-white/70 outline-none"
  placeholder="Enter City..."
  value={city}
  onChange={(e) => setCity(e.target.value)}
/>

<button
  onClick={handleSearch}
  className="mt-3 w-full bg-gradient-to-r from-cyan-400 to-purple-500 hover:scale-105 text-black font-bold py-2 rounded transition"
>
  Search
</button>

        {loading && <p className="mt-2">Tracing Data...</p>}

        {locations.map((loc) => (
          <div
            key={loc.id}
            onClick={() => selectLocation(loc)}
            className="cursor-pointer mt-2 bg-white/10 p-2 rounded hover:bg-white/20"
          >
            {loc.name}, {loc.country}
          </div>
        ))}

        {weather && (
          <div className="mt-5">
            <h2 className="text-xl font-semibold">{weather.place}</h2>

            {/* Weather Icon */}
            <img
              className="mx-auto w-24 animate-pulse"
              src="https://cdn-icons-png.flaticon.com/512/1779/1779940.png"
              alt="weather"
            />

            <p className="text-4xl font-bold">{weather.temperature_2m}°C</p>
            <p>{weatherCodeToText(weather.weather_code)}</p>
            <p>💨 Wind: {weather.wind_speed_10m} km/h</p>
            <p>💧 Humidity: {weather.relative_humidity_2m}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
