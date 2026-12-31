export default function MovieCard({ movie, isFavourite, onToggleFavourite }) {
  const posterStyle = {
    background: `linear-gradient(135deg, ${movie.c1}, ${movie.c2})`,
  };

  return (
    <article className="movie-card">
      <div className="movie-poster" style={posterStyle}>
        <span className="poster-year">{movie.year}</span>
        <span className="poster-rating">★ {movie.rating.toFixed(1)}</span>
        <div className="poster-initials">
          {movie.title
            .split(' ')
            .slice(0, 2)
            .map((w) => w[0])
            .join('')
            .toUpperCase()}
        </div>
        <span className="poster-genre">{movie.genre}</span>
      </div>

      <div className="movie-body">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-meta">
          {movie.director} &bull; {movie.duration}
        </p>
        <p className="movie-synopsis">{movie.synopsis}</p>

        <button
          type="button"
          className={`btn btn-fav ${isFavourite ? 'is-fav' : ''}`}
          onClick={() => onToggleFavourite(movie.id)}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={isFavourite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span>{isFavourite ? 'Remove Favourite' : 'Add to Favourites'}</span>
        </button>
      </div>
    </article>
  );
}
