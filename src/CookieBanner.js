import React from 'react';

const CookieBanner = ({ onAccept }) => {
  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <div className="cookie-icon">🍪</div>
        <div className="cookie-text">
          <h4>Prywatność i Cookies</h4>
          <p>
            Nasza strona korzysta z plików cookies oraz zbiera dane o lokalizacji i urządzeniu, 
            aby zapewnić Ci najlepsze wrażenia z odsłuchu. Klikając "Akceptuję", wyrażasz zgodę 
            na przetwarzanie danych analitycznych.
          </p>
        </div>
        <button className="cookie-btn" onClick={onAccept}>Akceptuję wszystko</button>
      </div>
    </div>
  );
};

export default CookieBanner;