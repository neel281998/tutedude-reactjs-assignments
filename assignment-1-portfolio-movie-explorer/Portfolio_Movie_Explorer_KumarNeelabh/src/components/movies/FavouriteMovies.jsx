export default function FavouriteMovies({ favourites, onToggleFavourite, onClearAll }) {
  return (
    <aside className="favourites-panel" aria-label="Favourite Movies">
      <div className="favourites-header">
        <div>
          <h2>Favourite Movies</h2>
          <p className="muted-text">
            {favourites.length === 0
              ? 'No favourites marked yet.'
              : `${favourites.length} movie${favourites.length === 1 ? '' : 's'} saved to your list.`}
          </p>
        </div>
        {favourites.length > 0 && (
          <button type="button" className="btn btn-ghost" onClick={onClearAll}>
            Clear All
          </button>
        )}
      </div>

      {favourites.length > 0 ? (
        <ul className="fav-list">
          {favourites.map((movie) => (
            <li key={movie.id} className="fav-item">
              <div className="fav-badge" style={{ background: `linear-gradient(135deg, ${movie.c1}, ${movie.c2})` }}>
                ★ {movie.rating.toFixed(1)}
              </div>
              <div className="fav-info">
                <strong>{movie.title}</strong>
                <span>
                  {movie.year} &bull; {movie.genre}
                </span>
              </div>
              <button
                type="button"
                className="fav-remove"
                onClick={() => onToggleFavourite(movie.id)}
                aria-label={`Remove ${movie.title} from favourites`}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="fav-empty">
          Click <strong>Add to Favourites</strong> on any movie card to pin it here.
        </div>
      )}
    </aside>
  );
}
