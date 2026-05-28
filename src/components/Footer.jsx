import React, { useState } from 'react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState(null);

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
              <li>
                <a href="#impressum" onClick={(e) => { e.preventDefault(); setActiveModal('impressum'); }}>
                  Impressum
                </a>
              </li>
              <li>
                <a href="#datenschutz" onClick={(e) => { e.preventDefault(); setActiveModal('datenschutz'); }}>
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#kontakt" onClick={(e) => { e.preventDefault(); setActiveModal('kontakt'); }}>
                  Kontakt
                </a>
              </li>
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

      {/* Stateful Glassmorphic Modal Overlays */}
      {activeModal && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="glass-card modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Schließen" onClick={() => setActiveModal(null)}>&times;</button>
            
            {activeModal === 'impressum' && (
              <div>
                <h3>Impressum</h3>
                <p><strong>Initiative Fairshare.club</strong></p>
                <p>Vertreten durch: Bennett (Initiative-Leiter)</p>
                <p>E-Mail: <a href="mailto:info@fairshare.club">info@fairshare.club</a></p>
                <p>Sitz: Berlin, Deutschland</p>
                <p>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV: Bennett</p>
                <p><em>Haftungsausschluss: Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.</em></p>
              </div>
            )}
            
            {activeModal === 'datenschutz' && (
              <div>
                <h3>Datenschutz</h3>
                <p><strong>Datenschutzerklärung (Kurzfassung)</strong></p>
                <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Daten (Name, E-Mail-Adresse) werden ausschließlich im Rahmen der freiwilligen Mitzeichnung der Petition erhoben und verarbeitet.</p>
                <p>Es findet keine Weitergabe an Dritte oder kommerzielle Nutzung statt. Sie haben jederzeit das Recht auf Auskunft, Berichtigung oder Löschung Ihrer Daten unter <a href="mailto:info@fairshare.club">info@fairshare.club</a>.</p>
              </div>
            )}
            
            {activeModal === 'kontakt' && (
              <div>
                <h3>Kontakt</h3>
                <p><strong>Initiative Fairshare.club</strong></p>
                <p>Haben Sie Fragen, Feedback oder möchten Sie die Kampagne unterstützen? Wir freuen uns über Ihre E-Mail:</p>
                <p className="contact-email text-center">
                  <a href="mailto:info@fairshare.club">info@fairshare.club</a>
                </p>
                <p>Wir bemühen uns, alle Anfragen innerhalb von 48 Stunden zu beantworten.</p>
              </div>
            )}
            
          </div>
        </div>
      )}
    </footer>
  );
}
