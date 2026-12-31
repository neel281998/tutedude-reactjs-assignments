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
    <section className="movies-wrap" aria-label="Movie Explorer">
      <div className="page-head">
        <h1>Movie Explorer</h1>
        <p>Search {MOVIES.length} movies by title, genre, or director.</p>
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
          {!trimmedQuery && !browseAll ? (
            <div className="empty-state">
              <p className="empty-title">Start typing to search the movie list.</p>
              <p className="muted-sm">
                Try searching for a title like &ldquo;Inception&rdquo;, a director, or pick a genre above.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setBrowseAll(true)}
              >
                Browse all {MOVIES.length} movies
              </button>
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="empty-state">
              <p className="empty-title">No movies match &ldquo;{query.trim()}&rdquo;.</p>
              <p className="muted-sm">Try a different title, genre, or director name.</p>
              <button type="button" className="btn" onClick={handleReset}>
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="results-bar">
                <span className="muted-sm">
                  Showing {filteredMovies.length}{' '}
                  {filteredMovies.length === 1 ? 'result' : 'results'}
                  {trimmedQuery ? ` for "${query.trim()}"` : ''}
                </span>
                {browseAll && !trimmedQuery && (
                  <button type="button" className="link-btn" onClick={handleReset}>
                    Hide list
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
