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
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="site-title">Kumar Neelabh</span>

          <nav className="tabs" role="tablist" aria-label="Projects">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'portfolio'}
              className={`tab ${activeTab === 'portfolio' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('portfolio')}
            >
              Portfolio Card
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'movies'}
              className={`tab ${activeTab === 'movies' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('movies')}
            >
              Movie Explorer
            </button>
          </nav>

          <button
            type="button"
            className="btn btn-subtle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>

      <main className="container">
        {activeTab === 'portfolio' ? (
          <PortfolioCard theme={theme} onToggleTheme={toggleTheme} />
        ) : (
          <MovieExplorer />
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>React Assignment 1 &middot; Portfolio &amp; Movie Explorer</span>
        </div>
      </footer>
    </div>
  );
}
