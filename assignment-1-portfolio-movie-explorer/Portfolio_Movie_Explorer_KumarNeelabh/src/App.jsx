import { useState, useEffect } from 'react';
import PortfolioCard from './components/portfolio/PortfolioCard.jsx';
import MovieExplorer from './components/movies/MovieExplorer.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark">R</span>
            <div>
              <strong>React Essentials</strong>
              <small>Assignment 1 &bull; Kumar Neelabh</small>
            </div>
          </div>

          <nav className="tab-nav" role="tablist" aria-label="Mini Projects">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'portfolio'}
              className={`tab-btn ${activeTab === 'portfolio' ? 'active' : ''}`}
              onClick={() => setActiveTab('portfolio')}
            >
              Portfolio Card
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'movies'}
              className={`tab-btn ${activeTab === 'movies' ? 'active' : ''}`}
              onClick={() => setActiveTab('movies')}
            >
              Movie Explorer
            </button>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'portfolio' ? (
          <PortfolioCard theme={theme} onToggleTheme={toggleTheme} />
        ) : (
          <MovieExplorer />
        )}
      </main>

      <footer className="footer">
        <p>Tutedude React.js Assignment 1 &bull; Built with Plain React 18 &amp; CSS</p>
      </footer>
    </div>
  );
}
