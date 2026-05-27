import React from 'react';
import { Landmark, Scale } from 'lucide-react';

export default function Problem({ perspective }) {
  const isU35 = perspective === 'u35';

  return (
    <section className="problem-section" id="problem">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            {isU35 ? 'Das System ist broken.' : 'Die doppelte Herausforderung'}
          </h2>
          <p className="section-subtitle">
            {isU35 
              ? 'Der Faktor Arbeit blutet aus, während unverdiente Erbschaften explodieren. Zeit für einen Shift.'
              : 'Warum Deutschland eine fundamentale Weichenstellung in der Steuerpolitik braucht.'
            }
          </p>
        </div>
        
        <div className="grid grid-2">
          <div className="glass-card problem-card">
            <div className="icon-wrapper">
              <Landmark size={24} />
            </div>
            <h3>
              {isU35 ? '1. Verfallene Zukunft' : '1. Der Investitionsstau'}
            </h3>
            <p>
              {isU35 
                ? 'Unsere Schulen schimmeln weg, das Internet kriecht im Schneckentempo und Busse fahren einmal täglich. Währenddessen schränkt die Schuldenbremse jede Investition ein. Das Geld ist da – es liegt nur ungenutzt auf Offshore-Konten.'
                : 'Marode Brücken, ausgefallene Züge, sanierungsbedürftige Schulen und der gewaltige Umbau zur Klimaneutralität kosten Milliarden. Die Schuldenbremse blockiert Kredite, während die Mittelschicht bereits die höchste Abgabenlast trägt.'
              }
            </p>
          </div>
          
          <div className="glass-card problem-card">
            <div className="icon-wrapper">
              <Scale size={24} />
            </div>
            <h3>
              {isU35 ? '2. Extreme Über-Reichtümer' : '2. Die Vermögenskonzentration'}
            </h3>
            <p>
              {isU35 
                ? 'Die reichsten 1% kassieren Milliarden an Erbschaften und Kapitalgewinnen fast steuerfrei. Gleichzeitig zahlt eine Krankenschwester oder ein Softwareentwickler hohe Steuern auf jeden Euro Arbeit. Das ist das Gegenteil von Leistungsgerechtigkeit.'
                : 'Die ungleiche Besteuerung von Arbeit und Kapital lässt die Vermögensschere immer weiter auseinanderklaffen. Milliardenvermögen wachsen steuerfrei, während normale Einkommen mit bis zu 42% belastet werden.'
              }
            </p>
          </div>
        </div>
        
        {/* Scientific Framing */}
        <div className="theory-box glass-card mt-4">
          <h4 className="text-gradient">
            {isU35 ? 'Warum das ökonomisch Sinn macht' : 'Steuertheoretische Fundierung'}
          </h4>
          <div className="grid grid-2 gap-4 mt-2">
            <div>
              <h5>
                {isU35 ? 'Staatliche Infrastruktur als Fundament' : 'Das erweiterte Äquivalenzprinzip'}
              </h5>
              <p className="text-muted">
                {isU35 
                  ? 'Wer Millionen macht, nutzt dafür Straßen, Bildungssysteme und das Justizwesen des Staats. Superreiche sind Großnutznießer des Systems. Ein Rückfluss an die Gesellschaft ist keine Enteignung, sondern eine faire Miete.'
                  : 'Milliardenvermögen entstehen nicht im luftleeren Raum. Sie beruhen auf der staatlichen Infrastruktur, dem funktionierenden Rechtssystem und gut ausgebildeten Arbeitskräften. Eine kompensatorische Abgabe ist daher nur fair.'
                }
              </p>
            </div>
            <div>
              <h5>
                {isU35 ? 'Die Macht des reinen Besitzes' : 'Das Leistungsfähigkeitsprinzip (Freizeittheorie)'}
              </h5>
              <p className="text-muted">
                {isU35 
                  ? 'Wer 20 Millionen Euro besitzt, muss nie wieder für Geld arbeiten. Diese Freiheit und der damit verbundene gesellschaftliche Einfluss stellen eine enorme wirtschaftliche Kraft dar, die das aktuelle Steuersystem komplett ignoriert.'
                  : 'Vermögensbesitz verleiht Macht, exzellente Bonität und gesellschaftlichen Einfluss. Diese Vorteile stellen eine eigenständige wirtschaftliche Leistungsfähigkeit dar. Zudem entzieht massiver Besitz Individuen dem Zwang zur Lohnarbeit, was als maximales Freizeitpotenzial einen objektiven Wohlstandsfaktor begründet.'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
