import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function MythBuster({ perspective }) {
  const isU35 = perspective === 'u35';
  const [activeIndex, setActiveIndex] = useState(0);

  const myths = [
    {
      num: 1,
      icon: "🛸",
      title: "„Die Superreichen wandern alle aus!“",
      lobby: "„Sobald die Abgabe kommt, verlagern Milliardäre ihren Wohnsitz in die Schweiz oder nach Monaco, und Deutschland verliert Steuereinnahmen.“",
      reality: "Dank § 8 (Ausweichschutz): Wer ins Ausland wegzieht, bleibt 10 Jahre nachgelagert in Deutschland abgabepflichtig. Zudem sind die meisten Milliarden an inländische Firmen oder Immobilien gebunden, die physisch nicht exportiert werden können."
    },
    {
      num: 2,
      icon: "🏭",
      title: "„Das zerstört unseren Mittelstand!“",
      lobby: "„Unternehmer müssen Maschinen verkaufen, um die Abgabe zu bezahlen. Das vernichtet Arbeitsplätze im Mittelstand.“",
      reality: "Dank § 5 (Verschonungsregeln): Aktives Betriebsvermögen ist bis 25 Millionen Euro komplett befreit. Darüber hinaus greift eine strenge Verschonungsprüfung: Die Substanz wird nur belastet, wenn dies die Eigenkapitalquote nicht gefährdet."
    },
    {
      num: 3,
      icon: "📑",
      title: "„Der Erhebungsaufwand frisst alles auf!“",
      lobby: "„Die Bewertung von Immobilien und Firmenanteilen erzeugt ein bürokratisches Monster für die Finanzämter.“",
      reality: "Dank digitaler AVM-Modelle: Die Bewertung erfolgt über ein Zentrales Digitales Vermögensregister (ZDVR) und KI-gestützte Bewertungsverfahren (Automated Valuation Models). Das macht manuelle Schätzungen weitgehend überflüssig."
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % myths.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + myths.length) % myths.length);
  };

  const trackStyle = {
    transform: `translateX(${activeIndex * -33.333}%)`,
    display: 'flex',
    width: '300%',
    transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
  };

  return (
    <section className="myths-section" id="myths">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            {isU35 ? 'Lobby-Mythen debunked.' : 'Fakten gegen Lobby-Mythen'}
          </h2>
          <p className="section-subtitle">
            {isU35 
              ? 'Wir räumen auf mit dem Bullshit. Warum Kapitalflucht ein Märchen ist und der Mittelstand profitiert.'
              : 'Wie die üblichen Abwehr-Argumente der Superreichen der wissenschaftlichen Realität widersprechen.'
            }
          </p>
        </div>

        <div className="myths-carousel-container">
          <div className="myths-track-wrapper">
            <div style={trackStyle}>
              {myths.map((myth, i) => (
                <div className="myth-card glass-card" key={i}>
                  <div className="myth-icon">{myth.icon}</div>
                  <div className="myth-header">
                    <span className="myth-tag">Mythos {myth.num}</span>
                    <h4>{myth.title}</h4>
                  </div>
                  <div className="myth-comparison">
                    <div className="comp-box lobby-argument">
                      <h5>Lobby-Narrativ</h5>
                      <p>{myth.lobby}</p>
                    </div>
                    <div className="comp-box reality-fact">
                      <h5>Die Fairshare-Realität</h5>
                      <p>
                        <strong>{myth.reality.split(':')[0]}:</strong>
                        {myth.reality.split(':')[1]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="carousel-nav">
            <button 
              className="carousel-btn btn-prev" 
              onClick={handlePrev} 
              aria-label="Vorheriger Mythos"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="carousel-indicators">
              {myths.map((_, i) => (
                <span 
                  key={i}
                  className={`indicator ${activeIndex === i ? 'active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                ></span>
              ))}
            </div>
            <button 
              className="carousel-btn btn-next" 
              onClick={handleNext} 
              aria-label="Nächster Mythos"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
