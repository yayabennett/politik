import React, { useState } from 'react';

export default function Petition({ perspective }) {
  const isU35 = perspective === 'u35';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [zip, setZip] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real-world app, this would dispatch the payload to a backend API
    setSubmitted(true);
  };

  return (
    <section className="petition-section" id="petition">
      <div className="container text-center">
        <div className="glass-card cta-card">
          <h2>
            {isU35 ? 'Mach Druck im Bundestag!' : 'Unterstützen Sie die Zukunftsinvestition'}
          </h2>
          <p className="cta-description">
            {isU35 
              ? 'Schreib deinen Abgeordneten auf Insta, teile unsere Grafiken und unterschreibe die digitale Petition. Lass uns den Lobbyisten zeigen, wer die Mehrheit hat.'
              : 'Tragen Sie sich ein, um Teil der Bewegung zu werden. Wir leiten das Wählervotum direkt an die Bundestagsabgeordneten Ihres Wahlkreises weiter.'
            }
          </p>
          
          {!submitted && (
            <form className="cta-form" id="petition-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <input 
                  type="text" 
                  id="cta-name" 
                  placeholder={isU35 ? "Dein Name" : "Ihr Name"} 
                  required 
                  aria-label="Vollständiger Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input 
                  type="email" 
                  id="cta-email" 
                  placeholder={isU35 ? "Deine E-Mail" : "Ihre E-Mail"} 
                  required 
                  aria-label="E-Mail-Adresse"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                  type="text" 
                  id="cta-zip" 
                  placeholder="Postleitzahl" 
                  required 
                  aria-label="Postleitzahl für Wahlkreiszuordnung" 
                  pattern="[0-9]{5}"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-large mt-3">
                {isU35 ? 'Ich bin dabei – ZIAG JETZT!' : 'Petition jetzt mitzeichnen'}
              </button>
            </form>
          )}

          {submitted && (
            <div className="form-feedback" id="petition-success">
              <strong>🎉 Danke für deine Unterstützung!</strong> Gemeinsam machen wir Zukunftsinvestitionen möglich.
            </div>
          )}

          {/* Social Media Integration Box */}
          <div className="social-cta-box border-top mt-4 pt-3">
            <span className="social-cta-badge">
              {isU35 ? '🔥 Folge der Bewegung' : '📢 Offizielle Social-Media-Kanäle'}
            </span>
            <div className="social-buttons-grid mt-3">
              <a 
                href="https://www.tiktok.com/@fairshare.club" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn btn-tiktok"
              >
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="16" width="16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a73.2,73.2,0,1,0,57.56,71.18V0h90.75a108.31,108.31,0,0,0,10.85,52.62,112.57,112.57,0,0,0,76.59,57.7V209.91Z" />
                </svg>
                <span>@fairshare.club <small>auf TikTok</small></span>
              </a>
              <a 
                href="https://www.instagram.com/fairshare.club" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn btn-instagram"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="16" width="16" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <span>@fairshare.club <small>auf Instagram</small></span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
