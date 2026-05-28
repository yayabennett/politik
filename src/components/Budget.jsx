import React from 'react';
import { PolarArea } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from 'chart.js';

// Register scales and elements
ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function Budget({ perspective }) {
  const isU35 = perspective === 'u35';

  // Dynamic ChartJS Configuration
  const chartData = {
    labels: ['Infrastruktur', 'Klima & Energie', 'Bildung & Schulen', 'Mittelschicht-Entlastung'],
    datasets: [{
      data: [15, 12, 10, 3], // Billions €
      backgroundColor: isU35 
        ? [
            'rgba(132, 204, 22, 0.8)',  // Neon Lime
            'rgba(163, 230, 53, 0.7)',  // Light Lime
            'rgba(249, 115, 22, 0.8)',  // Orange
            'rgba(234, 88, 12, 0.7)'    // Red Orange
          ]
        : [
            'rgba(13, 148, 136, 0.85)',  // Teal
            'rgba(16, 185, 129, 0.85)',  // Emerald
            'rgba(6, 182, 212, 0.85)',   // Cyan
            'rgba(245, 158, 11, 0.85)'   // Orange
          ],
      borderWidth: isU35 ? 2 : 1,
      borderColor: isU35 ? '#0c0c0c' : '#ffffff'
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
          color: isU35 ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)'
        }
      }
    },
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
            {isU35 ? 'Wohin fließen die Milliarden?' : 'Bundeshaushalt & Sondervermögen'}
          </span>
          <h2 className="section-title">
            {isU35 ? 'Deine Steuern in Action: Der Haushaltsplan' : 'Der Fairshare-Zukunftsfonds – Zweckgebundene Mittelverwendung'}
          </h2>
          <p className="section-subtitle">
            {isU35 
              ? 'Kein Versickern in schwarzen Haushaltslöchern: 100% der Fairshare-Milliarden sind gesetzlich für Bildung, Klima und Schiene reserviert. Hier ist der Beweis.'
              : 'Erfahren Sie exakt, wie das jährliche Fairshare-Aufkommen von 35 bis 42 Milliarden Euro zweckgebunden investiert wird.'
            }
          </p>
        </div>

        <div className="budget-grid">
          
          {/* Dynamic Spend Chart */}
          <div className="glass-card budget-chart-card">
            <h4>Verteilung des jährlichen Budgets (€40 Mrd. Schätzung)</h4>
            <div className="budget-canvas-container">
              <PolarArea data={chartData} options={chartOptions} key={perspective} />
            </div>
          </div>

          {/* Budget Detail List */}
          <div className="budget-details-list">
            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-infra"></span>
              <div>
                <h4>
                  {isU35 ? 'Schienen, Brücken, Busse (15 Mrd. €)' : 'Öffentliche Infrastruktur (15 Mrd. €)'}
                </h4>
                <p>
                  {isU35 
                    ? 'Komplette Runderneuerung der Deutschen Bahn, Ausbau von Radwegen und bezahlbarer Nahverkehr für alle – bundesweit.'
                    : 'Sanierung von Autobahnbrücken, Ausbau des Schienennetzes und massive Subventionierung des ÖPNV zur Gewährleistung flächendeckender Mobilität.'
                  }
                </p>
              </div>
            </div>

            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-climate"></span>
              <div>
                <h4>
                  {isU35 ? 'Grüne Energie & Wärmewende (12 Mrd. €)' : 'Klimatransformation & Energie (12 Mrd. €)'}
                </h4>
                <p>
                  {isU35 
                    ? 'Energiewende endlich anpacken: Schnellerer Ausbau von Windrädern, Solaranlagen und grüne Fernwärme in jedem Viertel.'
                    : 'Co-Finanzierung kommunaler Fernwärmenetze, Förderung von Wind- und Solaranlagen sowie zinslose Kredite für energetische Sanierung.'
                  }
                </p>
              </div>
            </div>

            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-edu"></span>
              <div>
                <h4>
                  {isU35 ? 'Schulen & Uni-Digitalisierung (10 Mrd. €)' : 'Bildung & Schulsanierung (10 Mrd. €)'}
                </h4>
                <p>
                  {isU35 
                    ? 'Schimmelnde Klassenzimmer waren gestern. Moderne Laptops, schnelles WLAN und topmoderne Gebäude für die nächste Generation.'
                    : 'Beseitigung des Sanierungsstaus an Schulen und Universitäten, moderne digitale Klassenzimmer und kostenloses Schulessen.'
                  }
                </p>
              </div>
            </div>

            <div className="glass-card budget-detail-item">
              <span className="detail-color-tag tag-relief"></span>
              <div>
                <h4>
                  {isU35 ? 'Senkung der Sozialabgaben (3 Mrd. €)' : 'Mittelschichts-Entlastung (3 Mrd. €)'}
                </h4>
                <p>
                  {isU35 
                    ? 'Das Geld fließt zurück zu dir: Senkung der Abgabenlast auf normale Gehälter, damit am Monatsende mehr übrig bleibt.'
                    : 'Direkte Senkung der Sozialabgaben und Entlastung kleinerer Einkommen zur Stärkung der inländischen Binnennachfrage.'
                  }
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Visual Roadmap Timeline */}
        <div className="timeline-container mt-4">
          <h3 className="text-center text-gradient mb-3">
            {isU35 ? 'Der Fairshare Launch-Fahrplan' : 'Der Weg zur Einführung von Fairshare.club'}
          </h3>
          <div className="timeline">
            <div className="timeline-step">
              <div className="step-circle">2026</div>
              <div className="step-content glass-card">
                <h5>
                  {isU35 ? 'Bundestag Debatte' : 'Gesetzesinitiative & Lesungen'}
                </h5>
                <p className="text-muted">
                  {isU35 
                    ? 'Wir bringen das Gesetz in den Bundestag. Debatten, Anhörungen und Expertenprüfungen laufen.'
                    : 'Einbringung des Gesetzesentwurfs in den Bundestag, Anhörung von Wirtschafts- und Steuerexperten.'
                  }
                </p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-circle">Okt '26</div>
              <div className="step-content glass-card">
                <h5>
                  {isU35 ? 'Software-Build & Register' : 'Errichtung des ZDVR & AVM-Test'}
                </h5>
                <p className="text-muted">
                  {isU35 
                    ? 'Programmierung des Digital-Registers (ZDVR). Schnittstellen stehen, KI-Wertermittlung läuft im Test.'
                    : 'Aufbau des Zentralen Digitalen Vermögensregisters. Schnittstellen-Tests mit Kataster- und Finanzämtern.'
                  }
                </p>
              </div>
            </div>
            <div className="timeline-step active">
              <div className="step-circle">Jan '27</div>
              <div className="step-content glass-card">
                <h5>
                  {isU35 ? 'Live-Betrieb & First Check' : 'Inkrafttreten & Erster Stichtag'}
                </h5>
                <p className="text-muted">
                  {isU35 
                    ? 'Das Gesetz greift offiziell. Erste Berechnungen und Abbuchungen werden abgewickelt.'
                    : 'Das Gesetz tritt offiziell in Kraft (§ 9). Erste digitale Meldungen und Bewertungen laufen.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
