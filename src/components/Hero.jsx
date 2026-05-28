import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero({ perspective }) {
  const containerRef = useRef(null);
  const isU35 = perspective === 'u35';

  // GSAP Entrance Animations
  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.campaign-badge', { opacity: 0, y: -20, duration: 0.6, ease: 'power3.out' });
    tl.from('.title-morph-1, .title-morph-2', { 
      opacity: 0, 
      y: 30, 
      duration: 0.8, 
      ease: 'power3.out', 
      stagger: 0.15 
    }, '-=0.3');
    tl.from('.hero-description', { opacity: 0, y: 15, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    tl.from('.hero-buttons', { opacity: 0, y: 15, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    tl.from('.hero-social-card', { opacity: 0, x: 40, duration: 1.0, ease: 'power3.out' }, '-=0.8');
    
    // Smooth infinite floating card loop
    gsap.to('.hero-social-card', {
      y: -8,
      duration: 4,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1
    });
  }, { scope: containerRef });

  return (
    <section className="hero-section" id="hero" ref={containerRef}>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="campaign-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">
              {isU35 ? 'Milliardäre zur Kasse bitten' : 'Strategiekonzept für Deutschland'}
            </span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-morph-1 title-line-1">
              {isU35 ? 'EAT THE GAP:' : 'Höchstvermögen aktivieren.'}
            </span>
            <span className="title-morph-2 title-line-2 text-gradient">
              {isU35 ? 'ZIAG JETZT!' : 'Zukunft investieren.'}
            </span>
          </h1>
          
          <p className="hero-description">
            {isU35 
              ? '40% des Vermögens liegen beim reichsten 1%. Die andere Hälfte hat nichts. ZIAG holt sich die Kohle für Schulen, Züge und Klimaschutz – direkt bei den obersten 0,5%. Null Prozent Risiko für die Mittelschicht.'
              : 'Ein zukunftsweisender Gesetzentwurf zur Erhebung einer progressiven Abgabe auf Vermögen ab 10 Millionen Euro. 100% verfassungskonform, digitalisiert und zweckgebunden für Infrastruktur, Schulen und Klimaschutz.'
            }
          </p>
          
          <div className="hero-buttons">
            <a href="#calculator" className="btn btn-primary hero-btn-main">
              {isU35 ? 'Check dein Erbe / Vermögen' : 'Vermögens-Rechner starten'}
            </a>
            <a href="#law" className="btn btn-secondary">
              {isU35 ? 'Das Gesetz im Detail' : 'Gesetzentwurf lesen'}
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          {/* Glassmorphic Social Media Campaign Widget Card */}
          <div className="glass-card hero-social-card">
            <div className="card-header-social">
              <span className="card-subtitle-social">
                {isU35 ? '🔥 MACH DRUCK' : '📢 KAMPAGNEN-NETZWERKE'}
              </span>
              <h3>
                {isU35 ? 'Folge fairshare.club' : 'Die Initiative in den sozialen Medien'}
              </h3>
            </div>
            
            <p className="social-card-desc">
              {isU35
                ? 'Wir mobilisieren die Generation Z. Sei dabei, teile unsere Fakten und entlarve die Mythen der Superreichen.'
                : 'Folgen Sie unseren offiziellen Kanälen für regelmäßige Updates, wissenschaftliche Einblicke und Kampagnen-News.'
              }
            </p>
            
            <div className="hero-social-buttons">
              <a 
                href="https://www.tiktok.com/@fairshare.club" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hero-social-btn btn-tiktok-large"
              >
                <div className="btn-icon">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a73.2,73.2,0,1,0,57.56,71.18V0h90.75a108.31,108.31,0,0,0,10.85,52.62,112.57,112.57,0,0,0,76.59,57.7V209.91Z" />
                  </svg>
                </div>
                <div className="btn-label">
                  <span className="btn-title">TikTok</span>
                  <span className="btn-handle">@fairshare.club</span>
                </div>
              </a>
              
              <a 
                href="https://www.instagram.com/fairshare.club" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hero-social-btn btn-instagram-large"
              >
                <div className="btn-icon">
                  <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <div className="btn-label">
                  <span className="btn-title">Instagram</span>
                  <span className="btn-handle">@fairshare.club</span>
                </div>
              </a>
            </div>

            <div className="social-stats-bar border-top mt-4 pt-3">
              <div className="social-stat-item">
                <span className="stat-num text-gradient">100k+</span>
                <span className="stat-lbl">Follower</span>
              </div>
              <div className="social-stat-item">
                <span className="stat-num text-gradient">2.5M</span>
                <span className="stat-lbl">Likes</span>
              </div>
              <div className="social-stat-item">
                <span className="stat-num text-gradient">U35</span>
                <span className="stat-lbl">Community</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
