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
        </div>
      </div>
    </section>
  );
}
