import React from 'react';
import { Award, Compass, Briefcase, GraduationCap, Quote, TrendingUp } from 'lucide-react';

export default function Team() {
  return (
    <section className="team-section" id="team">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="badge">Das Team hinter der Bewegung</span>
          <h2 className="section-title">
            Wer den Fairshare.club antreibt
          </h2>
          <p className="section-subtitle">
            Unsere überparteiliche Initiative wird von engagierten Köpfen koordiniert, die sich ehrenamtlich für eine verfassungskonforme, gerechte Zukunftsinvestitionsabgabe einsetzen.
          </p>
        </div>

        {/* Bennett's Leader Spotlight Card */}
        <div className="glass-card leader-spotlight-card">
          <div className="spotlight-badge">
            <Award size={14} /> Spotlight: Von der Vision zur Realität
          </div>
          
          <div className="leader-grid">
            <div className="leader-avatar-column">
              <div className="leader-avatar">
                <img src="/team/bennett.webp" alt="Bennett" className="avatar-img" />
                <div className="avatar-glow"></div>
              </div>
              <div className="leader-title-box text-center">
                <h3>Bennett</h3>
                <span className="role-tag role-leader">Initiative-Leiter & Gründer</span>
              </div>
            </div>
            
            <div className="leader-info-column">
              <div className="quote-box">
                <Quote className="quote-icon" size={32} />
                <blockquote>
                  "Deutschlands doppelte Krise – marode Schulen und Brücken bei gleichzeitigem historischen Höchststand an privatem Reichtum – lässt sich lösen. Es braucht keinen Streit über die Schuldenbremse, sondern ein faires Aktivieren des extremen Höchstvermögens zum Nutzen aller. Wir bringen diese Vision zur verfassungskonformen Realität."
                </blockquote>
              </div>
              
              <div className="leader-details">
                <h4>Strategische Schwerpunkte & Fokus</h4>
                <div className="focus-grid">
                  <div className="focus-item">
                    <TrendingUp size={16} className="focus-icon" />
                    <span>Verfassungskonzeption & Gesetzgebungs-Expertise</span>
                  </div>
                  <div className="focus-item">
                    <TrendingUp size={16} className="focus-icon" />
                    <span>Strategische Koordination & politische Allianzen</span>
                  </div>
                  <div className="focus-item">
                    <TrendingUp size={16} className="focus-icon" />
                    <span>Pressesprecher & Vertretung in Ausschüssen</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Column Grid for Co-Leader, Office Worker, and Azubi */}
        <div className="team-grid">
          
          {/* Maxi - Co-Leader (Highlighted) */}
          <div className="glass-card team-card team-card-highlighted">
            <div className="card-highlight-badge">
              <Compass size={12} /> Co-Leitung & Kampagnensystem
            </div>
            <div className="team-avatar-container">
              <div className="team-avatar">
                <img src="/team/maxi.webp" alt="Maxi" className="avatar-img" />
              </div>
              <span className="team-icon-badge">
                <Compass size={14} />
              </span>
            </div>
            <div className="team-meta">
              <h3>Maxi</h3>
              <span className="role-tag role-coleader">Co-Leitung & Kampagne</span>
            </div>
            <p className="team-desc">
              Maxi steuert das operative Tagesgeschäft und koordiniert die bundesweiten Kampagnenaktivitäten sowie den Dialog mit den Bündnispartnern.
            </p>
            <ul className="team-duties">
              <li>Kampagnen-Operations & Koordination</li>
              <li>Bündnis- & Netzwerkpflege</li>
              <li>Event- & Demo-Organisation</li>
            </ul>
          </div>

          {/* Jakob - Office Worker */}
          <div className="glass-card team-card">
            <div className="team-avatar-container">
              <div className="team-avatar">
                <img src="/team/jakob.webp" alt="Jakob" className="avatar-img" />
              </div>
              <span className="team-icon-badge">
                <Briefcase size={14} />
              </span>
            </div>
            <div className="team-meta">
              <h3>Jakob</h3>
              <span className="role-tag role-staff">Office-Koordinator & Verwaltung</span>
            </div>
            <p className="team-desc">
              Jakob ist das organisatorische Rückgrat des Büros. Er verantwortet die administrative Verwaltung, das Postfach und die Spendenabwicklung.
            </p>
            <ul className="team-duties">
              <li>Büromanagement & administrative Workflows</li>
              <li>Community-Postfach & Anfragen-Support</li>
              <li>Buchhaltung & Mittelverwendung-Reporting</li>
            </ul>
          </div>

          {/* Rio - Azubi */}
          <div className="glass-card team-card">
            <div className="team-avatar-container">
              <div className="team-avatar">
                <img src="/team/rio.webp" alt="Rio" className="avatar-img" />
              </div>
              <span className="team-icon-badge">
                <GraduationCap size={14} />
              </span>
            </div>
            <div className="team-meta">
              <h3>Rio</h3>
              <span className="role-tag role-azubi">Azubi Mediendesign</span>
            </div>
            <p className="team-desc">
              Als kreativer Auszubildender sorgt Rio für den visuellen Auftritt des Fairshare.clubs und setzt Kampagnenmotive für Social Media um.
            </p>
            <ul className="team-duties">
              <li>Grafikdesign & Video-Postproduktion</li>
              <li>Social Media Asset-Erstellung</li>
              <li>Unterstützung des Web-Auftritts</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
