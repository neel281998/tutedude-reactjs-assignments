function WeatherIcon({ type }) {
  if (type === 'sun') {
    return (
      <svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">
        <circle cx="32" cy="32" r="14" fill="#fbbf24" />
        <g stroke="#f59e0b" strokeWidth="4" strokeLinecap="round">
          <line x1="32" y1="6" x2="32" y2="12" />
          <line x1="32" y1="52" x2="32" y2="58" />
          <line x1="6" y1="32" x2="12" y2="32" />
          <line x1="52" y1="32" x2="58" y2="32" />
          <line x1="13.6" y1="13.6" x2="17.8" y2="17.8" />
          <line x1="46.2" y1="46.2" x2="50.4" y2="50.4" />
          <line x1="50.4" y1="13.6" x2="46.2" y2="17.8" />
          <line x1="17.8" y1="46.2" x2="13.6" y2="50.4" />
        </g>
      </svg>
    );
  }
  if (type === 'rain') {
    return (
      <svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">
        <path d="M18 38h28a10 10 0 0 0 0-20 14 14 0 0 0-27-3 9 9 0 0 0-1 23z" fill="#94a3b8" />
        <g stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round">
          <line x1="22" y1="44" x2="19" y2="54" />
          <line x1="32" y1="44" x2="29" y2="54" />
          <line x1="42" y1="44" x2="39" y2="54" />
        </g>
      </svg>
    );
  }
  if (type === 'storm') {
    return (
      <svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">
        <path d="M18 36h28a10 10 0 0 0 0-20 14 14 0 0 0-27-3 9 9 0 0 0-1 23z" fill="#64748b" />
        <polygon points="34,36 24,50 32,50 29,60 41,45 33,45" fill="#facc15" />
      </svg>
    );
  }
  if (type === 'partly') {
    return (
      <svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">
        <circle cx="25" cy="24" r="10" fill="#fbbf24" />
        <path d="M22 44h26a9 9 0 0 0 0-18 12 12 0 0 0-23-2 8 8 0 0 0-3 20z" fill="#e2e8f0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">
      <path d="M18 42h28a10 10 0 0 0 0-20 14 14 0 0 0-27-3 9 9 0 0 0-1 23z" fill="#cbd5e1" />
    </svg>
  );
}

function formatTemp(tempC, unit) {
  if (unit === 'F') return `${Math.round((tempC * 9) / 5 + 32)}°F`;
  return `${Math.round(tempC)}°C`;
}

export default function WeatherCard({ weather, loading, error, unit, onRetry }) {
  if (loading) {
    return (
      <section className="weather-card state-card" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <h2>Loading weather data...</h2>
        <p>Fetching latest atmospheric metrics with abort-safe useEffect.</p>
        <div className="metrics-grid placeholder-grid">
          {['Temperature', 'Condition', 'Humidity', 'Wind Speed'].map((lbl) => (
            <div key={lbl} className="metric-box">
              <span className="metric-label">{lbl}</span>
              <span className="metric-value">--</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="weather-card state-card error-card" role="alert">
        <div className="error-emoji" aria-hidden="true">⚠️</div>
        <h2>{error}</h2>
        <p>Please check the city spelling or try one of the popular city buttons above.</p>
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Retry Fetch
        </button>
      </section>
    );
  }

  if (!weather) {
    return (
      <section className="weather-card state-card">
        <h2>Weather Information</h2>
        <p>Enter a city name to view live weather details.</p>
        <div className="metrics-grid">
          {['Temperature', 'Condition', 'Humidity', 'Wind Speed'].map((lbl) => (
            <div key={lbl} className="metric-box">
              <span className="metric-label">{lbl}</span>
              <span className="metric-value">--</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="weather-card" aria-label={`Current weather in ${weather.city}`}>
      <div className="weather-hero">
        <div>
          <span className="provider-tag">{weather.provider}</span>
          <h2 className="city-heading">
            {weather.city}
            {weather.country ? `, ${weather.country}` : ''}
          </h2>
          <p className="condition-text">{weather.condition}</p>
          <p className="updated-text">Last updated at {weather.updatedAt}</p>
        </div>

        <div className="temp-block">
          <WeatherIcon type={weather.iconType} />
          <div className="temp-main">{formatTemp(weather.tempC, unit)}</div>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-box">
          <span className="metric-label">Feels Like</span>
          <span className="metric-value">{formatTemp(weather.feelsLikeC, unit)}</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{weather.humidity}%</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Wind Speed</span>
          <span className="metric-value">{weather.windKmh} km/h</span>
        </div>
        <div className="metric-box">
          <span className="metric-label">Pressure</span>
          <span className="metric-value">{weather.pressure} hPa</span>
        </div>
      </div>
    </section>
  );
}
