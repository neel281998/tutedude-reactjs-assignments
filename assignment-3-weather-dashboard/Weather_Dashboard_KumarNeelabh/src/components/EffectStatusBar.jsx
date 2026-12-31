export default function EffectStatusBar({
  selectedCity,
  viewportWidth,
  autoRefresh,
  countdown,
  fetchCount,
}) {
  return (
    <aside className="effect-bar" aria-label="useEffect Lifecycle Status">
      <div className="effect-item">
        <span>Active Dependency</span>
        <strong>city = &ldquo;{selectedCity}&rdquo;</strong>
      </div>
      <div className="effect-item">
        <span>API Fetches</span>
        <strong>{fetchCount}</strong>
      </div>
      <div className="effect-item">
        <span>Auto-Refresh Timer</span>
        <strong>{autoRefresh ? `Next in ${countdown}s` : 'Paused'}</strong>
      </div>
      <div className="effect-item">
        <span>Resize Listener</span>
        <strong>{viewportWidth}px</strong>
      </div>
    </aside>
  );
}
