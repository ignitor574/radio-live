import React, { useState, useEffect } from 'react';
import RadioPlayer from './RadioPlayer';
import Analytics from './Analytics';
import CookieBanner from './CookieBanner';
import './App.css';

function App() {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    // Sprawdź czy zgoda została już wcześniej zapisana
    const consent = localStorage.getItem('radio-cookie-consent');
    if (consent === 'true') {
      setHasConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('radio-cookie-consent', 'true');
    setHasConsent(true);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo-container">
          <div className="logo-icon"><span>RL</span></div>
          <h1>Radio Live</h1>
        </div>
      </header>

      <main className="main-content">
        <RadioPlayer />
        <Analytics hasConsent={hasConsent} />
      </main>

      {!hasConsent && <CookieBanner onAccept={handleAccept} />}

      <footer className="footer">
        <p>&copy; 2026 Radio Live. Wszelkie prawa zastrzeżone.</p>
      </footer>
    </div>
  );
}

export default App;