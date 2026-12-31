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
          <span className="site-title">Mario&apos;s Pizza</span>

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
        <div className="footer-inner">Mario&apos;s Pizza &middot; React Assignment 6</div>
      </footer>
    </div>
  );
}
