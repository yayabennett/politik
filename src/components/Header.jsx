import React from 'react';

export default function Header({ perspective, togglePerspective }) {
  const isU35 = perspective === 'u35';

  return (
    <header className="main-header">
      <div className="container header-container">
        <a href="#" className="logo" id="logo-fairshare">
          <span className="logo-accent">Fairshare</span>.club
        </a>
        
        <nav className="nav-menu" aria-label="Hauptnavigation">
          <ul>
            <li><a href="#problem" className="nav-link">Hintergrund</a></li>
            <li><a href="#budget" className="nav-link">Zukunftsfonds</a></li>
            <li><a href="#calculator" className="nav-link">Rechner</a></li>
            <li><a href="#law" className="nav-link">Gesetz</a></li>
            <li><a href="#myths" className="nav-link">Faktencheck</a></li>
          </ul>
        </nav>
        
        <div className="nav-actions">
          {/* Mode Toggle */}
          <div className="perspective-toggle-container">
            <span className="toggle-label toggle-label-stability">
              Stabilität & Zukunft
            </span>
            <button 
              className="perspective-switch-btn" 
              id="perspective-switch" 
              aria-label="Perspektive wechseln" 
              role="switch" 
              aria-checked={perspective === 'u35'}
              onClick={togglePerspective}
            >
              <span className="switch-knob"></span>
            </button>
            <span className="toggle-label toggle-label-brat">
              Gerechtigkeit & Action
            </span>
          </div>
          <a href="#petition" className="btn btn-primary nav-cta">Mitzeichnen</a>
        </div>
      </div>
    </header>
  );
}
