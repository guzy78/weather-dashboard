import { useEffect, useState } from "react";

const WMO_LABELS = {
  0: "Clear Sky",
  1: "Mainly Clear",
  2: "Mostly Sunny",
  3: "Overcast",
  45: "Fog",
  48: "Depositing Rime Fog",
  51: "Light Drizzle",
  53: "Moderate Drizzle",
  55: "Dense Drizzle",
  61: "Slight Rain",
  63: "Moderate Rain",
  65: "Heavy Rain",
  71: "Slight Snow",
  73: "Moderate Snow",
  75: "Heavy Snow",
  80: "Rain Showers",
  81: "Moderate Showers",
  82: "Violent Showers",
  95: "Thunderstorm",
};

function WeatherIcon({ code, className = "w-7 h-7" }) {
  if (code === 0 || code === 1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="5" fill="#FACC15" />
        <path
          d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (code >= 51 && code <= 82) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M7 16h10a4 4 0 0 0 .6-7.96A5.5 5.5 0 0 0 7.1 6.7 3.5 3.5 0 0 0 7 16Z"
          fill="#93C5FD"
        />
        <path
          d="M8.5 19l-1 2M12.5 19l-1 2M16.5 19l-1 2"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="16.5" cy="8.5" r="3.5" fill="#FACC15" />
      <path
        d="M6.5 18h10.5a3.5 3.5 0 0 0 .3-6.98A4.8 4.8 0 0 0 8.1 9.8 3.2 3.2 0 0 0 6.5 18Z"
        fill="#E2E8F0"
        stroke="#94A3B8"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function SearchBar({ query, setQuery, onSearch, unit, setUnit, loading }) {
  return (
    <form
      onSubmit={onSearch}
      className="flex flex-wrap items-center gap-2 bg-white p-3 rounded-2xl shadow-sm border border-slate-200"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city (e.g., Lagos, Sagamu, London)..."
        className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 rounded-xl bg-sky-600 text-white font-medium hover:bg-sky-700 disabled:opacity-50 cursor-pointer"
      >
        Search
      </button>
      <button
        type="button"
        onClick={() => setUnit((u) => (u === "C" ? "F" : "C"))}
        className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 cursor-pointer"
      >
        °{unit}
      </button>
    </form>
  );
}

function HeroCard({ city, current, daily, unit, toTemp }) {
  const todayLabel = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 text-white p-6 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">{city.name}</h1>
          <p className="text-sky-100 text-sm">{city.country} · {todayLabel}</p>
          <div className="mt-4 flex items-baseline gap-4">
            <span className="text-6xl font-light">{toTemp(current.temperature_2m)}°</span>
            <div className="text-sm text-sky-100 space-y-0.5">
              <p className="font-semibold text-white text-base">
                {WMO_LABELS[current.weather_code] ?? "Partly Cloudy"}
              </p>
              <p>Feels like {toTemp(current.apparent_temperature)}°</p>
              <p>
                H: {toTemp(daily.temperature_2m_max[0])}° · L:{" "}
                {toTemp(daily.temperature_2m_min[0])}°
              </p>
            </div>
          </div>
        </div>
        <div className="self-start sm:self-center">
          <WeatherIcon code={current.weather_code} className="w-24 h-24" />
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/25 grid grid-cols-3 gap-4 text-center text-sm">
        <div>
          <p className="text-sky-100 text-xs uppercase tracking-wide">Sunrise</p>
          <p className="font-semibold mt-0.5">
            {daily.sunrise[0]?.slice(11, 16) ?? "--:--"}
          </p>
        </div>
        <div>
          <p className="text-sky-100 text-xs uppercase tracking-wide">Sunset</p>
          <p className="font-semibold mt-0.5">
            {daily.sunset[0]?.slice(11, 16) ?? "--:--"}
          </p>
        </div>
        <div>
          <p className="text-sky-100 text-xs uppercase tracking-wide">Chance of Rain</p>
          <p className="font-semibold mt-0.5">
            {daily.precipitation_probability_max?.[0] ?? 0}%
          </p>
        </div>
      </div>
    </section>
  );
}

function HourlyStrip({ hourly, toTemp }) {
  const items = hourly.time.slice(0, 12).map((t, i) => ({
    time: i === 0 ? "Now" : t.slice(11, 16),
    temp: hourly.temperature_2m[i],
    code: hourly.weather_code[i],
  }));

  return (
    <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
        Hourly Forecast
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {items.map((item) => (
          <div
            key={item.time}
            className="min-w-[76px] flex flex-col items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2.5"
          >
            <span className="text-xs font-medium text-slate-600">{item.time}</span>
            <WeatherIcon code={item.code} className="w-7 h-7" />
            <span className="text-sm font-semibold text-slate-900">
              {toTemp(item.temp)}°
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function MetricsGrid({ current, daily, unit }) {
  const uv = daily.uv_index_max?.[0] ?? 0;
  const uvLabel = uv >= 8 ? "Very High" : uv >= 6 ? "High" : uv >= 3 ? "Moderate" : "Low";
  const windDisplay =
    unit === "F"
      ? `${Math.round(current.wind_speed_10m * 0.621371)} mph`
      : `${Math.round(current.wind_speed_10m)} km/h`;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">UV Index</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{Math.round(uv)}</p>
        <p className="text-xs text-slate-500 mt-1">{uvLabel}</p>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Humidity</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">
          {current.relative_humidity_2m}%
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Dew point {Math.round(current.dew_point_2m ?? 14)}°
        </p>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Wind</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{windDisplay}</p>
        <p className="text-xs text-slate-500 mt-1">Direction {current.wind_direction_10m}°</p>
      </div>
    </section>
  );
}

function SevenDayForecast({ daily, toTemp }) {
  const minAll = Math.min(...daily.temperature_2m_min);
  const maxAll = Math.max(...daily.temperature_2m_max);
  const span = Math.max(maxAll - minAll, 1);

  return (
    <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
        7-Day Forecast
      </h2>
      <div className="divide-y divide-slate-100">
        {daily.time.map((dateStr, i) => {
          const low = daily.temperature_2m_min[i];
          const high = daily.temperature_2m_max[i];
          const leftPct = ((low - minAll) / span) * 100;
          const widthPct = Math.max(((high - low) / span) * 100, 8);
          const dayLabel =
            i === 0
              ? "Today"
              : new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
                  weekday: "short",
                });

          return (
            <div key={dateStr} className="py-2.5 flex items-center gap-3 text-sm">
              <span className="w-16 font-medium text-slate-700">{dayLabel}</span>
              <WeatherIcon code={daily.weather_code[i]} className="w-6 h-6 shrink-0" />
              <span className="w-10 text-right text-slate-400">{toTemp(low)}°</span>
              <div className="flex-1 h-2 rounded-full bg-slate-100 relative overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
                  style={{ marginLeft: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>
              <span className="w-10 text-right font-semibold text-slate-800">
                {toTemp(high)}°
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function WeatherDashboard() {
  const [query, setQuery] = useState("Fernvale");
  const [city, setCity] = useState({
    name: "Fernvale",
    country: "Australia",
    latitude: -27.18,
    longitude: 152.64,
  });
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const toTemp = (celsius) =>
    unit === "F" ? Math.round((celsius * 9) / 5 + 32) : Math.round(celsius);

  async function fetchWeatherForCity(targetCity) {
    setLoading(true);
    setError("");
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${targetCity.latitude}` +
        `&longitude=${targetCity.longitude}` +
        `&current=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m` +
        `&hourly=temperature_2m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max` +
        `&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to load weather data.");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || "Something went wrong fetching weather.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeatherForCity(city);
  }, [city]);

  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=1`
      );
      const geoData = await geoRes.json();
      const match = geoData.results?.[0];
      if (!match) {
        setError(`No city found matching "${trimmed}". Try another name.`);
        setLoading(false);
        return;
      }
      setCity({
        name: match.name,
        country: match.country || "",
        latitude: match.latitude,
        longitude: match.longitude,
      });
    } catch {
      setError("Could not search for that city. Check your connection.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4">
      <div className="max-w-3xl mx-auto space-y-4">
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          unit={unit}
          setUnit={setUnit}
          loading={loading}
        />

        {loading && (
          <div className="space-y-4 animate-pulse">
            <div className="h-52 rounded-3xl bg-slate-200" />
            <div className="h-28 rounded-2xl bg-slate-200" />
            <div className="h-64 rounded-2xl bg-slate-200" />
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-5 flex items-center justify-between gap-4">
            <p className="text-sm font-medium">{error}</p>
            <button
              type="button"
              onClick={() => fetchWeatherForCity(city)}
              className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-700 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <HeroCard
              city={city}
              current={weather.current}
              daily={weather.daily}
              unit={unit}
              toTemp={toTemp}
            />
            <HourlyStrip hourly={weather.hourly} toTemp={toTemp} />
            <MetricsGrid current={weather.current} daily={weather.daily} unit={unit} />
            <SevenDayForecast daily={weather.daily} toTemp={toTemp} />
          </>
        )}
      </div>
    </div>
  );
}