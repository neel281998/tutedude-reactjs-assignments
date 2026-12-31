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
      <button
        type="button"
        className={`btn btn-like ${likedByMe ? 'is-liked' : ''}`}
        onClick={onLike}
      >
        {likedByMe ? '♥' : '♡'} Like ({likes})
      </button>

      <button type="button" className="btn" onClick={onCyclePhoto}>
        Next Photo
      </button>

      <button type="button" className="btn" onClick={onToggleTheme}>
        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
      </button>

      <button type="button" className="btn btn-primary" onClick={onShowAlert}>
        Show Alert
      </button>

      <button
        type="button"
        className="btn btn-subtle"
        onClick={onNativeAlert}
        title="Opens a native browser alert dialog"
      >
        Browser Alert
      </button>
    </div>
  );
}
