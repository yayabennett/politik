import React from 'react';

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3><span className="logo-accent">Fairshare</span>.club</h3>
          <p>Eine Initiative für soziale Kohäsion, nachhaltige Infrastruktur und faire Zukunftsfinanzierung in der Bundesrepublik Deutschland.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Rechtliches</h4>
            <ul>
              <li><a href="#">Impressum</a></li>
              <li><a href="#">Datenschutz</a></li>
              <li><a href="#">Kontakt</a></li>
            </ul>
          </div>
          <div>
            <h4>Quellen</h4>
            <ul>
              <li><a href="https://www.diw.de" target="_blank" rel="noopener noreferrer">DIW Vermögensstudie</a></li>
              <li><a href="https://www.bundesverfassungsgericht.de" target="_blank" rel="noopener noreferrer">Urteil 1995 (BVerfG)</a></li>
              <li><a href="https://www.bundesrechnungshof.de" target="_blank" rel="noopener noreferrer">Berichte Infrastruktur</a></li>
            </ul>
          </div>
          <div>
            <h4>Social Media</h4>
            <ul>
              <li><a href="https://www.tiktok.com/@fairshare.club" target="_blank" rel="noopener noreferrer">TikTok</a></li>
              <li><a href="https://www.instagram.com/fairshare.club" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p>&copy; 2026 Fairshare.club. Alle Rechte vorbehalten. Gestaltet für eine gerechte und moderne Zukunft.</p>
      </div>
    </footer>
  );
}
