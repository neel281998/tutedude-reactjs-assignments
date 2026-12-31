export default function FavouriteMovies({ favourites, onToggleFavourite, onClearAll }) {
  return (
    <aside className="card fav-panel" aria-label="Favourite Movies">
      <div className="fav-header">
        <div>
          <h2 className="section-heading">Favourite Movies</h2>
          <p className="muted-sm">
            {favourites.length === 0
              ? 'None saved yet.'
              : `${favourites.length} saved`}
          </p>
        </div>
        {favourites.length > 0 && (
          <button type="button" className="link-btn" onClick={onClearAll}>
            Clear all
          </button>
        )}
      </div>

      {favourites.length > 0 ? (
        <ul className="fav-list">
          {favourites.map((movie) => (
            <li key={movie.id} className="fav-item">
              <div className="fav-info">
                <strong>{movie.title}</strong>
                <span>
                  {movie.year} &middot; {movie.genre}
                </span>
              </div>
              <button
                type="button"
                className="link-btn danger"
                onClick={() => onToggleFavourite(movie.id)}
                aria-label={`Remove ${movie.title} from favourites`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="fav-empty">
          Click Favourite on any movie to keep it in this list.
        </p>
      )}
    </aside>
  );
}
