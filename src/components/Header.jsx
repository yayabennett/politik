import React from 'react';
import { Instagram } from 'lucide-react';

export default function Header({ perspective, togglePerspective }) {
  const isU35 = perspective === 'u35';

  return (
    <header className="main-header">
      <div className="container header-container">
        <a href="#" className="logo" id="logo-ziag">
          <span className="logo-accent">ZI</span>AG
        </a>
        
        <nav className="nav-menu" aria-label="Hauptnavigation">
          <ul>
            <li><a href="#problem" className="nav-link">Hintergrund</a></li>
            <li><a href="#budget" className="nav-link">Zukunftsfonds</a></li>
            <li><a href="#calculator" className="nav-link">Rechner</a></li>
            <li><a href="#law" className="nav-link">Gesetz</a></li>
            <li><a href="#myths" class="nav-link">Faktencheck</a></li>
          </ul>
        </nav>
        
        <div className="nav-actions">
          {/* Social Links */}
          <div className="header-socials">
            <a 
              href="https://www.instagram.com/fairshare.club" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-link" 
              aria-label="Folge uns auf Instagram"
            >
              <Instagram size={18} />
            </a>
            <a 
              href="https://www.tiktok.com/@fairshare.club" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-link" 
              aria-label="Folge uns auf TikTok"
            >
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a73.2,73.2,0,1,0,57.56,71.18V0h90.75a108.31,108.31,0,0,0,10.85,52.62,112.57,112.57,0,0,0,76.59,57.7V209.91Z" />
              </svg>
            </a>
          </div>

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
