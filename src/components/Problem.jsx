import React from 'react';
import { Landmark, Scale } from 'lucide-react';

export default function Problem() {
  return (
    <section className="problem-section" id="problem">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            Die doppelte Herausforderung
          </h2>
          <p className="section-subtitle">
            Warum Deutschland eine fundamentale Weichenstellung in der Steuerpolitik braucht.
          </p>
        </div>
        
        <div className="grid grid-2">
          <div className="glass-card problem-card">
            <div className="icon-wrapper">
              <Landmark size={24} />
            </div>
            <h3>
              1. Der Investitionsstau
            </h3>
            <p>
              Marode Brücken, ausgefallene Züge, sanierungsbedürftige Schulen und der gewaltige Umbau zur Klimaneutralität kosten Milliarden. Die Schuldenbremse blockiert Kredite, während die Mittelschicht bereits die höchste Abgabenlast trägt.
            </p>
          </div>
          
          <div className="glass-card problem-card">
            <div className="icon-wrapper">
              <Scale size={24} />
            </div>
            <h3>
              2. Die Vermögenskonzentration
            </h3>
            <p>
              Die ungleiche Besteuerung von Arbeit und Kapital lässt die Vermögensschere immer weiter auseinanderklaffen. Milliardenvermögen wachsen steuerfrei, während normale Einkommen mit bis zu 42% belastet werden.
            </p>
          </div>
        </div>
        
        {/* Scientific Framing */}
        <div className="theory-box glass-card mt-4">
          <h4 className="text-gradient">
            Steuertheoretische Fundierung
          </h4>
          <div className="grid grid-2 gap-4 mt-2">
            <div>
              <h5>
                Das erweiterte Äquivalenzprinzip
              </h5>
              <p className="text-muted">
                Milliardenvermögen entstehen nicht im luftleeren Raum. Sie beruhen auf der staatlichen Infrastruktur, dem funktionierenden Rechtssystem und gut ausgebildeten Arbeitskräften. Eine kompensatorische Abgabe ist daher nur fair.
              </p>
            </div>
            <div>
              <h5>
                Das Leistungsfähigkeitsprinzip (Freizeittheorie)
              </h5>
              <p className="text-muted">
                Vermögensbesitz verleiht Macht, exzellente Bonität und gesellschaftlichen Einfluss. Diese Vorteile stellen eine eigenständige wirtschaftliche Leistungsfähigkeit dar. Zudem entzieht massiver Besitz Individuen dem Zwang zur Lohnarbeit, was als maximales Freizeitpotenzial einen objektiven Wohlstandsfaktor begründet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
