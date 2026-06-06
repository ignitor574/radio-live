import React, { useState, useRef, useEffect } from 'react';

const STATIONS = [
  { name: 'Antyradio', url: 'http://redir.atmcdn.pl/sc/o2/Eurozet/live/antyradio.livx' },
  { name: 'Radio ZET', url: 'http://r.zetcdn.net/zet/live.mp3' },
  { name: 'RMF FM', url: 'http://ch01.rmfstream.pl/rmf_fm' }
];

const RadioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [selectedUrl, setSelectedUrl] = useState(STATIONS[0].url);
  const [volume, setVolume] = useState(0.5);
  
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(selectedUrl);
    audioRef.current.preload = 'none';
    audioRef.current.volume = volume;

    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleStationChange = (e) => {
    const newUrl = e.target.value;
    setSelectedUrl(newUrl);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = newUrl;
      audioRef.current.load();
      audioRef.current.volume = volume;
      if (isPlaying) audioRef.current.play();
    }
  };

  return (
    <div className="radio-card">
      <h2 className="card-title">Stacja Radiowa</h2>

      <div className="input-group">
        <label>Wybierz kanał</label>
        <select className="modern-select" value={selectedUrl} onChange={handleStationChange}>
          {STATIONS.map((station, index) => (
            <option key={index} value={station.url}>{station.name}</option>
          ))}
        </select>
      </div>

      <div className="controls-wrapper">
        <button className={`play-btn ${isPlaying ? 'playing' : ''}`} onClick={togglePlayPause}>
          {isPlaying ? 'PAUZA' : 'ODTWÓRZ'}
        </button>
      </div>

      <div className="volume-container">
        <div className="volume-info">
          <span>Głośność</span>
          <span>{Math.round(volume * 100)}%</span>
        </div>
        <input 
          type="range" min="0" max="1" step="0.01" 
          value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} 
          className="modern-slider"
        />
      </div>

      <div className="card-footer">
        <p className="footer-date">{currentDateTime.toLocaleDateString()}</p>
        <p className="footer-time">{currentDateTime.toLocaleTimeString()}</p>
      </div>
    </div>
  );
};

export default RadioPlayer;