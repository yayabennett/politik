import React from 'react';

export default function Header() {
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
            <li><a href="#team" className="nav-link">Team</a></li>
          </ul>
        </nav>
        
        <div className="nav-actions">
          <a href="#petition" className="btn btn-primary nav-cta">Mitzeichnen</a>
        </div>
      </div>
    </header>
  );
}
