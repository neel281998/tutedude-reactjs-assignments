import { useState, useMemo } from 'react';
import { MOVIES } from '../../data/movies.js';
import SearchBar from './SearchBar.jsx';
import MovieCard from './MovieCard.jsx';
import FavouriteMovies from './FavouriteMovies.jsx';

export default function MovieExplorer() {
  const [query, setQuery] = useState('');
  const [favouriteIds, setFavouriteIds] = useState([1, 4]);
  const [browseAll, setBrowseAll] = useState(false);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredMovies = useMemo(() => {
    if (!trimmedQuery) return browseAll ? MOVIES : [];
    return MOVIES.filter(
      (movie) =>
        movie.title.toLowerCase().includes(trimmedQuery) ||
        movie.genre.toLowerCase().includes(trimmedQuery) ||
        movie.director.toLowerCase().includes(trimmedQuery)
    );
  }, [trimmedQuery, browseAll]);

  const favouriteMovies = useMemo(
    () => MOVIES.filter((movie) => favouriteIds.includes(movie.id)),
    [favouriteIds]
  );

  const handleToggleFavourite = (id) => {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setQuery('');
    setBrowseAll(false);
  };

  return (
    <section className="movies-section" aria-label="Movie Database Explorer">
      <div className="section-intro">
        <span className="pill-tag">Part B • Search, Filter &amp; Conditional UI</span>
        <h1>Movie Explorer</h1>
        <p>Search our local catalog of {MOVIES.length} curated films and save your favourites.</p>
      </div>

      <SearchBar
        query={query}
        onChange={(val) => {
          setQuery(val);
          if (val.trim()) setBrowseAll(false);
        }}
        onReset={handleReset}
        onQuickPick={(genre) => {
          setQuery(genre);
          setBrowseAll(false);
        }}
      />

      <div className="movies-layout">
        <div className="movies-main">
          {/* Conditional Rendering: 3 Explicit States */}
          {!trimmedQuery && !browseAll ? (
            <div className="state-box">
              <div className="state-icon" aria-hidden="true">🎬</div>
              <h3>Start typing to discover movies</h3>
              <p>Enter a movie title, genre (e.g., Sci-Fi, Drama), or director above to filter the catalog.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setBrowseAll(true)}
              >
                Browse All {MOVIES.length} Movies
              </button>
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="state-box state-empty">
              <div className="state-icon" aria-hidden="true">🔍</div>
              <h3>No matching movies found</h3>
              <p>
                Nothing matched <strong>&ldquo;{query}&rdquo;</strong>. Try another keyword or reset your search.
              </p>
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                Reset Search
              </button>
            </div>
          ) : (
            <>
              <div className="results-header">
                <span className="results-count">
                  Showing <strong>{filteredMovies.length}</strong>{' '}
                  {filteredMovies.length === 1 ? 'movie' : 'movies'}
                  {trimmedQuery ? ` for "${query.trim()}"` : ' (Full Catalog)'}
                </span>
                {browseAll && !trimmedQuery && (
                  <button type="button" className="btn btn-ghost" onClick={handleReset}>
                    Hide Catalog
                  </button>
                )}
              </div>
              <div className="movie-grid">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    isFavourite={favouriteIds.includes(movie.id)}
                    onToggleFavourite={handleToggleFavourite}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <FavouriteMovies
          favourites={favouriteMovies}
          onToggleFavourite={handleToggleFavourite}
          onClearAll={() => setFavouriteIds([])}
        />
      </div>
    </section>
  );
}
