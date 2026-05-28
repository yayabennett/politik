import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function LawExplorer() {
  const [activeSection, setActiveSection] = useState('1');
  const commentaryRef = useRef(null);

  // --- LAW COMMENTARY DATABASE ---
  const lawCommentary = {
    'vorblatt': {
      stability: {
        title: "Der gesetzliche Rahmen",
        text: "Das Vorblatt umreißt die doppelte Notwendigkeit: Der massive staatliche Investitionsstau hemmt das Wachstum, während extreme Vermögensungleichheit die soziale Stabilität gefährdet. Der Fairshare.club überwindet diese Krisen durch die verfassungskonforme Aktivierung von Höchstvermögen.",
        legal: "Die Zielsetzung entspricht dem verfassungsrechtlichen Sozialstaatsprinzip (Art. 20 Abs. 1 GG) und der im Grundgesetz verankerten Sozialpflichtigkeit des Eigentums (Art. 14 Abs. 2 GG)."
      }
    },
    '1': {
      stability: {
        title: "Zweckbindung garantiert",
        text: "Deutschland hat einen massiven Investitionsstau (Schulen, Bahnen, Brücken) bei gleichzeitig rekordverdächtiger Vermögensungleichheit. Der Fairshare.club schafft eine verfassungskonforme Abgabe, die zweckgebunden ist: Jeder eingezahlte Euro darf ausschließlich für die Sanierung und Modernisierung der Lebensgrundlagen aller ausgegeben werden.",
        legal: "Das Gesetz nutzt Art. 105 Abs. 2 GG (konkurrierende Gesetzgebungskraft für Bundesabgaben). Es ist als Bundesabgabe konzipiert, die zur Erfüllung nationaler Zukunftsaufgaben und zur Abwendung verfassungswidriger gesellschaftlicher Spaltungen zwingend geboten ist."
      }
    },
    '2': {
      stability: {
        title: "Eindeutiger Geltungsbereich",
        text: "Erfasst werden ausschließlich natürliche Personen, die in Deutschland wohnen oder ihren gewöhnlichen Aufenthalt haben. Das weltwege Nettovermögen bildet die Bemessungsgrundlage, was Steueroasen-Tricks einen Riegel vorschiebt.",
        legal: "Das Wohnsitz- und Welteinkommensprinzip entspricht bewährten steuerrechtlichen Standards und schützt den deutschen Fiskus vor künstlichen Scheinkonstrukten im Ausland."
      }
    },
    '3': {
      stability: {
        title: "Digitale & Echtzeit-Bewertung",
        text: "Durch das Zentrale Digitale Vermögensregister (ZDVR) und automatisierte Wertermittlungsmodelle (AVMs) wird die Bewertung von Immobilien und Firmenanteilen standardisiert. Dies heilt den historischen Verstoß gegen den Gleichheitssatz des BVerfG-Urteils von 1995.",
        legal: "Die Bewertung zum Verkehrswert ('gemeiner Wert') stellt sicher, dass alle Assetklassen (Immobilien, Aktien, Bargeld) verfassungskonform gleichbehandelt werden."
      }
    },
    '4': {
      stability: {
        title: "Die Mittelschichts-Garantie",
        text: "Freibeträge von 10 Millionen Euro für Einzelpersonen (20 Millionen für Ehepaare) stellen sicher, dass normales Wohneigentum, Ersparnisse und die private Altersvorsorge vollständig geschützt bleiben.",
        legal: "Die außergewöhnlich hohen Freibeträge garantieren den Schutz des 'Übermaßverbotes' und stellen sicher, dass ausschließlich das absolute Spitzensegment (ca. 0,5%) erfasst wird."
      }
    },
    '5': {
      stability: {
        title: "Mittelstandsschutz hat Priorität",
        text: "Arbeitsplätze und Innovationskraft deutscher Familienunternehmen werden durch einen Freibetrag von 25 Millionen Euro geschützt. Darüber hinaus gehende Betriebsvermögen werden im Rahmen einer Liquiditätsprüfung geschont.",
        legal: "Sichert die verfassungsrechtlich gebotene Erhaltung produktiver Betriebssubstanz und verhindert Liquiditätsabflüsse, die die Arbeitsplatzsicherheit gefährden könnten."
      }
    },
    '6': {
      stability: {
        title: "Moderner, progressiver Tarif",
        text: "Der Tarif steigt moderat an. Erst ab 100 Millionen Euro über dem Freibetrag erhöht sich der Satz von 1,0% auf 1,5%, und erst ab 500 Millionen auf 2,0%. Das ist ökonomisch verkraftbar.",
        legal: "Die Progression orientiert sich strikt am Leistungsfähigkeitsprinzip. Die Sätze sind so bemessen, dass sie aus den laufenden Erträgen der Vermögen gedeckt werden können."
      }
    },
    '7': {
      stability: {
        title: "Schutz bei Ertragsschwäche",
        text: "Die Kappungsgrenze von 60% stellt sicher, dass die Abgabe zusammen mit der Einkommensteuer niemals die Existenz bedroht. Bei Illiquidität (z.B. historischer Grundbesitz) wird die Abgabe zinslos gestundet.",
        legal: "Garantiert die verfassungsrechtlich geforderte 'Privatnützigkeit' des Eigentums und verhindert eine erdrosselnde Wirkung in ertragsschwachen Jahren."
      }
    },
    '8': {
      stability: {
        title: "Effektiver Ausweichschutz",
        text: "Eine zehnjährige Nachhaftung bei Wegzug in Steueroasen unterbindet rein steuerlich motivierte Abwanderung. Vermögensverschiebungen an ausländische Treuhänder werden ignoriert.",
        legal: "Knüpft an die wirtschaftliche Substanz an und etabliert eine europarechtskonforme Missbrauchsschranke zur Sicherung des nationalen Steueraufkommens."
      }
    },
    '9': {
      stability: {
        title: "Rechtssichere Übergangsfrist",
        text: "Das Inkrafttreten zum 1. Januar 2027 gewährt der Finanzverwaltung und den Abgabepflichtigen ausreichend Zeit, um die technischen Bewertungsverfahren vorzubereiten.",
        legal: "Die Frist verhindert eine unzulässige Rückwirkung und sichert den verfassungsrechtlich geboten Vertrauensschutz der Bürger."
      }
    },
    'begruendung': {
      stability: {
        title: "Heilung historischer Mängel",
        text: "Die Begründung heilt das Urteil des BVerfG von 1995. Damals wurde die Vermögensteuer verworfen, weil Immobilien ungleich bewertet wurden. Die Fairshare-Abgabe bewertet alles verkehrswertnah am Marktpreis.",
        legal: "Die Begründung untermauert die Gesetzgebungskompetenz des Bundes nach Art. 105 Abs. 2 GG. Sie beweist die Verhältnismäßigkeit und Gleichmäßigkeit der Abgabenerhebung."
      }
    }
  };

  const currentCommentary = lawCommentary[activeSection] || lawCommentary['1'];
  const activeContent = currentCommentary['stability'];

  // GSAP slide & crossfade timeline when active section updates
  useEffect(() => {
    if (typeof gsap !== 'undefined' && commentaryRef.current) {
      gsap.fromTo(commentaryRef.current, 
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  }, [activeSection]);

  const handleAccordionClick = (section) => {
    setActiveSection(activeSection === section ? '' : section);
  };

  return (
    <section className="law-section" id="law">
      <div className="container">
        <div className="section-header text-center">
          <span className="badge">
            Offizielles Dokument – Deutscher Bundestag
          </span>
          <h2 className="section-title">
            Entwurf des Fairshare-Abgabegesetzes
          </h2>
          <p className="section-subtitle">
            Erkunden Sie das vollständige Dokument inklusive Vorblatt, Paragrafen und der Begründung des Bundesverfassungsgerichts.
          </p>
        </div>

        <div className="law-explorer-layout">
          
          {/* Official Document Accordion */}
          <div className="law-document glass-card">
            <div className="document-header">
              <div className="doc-meta">
                <span>DEUTSCHER BUNDESTAG</span>
                <span>21. Wahlperiode – Drucksache 21/XXXX</span>
              </div>
              <h3 className="document-title">
                Gesetz zur Erhebung einer progressiven Zukunftsinvestitionsabgabe auf Höchstvermögen (Zukunftsinvestitions-Abgabegesetz – ZIAG)
              </h3>
            </div>
            
            <div className="law-accordion">
              
              {/* VORBLATT */}
              <div className={`accordion-item ${activeSection === 'vorblatt' ? 'active' : ''}`}>
                <button 
                  className="accordion-trigger" 
                  aria-expanded={activeSection === 'vorblatt'}
                  onClick={() => handleAccordionClick('vorblatt')}
                >
                  <span className="sec-number">A-D</span> Vorblatt (Problem, Lösung, Alternativen)
                </button>
                <div className="accordion-content">
                  <h5>A. Problem und Ziel</h5>
                  <p>Die Transformation der deutschen Volkswirtschaft hin zur Klimaneutralität sowie der Erhalt der industriellen Wettbewerbsfähigkeit erfordern erhebliche öffentliche Mittel. Gleichzeitig schränken die strikten Vorgaben der verfassungsrechtlichen Schuldenbremse die Aufnahme von Krediten ein. Demgegenüber steht eine historisch einmalige Konzentration von privatem Vermögen. Um die vertikale Steuergerechtigkeit wiederherzustellen, ungenutzte Vermögenssubstanzen für das Gemeinwesen zu aktivieren und die historischen verfassungsrechtlichen Hürden einer klassischen Vermögensteuer dauerhaft zu überwinden, wird ein neues, eigenständiges Abgabensystem eingeführt.</p>
                  <h5>B. Lösung</h5>
                  <p>Einführung des Zukunftsinvestitions-Abgabegesetzes (ZIAG). Das Gesetz sieht eine bundeseinheitliche Abgabe auf das Nettovermögen natürlicher Personen vor. Zur vollständigen Abschirmung des breiten und gehobenen Mittelstandes, des klassischen selbstgenutzten Wohneigentums sowie der privaten Altersvorsorge sieht das Gesetz außergewöhnlich hohe persönliche Freibeträge vor. Für produktives Betriebsvermögen gelten gesonderte Verschonungsregeln, um Investitionskraft und Arbeitsplätze zu sichern. Die Wertermittlung erfolgt voll digitalisiert und automatisiert über ein neu einzurichtendes Zentrales Digitales Vermögensregister (ZDVR) unter Rückgriff auf KI-gestützte Bewertungsverfahren der Finanzverwaltung.</p>
                  <h5>C. Alternativen</h5>
                  <p>Keine. Eine weitere Erhöhung der Einkommensteuer würde ausschließlich den Faktor Arbeit und damit die Mittelschicht belasten, ohne die ungleiche Vermögenssubstanz an der Spitze zu erfassen. Eine Erhöhung der Umsatzsteuer würde regressive Wirkungen entfalten und Geringverdiener überproportional belasten.</p>
                  <h5>D. Finanzielle Auswirkungen und Haushaltsausgaben</h5>
                  <p>Das ZIAG generiert nach wissenschaftlichen Schätzungen, unter Berücksichtigung von potenziellen Ausweichreaktionen, ein jährliches Aufkommen von ca. 35 bis 42 Milliarden Euro. Da es sich um eine Bundesabgabe mit zweckgebundener Verwendung handelt, fließen die Mittel direkt in einen Sonderfonds für Infrastruktur, Bildung und ökologische Transformation.</p>
                </div>
              </div>

              {/* § 1 */}
              <div className={`accordion-item ${activeSection === '1' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('1')}>
                  <span className="sec-number">§ 1</span> Grundsatz und Erhebungszweck
                </button>
                <div className="accordion-content">
                  <p>Zur Finanzierung nationaler Zukunftsinvestitionen in die öffentliche Infrastruktur, das Bildungswesen und den Klimaschutz sowie zur Sicherung der sozialen Kohäsion wird eine bundeseinheitliche, progressive Abgabe auf das Nettovermögen natürlicher Personen erhoben.</p>
                </div>
              </div>

              {/* § 2 */}
              <div className={`accordion-item ${activeSection === '2' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('2')}>
                  <span className="sec-number">§ 2</span> Persönliche Abgabepflicht
                </button>
                <div className="accordion-content">
                  <p>(1) Unbeschränkt abgabepflichtig sind alle natürlichen Personen, die im Geltungsbereich dieses Gesetzes ihren steuerlichen Wohnsitz oder ihren gewöhnlichen Aufenthalt haben.</p>
                  <p>(2) Die Abgabepflicht erstreckt sich auf das weltweite Nettovermögen des Pflichtigen.</p>
                </div>
              </div>

              {/* § 3 */}
              <div className={`accordion-item ${activeSection === '3' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('3')}>
                  <span className="sec-number">§ 3</span> Bemessungsgrundlage und Wertermittlung
                </button>
                <div className="accordion-content">
                  <p>(1) Die Abgabe bemißt sich nach dem Wert des Nettovermögens am Stichtag (31. Dezember des jeweiligen Kalenderjahres). Das Nettovermögen ist die Summe aller materiellen und immateriellen Vermögenswerte (inklusive Immobilien, Finanzanlagen, Unternehmensbeteiligungen und digitaler Assets) abzüglich nachweisbarer Verbindlichkeiten und Schulden.</p>
                  <p>(2) Die Bewertung aller Vermögensgegenstände erfolgt einheitlich mit dem gemeinen Wert (Verkehrswert). Zur Bestimmung des Wertes von Immobilien und nicht börsennotierten Unternehmensanteilen nutzt die Finanzbehörde das Zentrale Digitale Vermögensregister (ZDVR) sowie behördliche, KI-gestützte Bewertungsverfahren (Automated Valuation Models – AVM). Dem Abgabepflichtigen bleibt der Nachweis eines geringeren Marktwertes durch ein qualifiziertes Gutachten unbenommen.</p>
                </div>
              </div>

              {/* § 4 */}
              <div className={`accordion-item ${activeSection === '4' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('4')}>
                  <span className="sec-number">§ 4</span> Persönliche Freibeträge
                </button>
                <div className="accordion-content">
                  <p>(1) Zur Abschirmung der privaten Lebensführung und des Erhalts des regulären Wohn- und Sparguthabens wird jeder unbeschränkt abgabepflichtigen Person ein persönlicher Freibetrag in Höhe von 10.000.000 Euro gewährt.</p>
                  <p>(2) Bei zusammenveranlagten Ehegatten oder Lebenspartnern addieren sich die Freibeträge auf insgesamt 20.000.000 Euro.</p>
                  <p>(3) Für jedes minderjährige Kind des Abgabepflichtigen erhöht sich der persönliche Freibetrag um weitere 1.000.000 Euro.</p>
                </div>
              </div>

              {/* § 5 */}
              <div className={`accordion-item ${activeSection === '5' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('5')}>
                  <span className="sec-number">§ 5</span> Verschonungsregeln für produktives Betriebsvermögen
                </button>
                <div className="accordion-content">
                  <p>(1) Um die Liquidität, Innovation und Arbeitsplatzsicherheit im produzierenden und Dienstleistungs-Mittelstand nicht zu gefährden, bleibt aktives, produktiv genutztes Betriebsvermögen bis zu einem Wert von 25.000.000 Euro vollständig von der Abgabe befreit.</p>
                  <p>(2) Übersteigt das aktive Betriebsvermögen diesen Betrag, wird der darüberhinausgehende Teil nur dann zur Bemessung herangezogen, wenn nachweislich keine Gefährdung der betrieblichen Eigenkapitalquote vorliegt. Reinvestierte Gewinne (Thesaurierungen) sind von der Abgabe ausgenommen.</p>
                </div>
              </div>

              {/* § 6 */}
              <div className={`accordion-item ${activeSection === '6' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('6')}>
                  <span className="sec-number">§ 6</span> Progressiver Abgabentarif
                </button>
                <div className="accordion-content">
                  <p>Die jährliche Abgabe beträgt für den Teil des Nettovermögens, der die Freibeträge nach §§ 4 und 5 übersteigt:</p>
                  <ol>
                    <li>1,0 Prozent für den Vermögensteil über dem Freibetrag bis zu 100.000.000 Euro.</li>
                    <li>1,5 Prozent für den Vermögensteil von 100.000.001 Euro bis zu 500.000.000 Euro.</li>
                    <li>2,0 Prozent für den Vermögensteil über 500.000.000 Euro.</li>
                  </ol>
                </div>
              </div>

              {/* § 7 */}
              <div className={`accordion-item ${activeSection === '7' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('7')}>
                  <span className="sec-number">§ 7</span> Belastungsobergrenze und Interaktion mit der Einkommensteuer
                </button>
                <div className="accordion-content">
                  <p>Die Gesamtsumme aus der zu entrichtenden jährlichen Einkommensteuer und der Zukunftsinvestitionsabgabe darf 60 Prozent des im jeweiligen Kalenderjahr tatsächlich erzielten Gesamteinkommens des Abgabepflichtigen nicht überschreiten (Kappungsgrenze). Liegt das Einkommen unterhalb des steuerlichen Grundfreibetrags, kann die Abgabe auf Antrag zinslos gestundet werden, um einen Substanzverzehr unproduktiver Vermögen (z.B. illiquider historischer Grundbesitz) zu verhindern.</p>
                </div>
              </div>

              {/* § 8 */}
              <div className={`accordion-item ${activeSection === '8' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('8')}>
                  <span className="sec-number">§ 8</span> Abwehr von Ausweichreaktionen (Wegzug)
                </button>
                <div className="accordion-content">
                  <p>(1) Verlegt eine unbeschränkt abgabepflichtige Person ihren Wohnsitz oder gewöhnlichen Aufenthalt in ein ausländisches Steuergebiet, unterliegt sie für einen Zeitraum von zehn Jahren nach dem Wegzug einer nachgelagerten, beschränkten Abgabepflicht auf ihr im Inland verbleibendes oder generiertes Vermögen.</p>
                  <p>(2) Die Übertragung von Vermögenswerten auf ausländische Stiftungen oder juristische Personen in Niedrigsteuerländern wird für die Berechnung des Nettovermögens ignoriert, sofern der Abgabepflichtige de facto die wirtschaftliche Kontrolle über diese Strukturen behält.</p>
                </div>
              </div>

              {/* § 9 */}
              <div className={`accordion-item ${activeSection === '9' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('9')}>
                  <span className="sec-number">§ 9</span> Inkrafttreten
                </button>
                <div className="accordion-content">
                  <p>Dieses Gesetz tritt am 1. Januar 2027 in Kraft.</p>
                </div>
              </div>

              {/* BEGRÜNDUNG */}
              <div className={`accordion-item ${activeSection === 'begruendung' ? 'active' : ''}`}>
                <button className="accordion-trigger" onClick={() => handleAccordionClick('begruendung')}>
                  <span className="sec-number">Begr.</span> Begründung (Allgemeiner & Besonderer Teil)
                </button>
                <div className="accordion-content">
                  <h5>I. Allgemeiner Teil</h5>
                  <p>Das ZIAG ist eine verfassungskonforme Antwort auf die veränderten wirtschaftlichen Realitäten des 21. Jahrhunderts. Die Gesetzgebungskompetenz des Bundes ergibt sich aus Art. 105 Abs. 2 GG. Das Gesetz heilt die Mängel des historischen Bundesverfassungsgerichtsurteils von 1995, indem es durch die Nutzung des Zentralen Digitalen Vermögensregisters (ZDVR) eine ausnahmslose, gleichmäßige und verkehrswertnahe Echtzeitbewertung aller Assetklassen vorschreibt.</p>
                  <h5>II. Besonderer Teil (Einzelbegründung)</h5>
                  <ul>
                    <li><strong>Zu § 3 (Wertermittlung):</strong> Einsatz moderner AVM-Finanzalgorithmen macht manuelle Bewertungsbürokratie überflüssig.</li>
                    <li><strong>Zu § 4 und § 5 (Freibeträge):</strong> Die Grenzen auf 10 Mio. € privat / 25 Mio. € Betrieb sichern den gesamten deutschen Mittelstand vollumfänglich.</li>
                    <li><strong>Zu § 7 (Kappung):</strong> Verhindert erdrosselnde Wirkung in ertragsschwachen Krisenjahren.</li>
                    <li><strong>Zu § 8 (Ausweichschutz):</strong> Die zehnjährige Nachhaftung bei Wegzug schützt das Steueraufkommen lückenlos.</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
          
          {/* Dynamic commentary Companion */}
          <div className="law-commentary-pane glass-card">
            <div className="pane-header">
              <span className="pane-tag">INTERAKTIVER BEGLEITER</span>
              <h4>Was bedeutet das konkret?</h4>
            </div>
            <div className="pane-content" id="commentary-box" ref={commentaryRef}>
              <div className="commentary-item active">
                <div className="bubble-section">
                  <h5>🗣️ Übersetzung in Klartext</h5>
                  <p>{activeContent?.text}</p>
                </div>
                <div className="bubble-section">
                  <h5>⚖️ Begründung des Gesetzgebers</h5>
                  <p>{activeContent?.legal}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
