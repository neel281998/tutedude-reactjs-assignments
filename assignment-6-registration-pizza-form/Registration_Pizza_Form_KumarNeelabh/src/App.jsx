import { useState } from 'react';
import RegistrationForm from './components/RegistrationForm.jsx';
import PizzaOrderForm from './components/PizzaOrderForm.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('registration');
  const [registeredUser, setRegisteredUser] = useState(null);

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-dot">M</span>
            <div>
              <strong>Mario&apos;s Pizza &amp; Registration</strong>
              <small>React Forms &amp; Validation &bull; Kumar Neelabh</small>
            </div>
          </div>

          <nav className="tabs" role="tablist" aria-label="Form Modules">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'registration'}
              className={`tab-btn ${activeTab === 'registration' ? 'active' : ''}`}
              onClick={() => setActiveTab('registration')}
            >
              User Registration
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pizza'}
              className={`tab-btn ${activeTab === 'pizza' ? 'active' : ''}`}
              onClick={() => setActiveTab('pizza')}
            >
              Mario&apos;s Pizza Order
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        {activeTab === 'registration' ? (
          <RegistrationForm
            onRegistered={setRegisteredUser}
            onGoToPizza={() => setActiveTab('pizza')}
          />
        ) : (
          <PizzaOrderForm registeredUser={registeredUser} />
        )}
      </main>

      <footer className="footer">
        Tutedude React.js Assignment 6 &bull; Plain React 18 &amp; CSS
      </footer>
    </div>
  );
}
