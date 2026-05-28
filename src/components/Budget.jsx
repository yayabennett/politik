import React from 'react';
import { PolarArea } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from 'chart.js';

// Register scales and elements
ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function Budget() {
  // ChartJS Configuration
  const chartData = {
    labels: ['Infrastruktur', 'Klima & Energie', 'Bildung & Schulen', 'Mittelschicht-Entlastung'],
    datasets: [{
      data: [15, 12, 10, 3], // Billions €
      backgroundColor: [
        'rgba(13, 148, 136, 0.85)',  // Teal
        'rgba(16, 185, 129, 0.85)',  // Emerald
        'rgba(6, 182, 212, 0.85)',   // Cyan
        'rgba(245, 158, 11, 0.85)'   // Orange
      ],
      borderWidth: 1,
      borderColor: '#ffffff'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        ticks: {
          display: false
        },
        grid: {
          color: 'rgba(15,23,42,0.05)'
        }
      }
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#475569',
          font: {
            family: 'Inter',
            size: 10,
            weight: '600'
          },
          padding: 8
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return ` ${context.label}: ${context.raw} Mrd. € zweckgebunden`;
          }
        }
      }
    }
  };

  return (
    <section className="budget-section" id="budget">
      <div className="container">
        <div className="section-header text-center">
          <span className="badge">
            Bundeshaushalt & Sondervermögen
          </span>
          <h2 className="section-title">
            Der Fairshare-Zukunftsfonds – Zweckgebundene Mittelverwendung
          </h2>
          <p className="section-subtitle">
            Erfahren Sie exakt, wie das jährliche Fairshare-Aufkommen von 35 bis 42 Milliarden Euro zweckgebunden investiert wird.
          </p>
        </div>

        <div className="budget-grid">
          
          {/* Spend Chart */}
          <div className="glass-card budget-chart-card">
            <h4>Verteilung des jährlichen Budgets (€40 Mrd. Schätzung)</h4>
            <div className="budget-canvas-container">
              <PolarArea data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Budget Detail List */}
          <div className="budget-details-list">
            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-infra"></span>
              <div>
                <h4>
                  Öffentliche Infrastruktur (15 Mrd. €)
                </h4>
                <p>
                  Sanierung von Autobahnbrücken, Ausbau des Schienennetzes und massive Subventionierung des ÖPNV zur Gewährleistung flächendeckender Mobilität.
                </p>
              </div>
            </div>

            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-climate"></span>
              <div>
                <h4>
                  Klimatransformation & Energie (12 Mrd. €)
                </h4>
                <p>
                  Co-Finanzierung kommunaler Fernwärmenetze, Förderung von Wind- und Solaranlagen sowie zinslose Kredite für energetische Sanierung.
                </p>
              </div>
            </div>

            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-edu"></span>
              <div>
                <h4>
                  Bildung & Schulsanierung (10 Mrd. €)
                </h4>
                <p>
                  Beseitigung des Sanierungsstaus an Schulen und Universitäten, moderne digitale Klassenzimmer und kostenloses Schulessen.
                </p>
              </div>
            </div>

            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-relief"></span>
              <div>
                <h4>
                  Mittelschichts-Entlastung (3 Mrd. €)
                </h4>
                <p>
                  Direkte Senkung der Sozialabgaben und Entlastung kleinerer Einkommen zur Stärkung der inländischen Binnennachfrage.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Visual Roadmap Timeline */}
        <div className="timeline-container mt-4">
          <h3 className="text-center text-gradient mb-3">
            Der Weg zur Einführung von Fairshare.club
          </h3>
          <div className="timeline">
            <div className="timeline-step">
              <div className="step-circle">2026</div>
              <div className="step-content glass-card">
                <h5>
                  Gesetzesinitiative & Lesungen
                </h5>
                <p className="text-muted">
                  Einbringung des Gesetzesentwurfs in den Bundestag, Anhörung von Wirtschafts- und Steuerexperten.
                </p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-circle">Okt '26</div>
              <div className="step-content glass-card">
                <h5>
                  Errichtung des ZDVR & AVM-Test
                </h5>
                <p className="text-muted">
                  Aufbau des Zentralen Digitalen Vermögensregisters. Schnittstellen-Tests mit Kataster- und Finanzämtern.
                </p>
              </div>
            </div>
            <div className="timeline-step active">
              <div className="step-circle">Jan '27</div>
              <div className="step-content glass-card">
                <h5>
                  Inkrafttreten & Erster Stichtag
                </h5>
                <p className="text-muted">
                  Das Gesetz tritt offiziell in Kraft (§ 9). Erste digitale Meldungen und Bewertungen laufen.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
