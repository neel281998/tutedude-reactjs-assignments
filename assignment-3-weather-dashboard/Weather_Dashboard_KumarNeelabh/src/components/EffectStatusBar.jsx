export default function EffectStatusBar({
  selectedCity,
  viewportWidth,
  autoRefresh,
  countdown,
  fetchCount,
}) {
  return (
    <aside className="status-line" aria-label="Dashboard Status">
      <span>City: {selectedCity}</span>
      <span>&middot;</span>
      <span>Fetches: {fetchCount}</span>
      <span>&middot;</span>
      <span>{autoRefresh ? `Next refresh in ${countdown}s` : 'Auto-refresh paused'}</span>
      <span>&middot;</span>
      <span>Viewport: {viewportWidth}px</span>
      <span>&middot;</span>
      <span>Press <code>/</code> to search</span>
    </aside>
  );
}
