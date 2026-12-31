import { useState, useEffect, useRef } from 'react';
import { fetchWeatherByCity } from './services/weatherApi.js';
import SearchCity from './components/SearchCity.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import EffectStatusBar from './components/EffectStatusBar.jsx';

export default function App() {
  const [inputValue, setInputValue] = useState('London');
  const [selectedCity, setSelectedCity] = useState('London');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('C');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);
  const [countdown, setCountdown] = useState(60);
  const [fetchCount, setFetchCount] = useState(0);
  const [debouncedHint, setDebouncedHint] = useState('');
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  const inputRef = useRef(null);

  // Effect 1: Data fetching on mount & when [selectedCity, refreshTick] changes + Abort cleanup
  useEffect(() => {
    if (!selectedCity.trim()) return undefined;

    const controller = new AbortController();
    let isActive = true;

    async function loadWeather() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchWeatherByCity(selectedCity, controller.signal);
        if (!isActive) return;
        setWeather(data);
        setFetchCount((c) => c + 1);
        setCountdown(60);
      } catch (err) {
        if (err.name === 'AbortError' || !isActive) return;
        setWeather(null);
        setError(
          err.code === 'NOT_FOUND'
            ? `City not found: "${selectedCity}"`
            : 'Unable to fetch data. Please verify your internet connection.'
        );
      } finally {
        if (isActive) setLoading(false);
      }
    }

    loadWeather();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [selectedCity, refreshTick]);

  // Effect 2: Conditional auto-refresh every 60 seconds with clearInterval cleanup
  useEffect(() => {
    if (!autoRefresh || !selectedCity) return undefined;

    const intervalId = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setRefreshTick((t) => t + 1);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [autoRefresh, selectedCity]);

  // Effect 3: Debounced typing hint using setTimeout + clearTimeout cleanup
  useEffect(() => {
    const trimmed = inputValue.trim();
    if (!trimmed || trimmed.toLowerCase() === selectedCity.toLowerCase()) {
      setDebouncedHint('');
      return undefined;
    }

    const timerId = setTimeout(() => {
      setDebouncedHint(`Press Enter or click "Get Weather" to load live data for "${trimmed}".`);
    }, 450);

    return () => clearTimeout(timerId);
  }, [inputValue, selectedCity]);

  // Effect 4: Window resize & keypress listeners with removeEventListener cleanup
  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Effect 5: Sync document title when live weather data updates
  useEffect(() => {
    if (!weather) {
      document.title = 'Weather Information Dashboard | Kumar Neelabh';
      return;
    }
    const temp =
      unit === 'F'
        ? `${Math.round((weather.tempC * 9) / 5 + 32)}°F`
        : `${Math.round(weather.tempC)}°C`;
    document.title = `${weather.city} ${temp} | Weather Dashboard`;
  }, [weather, unit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) {
      setError('Please enter a city name.');
      return;
    }
    if (cleaned.toLowerCase() === selectedCity.toLowerCase()) {
      setRefreshTick((t) => t + 1);
    } else {
      setSelectedCity(cleaned);
    }
    setDebouncedHint('');
  };

  const handleQuickSelect = (city) => {
    setInputValue(city);
    if (city.toLowerCase() === selectedCity.toLowerCase()) {
      setRefreshTick((t) => t + 1);
    } else {
      setSelectedCity(city);
    }
  };

  return (
    <div className="dashboard-shell">
      <main className="dashboard">
        <header className="dash-header">
          <span className="eyebrow">useEffect &amp; Side-Effect Management</span>
          <h1>Weather Information Dashboard</h1>
          <p>
            Live API weather tracking with AbortController cleanup, dependency arrays, debounced hints, and 60s auto-refresh.
          </p>
        </header>

        <SearchCity
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSubmit={handleSubmit}
          onQuickSelect={handleQuickSelect}
          unit={unit}
          onToggleUnit={() => setUnit((u) => (u === 'C' ? 'F' : 'C'))}
          autoRefresh={autoRefresh}
          onToggleAutoRefresh={() => setAutoRefresh((v) => !v)}
          debouncedHint={debouncedHint}
          inputRef={inputRef}
        />

        <WeatherCard
          weather={weather}
          loading={loading}
          error={error}
          unit={unit}
          onRetry={() => setRefreshTick((t) => t + 1)}
        />

        <EffectStatusBar
          selectedCity={selectedCity}
          viewportWidth={viewportWidth}
          autoRefresh={autoRefresh}
          countdown={countdown}
          fetchCount={fetchCount}
        />

        <footer className="dash-footer">
          Tutedude React.js Assignment 3 &bull; Kumar Neelabh
        </footer>
      </main>
    </div>
  );
}
