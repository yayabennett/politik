/* ==========================================================================
   ZIAG INTERACTIVE LOGIC – PROGRESSIVE CALCULATOR & PERSPECTIVE SWAPPING
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- STATE MANAGEMENT ---
    let state = {
        perspective: 'stability', // 'stability' or 'u35'
        privateWealth: 1000000,
        businessWealth: 0,
        isMarried: false,
        numChildren: 0,
        income: 100000,
        activeLawSection: '1',
        carouselIndex: 0
    };

    // --- CHART INSTANCES ---
    let wealthChart = null;
    let budgetChart = null;

    // --- DOM ELEMENTS ---
    const body = document.body;
    const perspectiveSwitch = document.getElementById('perspective-switch');
    
    // Calculator inputs
    const sliderPrivate = document.getElementById('input-private-wealth');
    const inputManualPrivate = document.getElementById('manual-private-wealth');
    const displayPrivate = document.getElementById('display-private-wealth');
    
    const sliderBusiness = document.getElementById('input-business-wealth');
    const inputManualBusiness = document.getElementById('manual-business-wealth');
    const displayBusiness = document.getElementById('display-business-wealth');
    
    const checkMarried = document.getElementById('input-married');
    const inputChildren = document.getElementById('input-children');
    
    const sliderIncome = document.getElementById('input-income');
    const displayIncome = document.getElementById('display-income');
    
    // Calculator outputs
    const viewExempt = document.getElementById('view-exempt');
    const viewTaxed = document.getElementById('view-taxed');
    
    const resExemptPersonal = document.getElementById('res-exempt-personal');
    const resExemptBusiness = document.getElementById('res-exempt-business');
    const resTotalWealth = document.getElementById('res-total-wealth');
    
    const resTaxAmount = document.getElementById('res-tax-amount');
    const resEffectiveRate = document.getElementById('res-effective-rate');
    const taxProgressBar = document.getElementById('tax-progress-bar');
    const cappingAlert = document.getElementById('capping-alert');
    
    // Conversions
    const resSchools = document.getElementById('impact-schools');
    const resTickets = document.getElementById('impact-tickets');
    const resTurbines = document.getElementById('impact-turbines');
    const resNurses = document.getElementById('impact-nurses');
    
    // Law Explorer
    const accordionItems = document.querySelectorAll('.accordion-item');
    const commentaryBox = document.getElementById('commentary-box');
    
    // Myths Carousel
    const mythsTrack = document.getElementById('myths-track');
    const btnPrevMyth = document.getElementById('carousel-prev');
    const btnNextMyth = document.getElementById('carousel-next');
    const mythIndicators = document.querySelectorAll('#carousel-indicators .indicator');
    
    // Petition Form
    const petitionForm = document.getElementById('petition-form');
    const petitionSuccess = document.getElementById('petition-success');

    // --- LAW COMMENTARY DATABASE ---
    const lawCommentary = {
        'vorblatt': {
            stability: {
                title: "Der gesetzliche Rahmen",
                text: "Das Vorblatt umreißt die doppelte Notwendigkeit: Der massive staatliche Investitionsstau hemmt das Wachstum, während extreme Vermögensungleichheit die soziale Stabilität gefährdet. Das ZIAG überwindet diese Krisen durch die verfassungskonforme Aktivierung von Höchstvermögen.",
                legal: "Die Zielsetzung entspricht dem verfassungsrechtlichen Sozialstaatsprinzip (Art. 20 Abs. 1 GG) und der im Grundgesetz verankerten Sozialpflichtigkeit des Eigentums (Art. 14 Abs. 2 GG)."
            },
            u35: {
                title: "Problem erkannt, ZIAG gebannt!",
                text: "Kein Geld für Schulen und Züge wegen der Schuldenbremse? Das ist eine Ausrede. Während das Land verfällt, stapeln sich Milliarden bei den obersten 0,5%. Das ZIAG löst beide Probleme auf einmal – klimagerecht und sozial ausgewogen.",
                legal: "Verfassungskonform und zukunftsgerichtet. Artikel 14 des Grundgesetzes sagt klar: 'Eigentum verpflichtet. Sein Gebrauch soll zugleich dem Wohle der Allgemeinheit dienen.'"
            }
        },
        '1': {
            stability: {
                title: "Zweckbindung garantiert",
                text: "Deutschland hat einen massiven Investitionsstau (Schulen, Bahnen, Brücken) bei gleichzeitig rekordverdächtiger Vermögensungleichheit. Das ZIAG schafft eine verfassungskonforme Abgabe, die zweckgebunden ist: Jeder eingezahlte Euro darf ausschließlich für die Sanierung und Modernisierung der Lebensgrundlagen aller ausgegeben werden.",
                legal: "Das ZIAG nutzt Art. 105 Abs. 2 GG (konkurrierende Gesetzgebungskraft für Bundesabgaben). Es ist als Bundesabgabe konzipiert, die zur Erfüllung nationaler Zukunftsaufgaben und zur Abwendung verfassungswidriger gesellschaftlicher Spaltungen zwingend geboten ist."
            },
            u35: {
                title: "Geld für die Zukunft statt fauler Milliarden",
                text: "Milliarden liegen unproduktiv auf Erbschaftskonten rum, während unsere Unis verrotten und der ÖPNV schlappmacht. ZIAG holt das Geld zurück in den Kreislauf: Zweckgebunden für modernste Schulen, schnelles Netz und sauberen Verkehr.",
                legal: "Absolut rechtssicher nach Art. 105 GG. Keine verstaubte Altherren-Steuerpolitik, sondern ein modernes Werkzeug, um die Superreichen fair am System zu beteiligen."
            }
        },
        '2': {
            stability: {
                title: "Eindeutiger Geltungsbereich",
                text: "Erfasst werden ausschließlich natürliche Personen, die in Deutschland wohnen oder ihren gewöhnlichen Aufenthalt haben. Das weltweite Nettovermögen bildet die Bemessungsgrundlage, was Steueroasen-Tricks einen Riegel vorschiebt.",
                legal: "Das Wohnsitz- und Welteinkommensprinzip entspricht bewährten steuerrechtlichen Standards und schützt den deutschen Fiskus vor künstlichen Scheinkonstrukten im Ausland."
            },
            u35: {
                title: "Steuerflucht? Riegel vor!",
                text: "Egal ob dein Geld in New York, den Cayman Islands oder Frankfurt liegt – wenn du hier wohnst und extrem reich bist, bist du dabei. Keine Briefkastenfirmen-Tricks mehr.",
                legal: "Dein weltweites Vermögen zählt. Das stoppt das klassische 'Mein Vermögen liegt auf den Bahamas'-Argument der Milliardäre."
            }
        },
        '3': {
            stability: {
                title: "Digitale & Echtzeit-Bewertung",
                text: "Durch das Zentrale Digitale Vermögensregister (ZDVR) und automatisierte Wertermittlungsmodelle (AVMs) wird die Bewertung von Immobilien und Firmenanteilen standardisiert. Dies heilt den historischen Verstoß gegen den Gleichheitssatz des BVerfG-Urteils von 1995.",
                legal: "Die Bewertung zum Verkehrswert ('gemeiner Wert') stellt sicher, dass alle Assetklassen (Immobilien, Aktien, Bargeld) verfassungskonform gleichbehandelt werden."
            },
            u35: {
                title: "Voll digitalisiert statt Fax-Bürokratie",
                text: "Keine veralteten Tabellenwerte mehr. Ein Zentralregister erfasst Assets digital. KI-gestützte Bewertungsverfahren (AVMs) ermitteln Marktpreise vollautomatisch. Schnell, transparent, unhackbar.",
                legal: "Heilt das Urteil von 1995. Immobilien und Aktienpakete werden identisch bewertet. Keine Ausnahmen für Villenbesitzer mehr."
            }
        },
        '4': {
            stability: {
                title: "Die Mittelschichts-Garantie",
                text: "Freibeträge von 10 Millionen Euro für Einzelpersonen (20 Millionen für Ehepaare) stellen sicher, dass normales Wohneigentum, Ersparnisse und die private Altersvorsorge vollständig geschützt bleiben.",
                legal: "Die außergewöhnlich hohen Freibeträge garantieren den Schutz des 'Übermaßverbotes' und stellen sicher, dass ausschließlich das absolute Spitzensegment (ca. 0,5%) erfasst wird."
            },
            u35: {
                title: "Dein Reihenhaus ist absolut safe!",
                text: "10 Millionen Euro Freibetrag. Das heißt im Klartext: Normale Familien, Häuslebauer und Erben von normalem Besitz zahlen exakt 0 Euro. Das ZIAG trifft nur die oberste Vermögensliga.",
                legal: "10 Mio. € privat und 20 Mio. € für Paare. Das schirmt 99,5% aller Bürger komplett ab. Das ZIAG ist eine reine Multimillionärs-Abgabe."
            }
        },
        '5': {
            stability: {
                title: "Mittelstandsschutz hat Priorität",
                text: "Arbeitsplätze und Innovationskraft deutscher Familienunternehmen werden durch einen Freibetrag von 25 Millionen Euro geschützt. Darüber hinaus gehende Betriebsvermögen werden im Rahmen einer Liquiditätsprüfung geschont.",
                legal: "Sichert die verfassungsrechtlich gebotene Erhaltung produktiver Betriebssubstanz und verhindert Liquiditätsabflüsse, die die Arbeitsplatzsicherheit gefährden könnten."
            },
            u35: {
                title: "Arbeitsplätze & echte Betriebe geschützt",
                text: "Der Bäckerladen um die Ecke, Handwerksbetriebe und normale Familienunternehmen zahlen GAR NICHTS. Die Verschonung bis 25 Millionen Euro sichert Eigenkapital und Arbeitsplätze.",
                legal: "Reinvestierte Gewinne sind komplett abgabefrei. Nur wer privat Millionen entnimmt, wird oberhalb des Freibetrags erfasst. Extrem unternehmensfreundlich."
            }
        },
        '6': {
            stability: {
                title: "Moderner, progressiver Tarif",
                text: "Der Tarif steigt moderat an. Erst ab 100 Millionen Euro über dem Freibetrag erhöht sich der Satz von 1,0% auf 1,5%, und erst ab 500 Millionen auf 2,0%. Das ist ökonomisch verkraftbar.",
                legal: "Die Progression orientiert sich strikt am Leistungsfähigkeitsprinzip. Die Sätze sind so bemessen, dass sie aus den laufenden Erträgen der Vermögen gedeckt werden können."
            },
            u35: {
                title: "Wer mehr hat, gibt mehr ab. Fair.",
                text: "Ab 10 Mio. € zahlst du 1.0% auf den übersteigenden Teil. Wer über eine halbe Milliarde kontrolliert, ist mit 2.0% dabei. Für Milliardäre ein Rundungsfehler, für uns Schulen und Windparks.",
                legal: "Ein progressiver Tarif, der den Superreichen nicht wehtut, aber dem Staat endlich die Mittel für die Transformation gibt."
            }
        },
        '7': {
            stability: {
                title: "Schutz bei Ertragsschwäche",
                text: "Die Kappungsgrenze von 60% stellt sicher, dass die Abgabe zusammen mit der Einkommensteuer niemals die Existenz bedroht. Bei Illiquidität (z.B. historischer Grundbesitz) wird die Abgabe zinslos gestundet.",
                legal: "Garantiert die verfassungsrechtlich geforderte 'Privatnützigkeit' des Eigentums und verhindert eine erdrosselnde Wirkung in ertragsschwachen Jahren."
            },
            u35: {
                title: "Erdrosseln? Ausgeschlossen!",
                text: "Niemand wird gezwungen, seine Kunstsammlung oder sein Land unter Wert zu verkaufen. Wenn in Krisenjahren das Einkommen einbricht, greift der Capping-Deckel oder es gibt zinslosen Aufschub.",
                legal: "Die Kappungsgrenze schützt vor Substanzverzehr. Selbst der illiquideste Millionär bleibt vollkommen geschützt vor dem Ruin."
            }
        },
        '8': {
            stability: {
                title: "Effektiver Ausweichschutz",
                text: "Eine zehnjährige Nachhaftung bei Wegzug in Steueroasen unterbindet rein steuerlich motivierte Abwanderung. Vermögensverschiebungen an ausländische Treuhänder werden ignoriert.",
                legal: "Knüpft an die wirtschaftliche Substanz an und etabliert eine europarechtskonforme Missbrauchsschranke zur Sicherung des nationalen Steueraufkommens."
            },
            u35: {
                title: "Abhauen nach Monaco? Bringt nichts!",
                text: "Netter Versuch, aber wer wegen des ZIAG seinen Wohnsitz verlegt, zahlt trotzdem noch 10 Jahre lang weiter ZIAG auf sein inländisches Vermögen. Steuerflucht wird unattraktiv gemacht.",
                legal: "Eine knallharte Wegzugsbeschränkung, die Scheinkonstrukte und Scheinauswanderungen ökonomisch völlig ins Leere laufen lässt."
            }
        },
        '9': {
            stability: {
                title: "Rechtssichere Übergangsfrist",
                text: "Das Inkrafttreten zum 1. Januar 2027 gewährt der Finanzverwaltung und den Abgabepflichtigen ausreichend Zeit, um die technischen Bewertungsverfahren vorzubereiten.",
                legal: "Die Frist verhindert eine unzulässige Rückwirkung und sichert den verfassungsrechtlich geboten Vertrauensschutz der Bürger."
            },
            u35: {
                title: "Startschuss 2027",
                text: "Am 1. Januar 2027 geht es offiziell los. Genug Zeit, um die KI-Register scharfzuschalten und die Weichen für Deutschlands Zukunft neu zu stellen.",
                legal: "Rechtssicheres Inkrafttreten ohne rückwirkende Belastung. Planbarkeit für alle Beteiligten."
            }
        },
        'begruendung': {
            stability: {
                title: "Heilung historischer Mängel",
                text: "Die Begründung heilt das Urteil des BVerfG von 1995. Damals wurde die Vermögensteuer verworfen, weil Immobilien ungleich bewertet wurden. Das ZIAG bewertet alles verkehrswertnah am Marktpreis.",
                legal: "Die Begründung untermauert die Gesetzgebungskompetenz des Bundes nach Art. 105 Abs. 2 GG. Sie beweist die Verhältnismäßigkeit und Gleichmäßigkeit der Abgabenerhebung."
            },
            u35: {
                title: "Rechtlich komplett wasserdicht!",
                text: "Früher gab es Ausnahmen für Immobilienbesitzer. Das ZIAG heilt das BVerfG-Urteil von 1995: Immobilien und Wertpapiere werden gleich bewertet. Keine Schlupflöcher mehr.",
                legal: "Das Bundesverfassungsgericht verlangte Gleichbehandlung aller Vermögenswerte. Das ZIAG löst dies digital durch Echtzeit-Kataster-AVMs. Absolut sicher."
            }
        }
    };

    // --- INITIALIZATION ---
    function init() {
        setupEventListeners();
        calculateZIAG();
        updateLawCommentary();
        updateCarousel();
        initCharts();
        initAnimations();
    }

    // --- GSAP ENTRANCE ANIMATIONS (PREMIUM VISUAL EFFECT) ---
    function initAnimations() {
        // Only run animations if GSAP is loaded
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();
            
            tl.from('.campaign-badge', { opacity: 0, y: -20, duration: 0.6, ease: 'power3.out' });
            tl.from('.hero-title span', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', stagger: 0.15 }, '-=0.3');
            tl.from('.hero-description', { opacity: 0, y: 15, duration: 0.6, ease: 'power3.out' }, '-=0.4');
            tl.from('.hero-buttons', { opacity: 0, y: 15, duration: 0.6, ease: 'power3.out' }, '-=0.4');
            tl.from('.hero-stats-card', { opacity: 0, x: 40, duration: 1.0, ease: 'power3.out' }, '-=0.8');
            
            // Subtle floating motion for the glass card
            gsap.to('.hero-stats-card', {
                y: -8,
                duration: 4,
                ease: 'power1.inOut',
                yoyo: true,
                repeat: -1
            });
        }
    }

    // --- EVENT LISTENERS ---
    function setupEventListeners() {
        // Perspective Toggle
        perspectiveSwitch.addEventListener('click', togglePerspective);

        // Calculator Inputs
        sliderPrivate.addEventListener('input', (e) => {
            state.privateWealth = parseInt(e.target.value);
            inputManualPrivate.value = state.privateWealth;
            displayPrivate.textContent = formatCurrency(state.privateWealth);
            calculateZIAG();
        });
        
        inputManualPrivate.addEventListener('input', (e) => {
            let val = parseInt(e.target.value) || 0;
            state.privateWealth = val;
            sliderPrivate.value = Math.min(val, 150000000);
            displayPrivate.textContent = formatCurrency(val);
            calculateZIAG();
        });

        sliderBusiness.addEventListener('input', (e) => {
            state.businessWealth = parseInt(e.target.value);
            inputManualBusiness.value = state.businessWealth;
            displayBusiness.textContent = formatCurrency(state.businessWealth);
            calculateZIAG();
        });
        
        inputManualBusiness.addEventListener('input', (e) => {
            let val = parseInt(e.target.value) || 0;
            state.businessWealth = val;
            sliderBusiness.value = Math.min(val, 100000000);
            displayBusiness.textContent = formatCurrency(val);
            calculateZIAG();
        });

        checkMarried.addEventListener('change', (e) => {
            state.isMarried = e.target.checked;
            calculateZIAG();
        });

        inputChildren.addEventListener('input', (e) => {
            state.numChildren = Math.max(0, parseInt(e.target.value) || 0);
            calculateZIAG();
        });

        sliderIncome.addEventListener('input', (e) => {
            state.income = parseInt(e.target.value);
            displayIncome.textContent = formatCurrency(state.income);
            calculateZIAG();
        });

        // Law Accordion
        accordionItems.forEach(item => {
            const trigger = item.querySelector('.accordion-trigger');
            trigger.addEventListener('click', () => {
                const isAlreadyActive = item.classList.contains('active');
                
                // Close all
                accordionItems.forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
                });
                
                if (!isAlreadyActive) {
                    item.classList.add('active');
                    trigger.setAttribute('aria-expanded', 'true');
                    state.activeLawSection = item.getAttribute('data-section');
                    updateLawCommentary();
                }
            });
        });

        // Myths Carousel Navigation
        btnPrevMyth.addEventListener('click', prevSlide);
        btnNextMyth.addEventListener('click', nextSlide);
        
        mythIndicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                state.carouselIndex = parseInt(e.target.getAttribute('data-slide'));
                updateCarousel();
            });
        });

        // Petition Form Submission
        petitionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            petitionForm.classList.add('hidden');
            petitionSuccess.classList.remove('hidden');
        });
    }

    // --- CHART.JS VISUALIZATIONS (DYNAMICS) ---
    function initCharts() {
        if (typeof Chart === 'undefined') return;

        // --- CHART 1: WEALTH INEQUALITY ---
        const ctxWealth = document.getElementById('wealth-chart').getContext('2d');
        const wealthColors = getWealthChartColors();
        const fontColor = state.perspective === 'u35' ? '#ffffff' : '#475569';
        
        wealthChart = new Chart(ctxWealth, {
            type: 'doughnut',
            data: {
                labels: ['Reichstes 1%', 'Nächste 9%', 'Restliche 90%'],
                datasets: [{
                    data: [40, 45, 15],
                    backgroundColor: wealthColors,
                    borderWidth: state.perspective === 'u35' ? 2 : 1,
                    borderColor: state.perspective === 'u35' ? '#0c0c0c' : '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: fontColor,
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
            }
        });

        // --- CHART 2: ZIAG FUND SPENDING ALLOCATION ---
        const ctxSpend = document.getElementById('budget-spend-chart').getContext('2d');
        const spendColors = getSpendChartColors();
        
        budgetChart = new Chart(ctxSpend, {
            type: 'polarArea',
            data: {
                labels: ['Infrastruktur', 'Klima & Energie', 'Bildung & Schulen', 'Mittelschicht-Entlastung'],
                datasets: [{
                    data: [15, 12, 10, 3], // Billions €
                    backgroundColor: spendColors,
                    borderWidth: state.perspective === 'u35' ? 2 : 1,
                    borderColor: state.perspective === 'u35' ? '#0c0c0c' : '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        ticks: {
                            display: false
                        },
                        grid: {
                            color: state.perspective === 'u35' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: fontColor,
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
            }
        });
    }

    function getWealthChartColors() {
        if (state.perspective === 'u35') {
            return ['#84cc16', '#f97316', '#171717']; // Lime Green, Neon Orange, Charcoal
        }
        return ['#0d9488', '#475569', '#cbd5e1']; // Teal, Slate Gray, Light Gray
    }

    function getSpendChartColors() {
        if (state.perspective === 'u35') {
            // Neon U35 Brat colors
            return [
                'rgba(132, 204, 22, 0.8)',  // Lime
                'rgba(163, 230, 53, 0.7)',  // Light Lime
                'rgba(249, 115, 22, 0.8)',  // Orange
                'rgba(234, 88, 12, 0.7)'    // Red Orange
            ];
        }
        // Corporate Stabilität colors
        return [
            'rgba(13, 148, 136, 0.85)',  // Teal
            'rgba(16, 185, 129, 0.85)',  // Emerald
            'rgba(6, 182, 212, 0.85)',   // Cyan
            'rgba(245, 158, 11, 0.85)'   // Orange
        ];
    }

    // --- LOGIC: PERSPECTIVE TOGGLE (STABILITÄT VS BRAT) ---
    function togglePerspective() {
        if (state.perspective === 'stability') {
            state.perspective = 'u35';
            body.classList.remove('perspective-stability');
            body.classList.add('perspective-u35');
            perspectiveSwitch.setAttribute('aria-checked', 'true');
        } else {
            state.perspective = 'stability';
            body.classList.remove('perspective-u35');
            body.classList.add('perspective-stability');
            perspectiveSwitch.setAttribute('aria-checked', 'false');
        }
        
        updatePerspectiveTexts();
        updateLawCommentary();
        updateChartColors();
        calculateZIAG(); // Recalculate to update values & styling
        
        // Trigger a subtle GSAP transition on page titles when morphing
        if (typeof gsap !== 'undefined') {
            gsap.from('.hero-title span', { opacity: 0.5, scale: 0.98, duration: 0.4, ease: 'power2.out' });
        }
    }

    function updateChartColors() {
        if (!wealthChart || !budgetChart) return;

        const wealthColors = getWealthChartColors();
        const spendColors = getSpendChartColors();
        const fontColor = state.perspective === 'u35' ? '#ffffff' : '#475569';
        const gridColor = state.perspective === 'u35' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
        const borderColor = state.perspective === 'u35' ? '#0c0c0c' : '#ffffff';
        const borderWidth = state.perspective === 'u35' ? 2 : 1;

        // Update Wealth Chart
        wealthChart.data.datasets[0].backgroundColor = wealthColors;
        wealthChart.data.datasets[0].borderColor = borderColor;
        wealthChart.data.datasets[0].borderWidth = borderWidth;
        wealthChart.options.plugins.legend.labels.color = fontColor;
        wealthChart.update('active');

        // Update Spend Chart
        budgetChart.data.datasets[0].backgroundColor = spendColors;
        budgetChart.data.datasets[0].borderColor = borderColor;
        budgetChart.data.datasets[0].borderWidth = borderWidth;
        budgetChart.options.plugins.legend.labels.color = fontColor;
        budgetChart.options.scales.r.grid.color = gridColor;
        budgetChart.update('active');
    }

    function updatePerspectiveTexts() {
        // Morph all elements that have perspective-specific content attributes
        const morphElements = document.querySelectorAll('[data-stability][data-brat]');
        morphElements.forEach(el => {
            const currentMode = state.perspective;
            if (currentMode === 'u35') {
                el.textContent = el.getAttribute('data-brat');
            } else {
                el.textContent = el.getAttribute('data-stability');
            }
        });
    }

    // --- LOGIC: ZIAG TAX CALCULATOR ENGINE ---
    function calculateZIAG() {
        // 1. Calculate Freibeträge (§ 4)
        const baseFreibetrag = state.isMarried ? 20000000 : 10000000;
        const childBonus = state.numChildren * 1000000;
        const totalPrivateFreibetrag = baseFreibetrag + childBonus;
        
        // 2. Business Exemptions (§ 5)
        const businessFreibetrag = 25000000; // up to €25M fully free
        
        // Update display limits in exemption breakdown card
        resExemptPersonal.textContent = formatCurrency(totalPrivateFreibetrag) + ' €';
        resExemptBusiness.textContent = formatCurrency(businessFreibetrag) + ' €';
        resTotalWealth.textContent = formatCurrency(state.privateWealth + state.businessWealth) + ' €';
        
        // 3. Taxable Wealth
        const taxablePrivate = Math.max(0, state.privateWealth - totalPrivateFreibetrag);
        const taxableBusiness = Math.max(0, state.businessWealth - businessFreibetrag);
        const totalTaxable = taxablePrivate + taxableBusiness;
        
        if (totalTaxable <= 0) {
            // Exemption View
            viewExempt.classList.remove('hidden');
            viewTaxed.classList.add('hidden');
        } else {
            // Taxed View
            viewExempt.classList.add('hidden');
            viewTaxed.classList.remove('hidden');
            
            // Compute Progressive Tax (§ 6)
            let calculatedTax = 0;
            
            // Tier 1: 1.0% up to 100M
            const tier1Limit = 100000000;
            const tier1Taxable = Math.min(totalTaxable, tier1Limit);
            calculatedTax += tier1Taxable * 0.01;
            
            // Tier 2: 1.5% up to 500M
            if (totalTaxable > tier1Limit) {
                const tier2Limit = 500000000;
                const tier2Taxable = Math.min(totalTaxable, tier2Limit) - tier1Limit;
                calculatedTax += tier2Taxable * 0.015;
            }
            
            // Tier 3: 2.0% above 500M
            const tier2Limit = 500000000;
            if (totalTaxable > tier2Limit) {
                const tier3Taxable = totalTaxable - tier2Limit;
                calculatedTax += tier3Taxable * 0.02;
            }
            
            // 4. Belastungsobergrenze (§ 7) Capping
            // Approximate Income Tax (Germany progressive rate)
            const incomeTaxEst = estimateGermanIncomeTax(state.income);
            const cappingLimit = state.income * 0.60; // 60% of total income
            
            let isCapped = false;
            let finalTax = calculatedTax;
            
            if ((calculatedTax + incomeTaxEst) > cappingLimit) {
                finalTax = Math.max(0, cappingLimit - incomeTaxEst);
                isCapped = true;
            }
            
            // If income is under basic allowance, alert user they can request zinslose Stundung
            const stundungPossible = state.income < 11784; // German basic allowance 2026/2027 approx
            
            // 5. Update Results UI
            animateNumber(resTaxAmount, finalTax, 500);
            
            // Effective Rate display
            const totalWealth = state.privateWealth + state.businessWealth;
            const effectiveRate = (finalTax / totalWealth) * 100;
            resEffectiveRate.textContent = effectiveRate.toFixed(2) + '%';
            
            // Progress Bar Visual Fill (cap visual at 2% representing max rate)
            const barPercent = Math.min(100, (effectiveRate / 2.0) * 100);
            taxProgressBar.style.width = barPercent + '%';
            
            // Handle Capping warning
            if (isCapped) {
                cappingAlert.classList.remove('hidden');
                cappingAlert.innerHTML = `<strong>⚠️ Belastungsobergrenze greift!</strong> Die Abgabe wurde auf 60% Ihres Einkommens gekappt (§ 7 ZIAG). Sie sparen dadurch ${formatCurrency(calculatedTax - finalTax)} €.` ;
            } else if (stundungPossible) {
                cappingAlert.classList.remove('hidden');
                cappingAlert.innerHTML = `<strong>ℹ️ Zinslose Stundung möglich!</strong> Da Ihr Einkommen unter dem Grundfreibetrag liegt, kann die Abgabe gestundet werden (§ 7 ZIAG).`;
            } else {
                cappingAlert.classList.add('hidden');
            }
            
            // 6. Update Funded Infrastructure Equivalences
            updateConversions(finalTax);
        }
    }

    // Modern Income Tax Estimator
    function estimateGermanIncomeTax(income) {
        if (income <= 11784) return 0;
        if (income <= 66000) {
            // linear progressive estimate
            return (income - 11784) * 0.26;
        }
        if (income <= 277000) {
            return income * 0.42 - 9500;
        }
        return income * 0.45 - 17800;
    }

    // Animate large numbers on change (silky smooth counter ticking)
    function animateNumber(element, targetValue, duration) {
        const start = parseInt(element.textContent.replace(/\./g, '')) || 0;
        const range = targetValue - start;
        let startTimestamp = null;
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentVal = Math.floor(progress * range + start);
            element.textContent = formatCurrency(currentVal);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = formatCurrency(Math.floor(targetValue));
            }
        };
        window.requestAnimationFrame(step);
    }

    // Translate euros to local infrastructure units
    function updateConversions(taxAmount) {
        // Values based on realistic approximate pricing:
        // Modernized classroom: €50,000
        const classrooms = Math.floor(taxAmount / 50000);
        // Annual transport ticket subvention: €365
        const tickets = Math.floor(taxAmount / 365);
        // Wind turbine: €3,000,000 (computed as percentage fraction)
        const turbines = (taxAmount / 3000000).toFixed(2);
        // Nurse salary: €45,000
        const nurses = Math.floor(taxAmount / 45000);
        
        resSchools.textContent = formatNumber(classrooms);
        resTickets.textContent = formatNumber(tickets);
        resTurbines.textContent = turbines;
        resNurses.textContent = formatNumber(nurses);
    }

    // --- LOGIC: DYNAMIC LAW EXPLANATION ---
    function updateLawCommentary() {
        const sec = state.activeLawSection;
        const currentPerspective = state.perspective;
        const db = lawCommentary[sec];
        
        if (!db) return;
        
        const content = db[currentPerspective];
        
        // Apply smooth GSAP opacity transition to commentaries if GSAP is available
        if (typeof gsap !== 'undefined' && commentaryBox.children.length > 0) {
            gsap.to('#commentary-box', {
                opacity: 0,
                y: -5,
                duration: 0.2,
                onComplete: () => {
                    renderCommentaryHTML(content, currentPerspective);
                    gsap.to('#commentary-box', { opacity: 1, y: 0, duration: 0.3 });
                }
            });
        } else {
            renderCommentaryHTML(content, currentPerspective);
        }
    }

    function renderCommentaryHTML(content, currentPerspective) {
        commentaryBox.innerHTML = `
            <div class="commentary-item active">
                <div class="bubble-section">
                    <h5>🗣️ ${currentPerspective === 'u35' ? 'Klartext-Übersetzung' : 'Übersetzung in Klartext'}</h5>
                    <p>${content.text}</p>
                </div>
                <div class="bubble-section">
                    <h5>⚖️ ${currentPerspective === 'u35' ? 'Warum das safe ist' : 'Begründung des Gesetzgebers'}</h5>
                    <p>${content.legal}</p>
                </div>
            </div>
        `;
    }

    // --- LOGIC: LOBBY MYTH BUSTER CAROUSEL ---
    function nextSlide() {
        state.carouselIndex = (state.carouselIndex + 1) % 3;
        updateCarousel();
    }
    
    function prevSlide() {
        state.carouselIndex = (state.carouselIndex - 1 + 3) % 3;
        updateCarousel();
    }

    function updateCarousel() {
        // Shift track by percentage based on slide count (3 slides)
        const pct = -33.333 * state.carouselIndex;
        mythsTrack.style.transform = `translateX(${pct}%)`;
        
        // Update dots indicators
        mythIndicators.forEach((ind, i) => {
            if (i === state.carouselIndex) {
                ind.classList.add('active');
            } else {
                ind.classList.remove('active');
            }
        });
    }

    // --- HELPER FUNCTIONS ---
    function formatCurrency(val) {
        return new Intl.NumberFormat('de-DE').format(val);
    }
    
    function formatNumber(val) {
        return new Intl.NumberFormat('de-DE').format(val);
    }

    // Start running
    init();
});
