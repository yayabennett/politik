import React, { useRef } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Register Chart.js elements
ChartJS.register(ArcElement, Tooltip, Legend);

export default function Hero({ perspective }) {
  const containerRef = useRef(null);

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
    tl.from('.hero-stats-card', { opacity: 0, x: 40, duration: 1.0, ease: 'power3.out' }, '-=0.8');
    
    // Smooth infinite floating card loop
    gsap.to('.hero-stats-card', {
      y: -8,
      duration: 4,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1
    });
  }, { scope: containerRef });

  // Dynamic ChartJS Configuration
  const isU35 = perspective === 'u35';
  
  const chartData = {
    labels: ['Reichstes 1%', 'Nächste 9%', 'Restliche 90%'],
    datasets: [{
      data: [40, 45, 15],
      backgroundColor: isU35 
        ? ['#84cc16', '#f97316', '#171717']  // Lime Green, Neon Orange, Charcoal
        : ['#0d9488', '#475569', '#cbd5e1'], // Teal, Slate, Light Gray
      borderWidth: isU35 ? 2 : 1,
      borderColor: isU35 ? '#0c0c0c' : '#ffffff'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: isU35 ? '#ffffff' : '#475569',
          font: {
            family: 'Inter',
            size: 10,
            weight: '600'
          },
          padding: 10
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return ` ${context.label}: ${context.raw}% des Gesamtvermögens`;
          }
        }
      }
    },
    cutout: '65%'
  };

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
          <div className="glass-card hero-stats-card">
            <div class="card-header">
              <span className="card-subtitle">Vermögensverteilung in Deutschland</span>
              <h3>Die Vermögens-Asymmetrie</h3>
            </div>
            <div className="chart-container">
              <Doughnut data={chartData} options={chartOptions} key={perspective} />
            </div>
            <div className="stats-summary-grid">
              <div className="summary-item">
                <div className="summary-val text-gradient">0,74</div>
                <div className="summary-lbl">Gini-Koeffizient</div>
              </div>
              <div className="summary-item">
                <div className="summary-val">40%</div>
                <div className="summary-lbl">hält das reichste 1%</div>
              </div>
              <div className="summary-item">
                <div className="summary-val">88%</div>
                <div className="summary-lbl">Betriebsvermögen-Konzentration</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
