import React, { useState, useEffect } from 'react';

const Analytics = ({ hasConsent }) => {
  const [browserData, setBrowserData] = useState({ agent: '', language: '', platform: '' });
  const [location, setLocation] = useState({ lat: null, lon: null, error: null, loading: true });

  useEffect(() => {
    // Blokada interakcji z API, jeśli nie ma zgody
    if (!hasConsent) return;

    // Pobieranie danych przeglądarki
    setBrowserData({
      agent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform
    });

    // Pobieranie geolokalizacji
    if (!navigator.geolocation) {
      setLocation(prev => ({ ...prev, error: "Brak wsparcia geolokalizacji.", loading: false }));
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude.toFixed(4),
            lon: pos.coords.longitude.toFixed(4),
            error: null,
            loading: false
          });
        },
        (err) => {
          setLocation(prev => ({ ...prev, error: "Lokalizacja zablokowana lub niedostępna.", loading: false }));
        }
      );
    }
  }, [hasConsent]); // Uruchom ponownie, gdy hasConsent zmieni się na true

  if (!hasConsent) {
    return (
      <div className="analytics-container locked">
        <div className="locked-overlay">
          <p>Zaakceptuj politykę cookies, aby odblokować moduł analityczny.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-container">
      <div className="analytics-section">
        <h3>Środowisko</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="label">Agent:</span>
            <span className="value">{browserData.agent.split(' ').slice(-1)}</span>
          </div>
          <div className="info-item">
            <span className="label">Język:</span>
            <span className="value">{browserData.language}</span>
          </div>
        </div>
      </div>

      <div className="analytics-section">
        <h3>Twoja Lokalizacja</h3>
        <div className="info-grid">
          {location.loading ? (
            <p className="status-msg">Ładowanie...</p>
          ) : location.error ? (
            <p className="error-msg">{location.error}</p>
          ) : (
            <>
              <div className="info-item"><span className="label">Lat:</span><span className="value">{location.lat}</span></div>
              <div className="info-item"><span className="label">Lon:</span><span className="value">{location.lon}</span></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;