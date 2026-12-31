const QUICK_GENRES = ['Sci-Fi', 'Action', 'Animation', 'Drama', 'Thriller'];

export default function SearchBar({ query, onChange, onReset, onQuickPick }) {
  return (
    <div className="search-wrapper">
      <div className="search-bar">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search movies by title, genre, or director..."
          aria-label="Search movies"
          className="search-input"
        />
        {query && (
          <button type="button" className="btn btn-reset" onClick={onReset}>
            Reset
          </button>
        )}
      </div>

      <div className="quick-chips">
        <span className="quick-label">Try:</span>
        {QUICK_GENRES.map((genre) => (
          <button
            key={genre}
            type="button"
            className={`chip ${query.toLowerCase() === genre.toLowerCase() ? 'active' : ''}`}
            onClick={() => onQuickPick(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}
