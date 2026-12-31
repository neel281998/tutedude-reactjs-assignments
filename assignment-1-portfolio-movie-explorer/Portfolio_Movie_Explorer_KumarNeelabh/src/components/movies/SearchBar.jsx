const QUICK_GENRES = ['Sci-Fi', 'Action', 'Animation', 'Drama', 'Thriller'];

export default function SearchBar({ query, onChange, onReset, onQuickPick }) {
  return (
    <div className="search-area">
      <div className="search-row">
        <input
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search movies by title, genre, or director..."
          aria-label="Search movies"
          className="search-input"
        />
        {query && (
          <button type="button" className="btn" onClick={onReset}>
            Clear
          </button>
        )}
      </div>

      <div className="genre-filters">
        <span className="filter-label">Genres:</span>
        {QUICK_GENRES.map((genre) => (
          <button
            key={genre}
            type="button"
            className={`filter-link ${query.toLowerCase() === genre.toLowerCase() ? 'is-active' : ''}`}
            onClick={() => onQuickPick(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}
