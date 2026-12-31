export default function MovieCard({ movie, isFavourite, onToggleFavourite }) {
  return (
    <article className="card movie-card">
      <div className="movie-top">
        <h3 className="movie-title">
          {movie.title} <span className="movie-year">({movie.year})</span>
        </h3>
        <span className="movie-rating">★ {movie.rating.toFixed(1)}</span>
      </div>

      <p className="movie-meta">
        {movie.genre} &middot; {movie.director} &middot; {movie.duration}
      </p>

      <p className="movie-synopsis">{movie.synopsis}</p>

      <div className="movie-footer">
        <button
          type="button"
          className={`btn btn-sm btn-fav ${isFavourite ? 'is-fav' : ''}`}
          onClick={() => onToggleFavourite(movie.id)}
        >
          {isFavourite ? '★ Favourited' : '☆ Favourite'}
        </button>
      </div>
    </article>
  );
}
