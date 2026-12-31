const QUICK_CITIES = ['London', 'Bengaluru', 'Tokyo', 'New York', 'Sydney'];

export default function SearchCity({
  inputValue,
  onInputChange,
  onSubmit,
  onQuickSelect,
  unit,
  onToggleUnit,
  autoRefresh,
  onToggleAutoRefresh,
  debouncedHint,
  inputRef,
}) {
  return (
    <section className="search-panel" aria-label="Search City Weather">
      <form className="search-form" onSubmit={onSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Enter city name (press / to focus)..."
          aria-label="City name"
          className="city-input"
        />
        <button type="submit" className="btn btn-primary">
          Get Weather
        </button>
      </form>

      {debouncedHint && <p className="debounce-hint">{debouncedHint}</p>}

      <div className="controls-row">
        <div className="quick-cities">
          <span className="control-label">Popular:</span>
          {QUICK_CITIES.map((city) => (
            <button
              key={city}
              type="button"
              className="city-chip"
              onClick={() => onQuickSelect(city)}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="toggles">
          <button
            type="button"
            className="toggle-pill"
            onClick={onToggleUnit}
            aria-label="Toggle temperature unit"
          >
            Unit: <strong>°{unit}</strong>
          </button>
          <button
            type="button"
            className={`toggle-pill ${autoRefresh ? 'is-on' : ''}`}
            onClick={onToggleAutoRefresh}
          >
            Auto-refresh (60s): <strong>{autoRefresh ? 'ON' : 'OFF'}</strong>
          </button>
        </div>
      </div>
    </section>
  );
}
