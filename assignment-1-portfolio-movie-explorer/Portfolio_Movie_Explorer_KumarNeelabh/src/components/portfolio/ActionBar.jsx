export default function ActionBar({
  theme,
  onToggleTheme,
  onCyclePhoto,
  onShowAlert,
  onNativeAlert,
  likes,
  likedByMe,
  onLike,
}) {
  return (
    <div className="action-bar">
      <button type="button" className={`btn btn-like ${likedByMe ? 'is-liked' : ''}`} onClick={onLike}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill={likedByMe ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        <span>Like ({likes})</span>
      </button>

      <button type="button" className="btn btn-secondary" onClick={onCyclePhoto}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M23 4v6h-6" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
        <span>Cycle Photo</span>
      </button>

      <button type="button" className="btn btn-secondary" onClick={onToggleTheme}>
        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      </button>

      <button type="button" className="btn btn-primary" onClick={onShowAlert}>
        <span>Show Alert</span>
      </button>

      <button type="button" className="btn btn-ghost" onClick={onNativeAlert} title="Triggers native browser alert dialog">
        <span>Popup Alert</span>
      </button>
    </div>
  );
}
