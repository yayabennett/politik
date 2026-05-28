import React, { useState, useEffect } from 'react';

// Custom Hook to animate ticking numbers in pure React
function useAnimatedNumber(targetValue, duration = 400) {
  const [currentVal, setCurrentVal] = useState(targetValue);
  
  useEffect(() => {
    let startTimestamp = null;
    const startValue = currentVal;
    const range = targetValue - startValue;
    if (range === 0) return;
    
    let animationFrameId;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCurrentVal(Math.floor(progress * range + startValue));
      
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCurrentVal(targetValue);
      }
    };
    
    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [targetValue]);
  
  return currentVal;
}

export default function Calculator() {
  // --- STATE ---
  const [privateWealth, setPrivateWealth] = useState(1000000);
  const [businessWealth, setBusinessWealth] = useState(0);
  const [isMarried, setIsMarried] = useState(false);
  const [numChildren, setNumChildren] = useState(0);
  const [income, setIncome] = useState(100000);

  // --- CALCULATOR ENGINE LOGIC ---
  const baseFreibetrag = isMarried ? 20000000 : 10000000;
  const childBonus = numChildren * 1000000;
  const totalPrivateFreibetrag = baseFreibetrag + childBonus;
  const businessFreibetrag = 25000000;

  const totalWealth = privateWealth + businessWealth;
  const taxablePrivate = Math.max(0, privateWealth - totalPrivateFreibetrag);
  const taxableBusiness = Math.max(0, businessWealth - businessFreibetrag);
  const totalTaxable = taxablePrivate + taxableBusiness;

  // Progressive Tax Formula (§ 6)
  let calculatedTax = 0;
  if (totalTaxable > 0) {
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
    if (totalTaxable > 500000000) {
      const tier3Taxable = totalTaxable - 500000000;
      calculatedTax += tier3Taxable * 0.02;
    }
  }

  // Capping § 7
  function estimateGermanIncomeTax(inc) {
    if (inc <= 11784) return 0;
    if (inc <= 66000) return (inc - 11784) * 0.26;
    if (inc <= 277000) return inc * 0.42 - 9500;
    return inc * 0.45 - 17800;
  }

  const incomeTaxEst = estimateGermanIncomeTax(income);
  const cappingLimit = income * 0.60;
  
  let isCapped = false;
  let finalTax = calculatedTax;
  if (totalTaxable > 0 && (calculatedTax + incomeTaxEst) > cappingLimit) {
    finalTax = Math.max(0, cappingLimit - incomeTaxEst);
    isCapped = true;
  }

  const stundungPossible = income < 11784;
  const isTaxed = totalTaxable > 0;

  // Animated final tax value
  const animatedTax = useAnimatedNumber(finalTax, 400);

  // Format currency helpers
  const formatCurrency = (val) => new Intl.NumberFormat('de-DE').format(val);
  const formatNumber = (val) => new Intl.NumberFormat('de-DE').format(val);

  // Social Impact Equivalences
  const classrooms = Math.floor(finalTax / 50000);
  const tickets = Math.floor(finalTax / 365);
  const turbines = (finalTax / 3000000).toFixed(2);
  const nurses = Math.floor(finalTax / 45000);

  const effectiveRate = totalWealth > 0 ? (finalTax / totalWealth) * 100 : 0;
  const barPercent = Math.min(100, (effectiveRate / 2.0) * 100);

  return (
    <section className="calculator-section" id="calculator">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            Der interaktive Fairshare-Rechner
          </h2>
          <p className="section-subtitle">
            Berechnen Sie die geplante Abgabe und vergleichen Sie den Schutz Ihres Eigenheims.
          </p>
        </div>
        
        <div className="calculator-grid">
          
          {/* Inputs */}
          <div className="glass-card calculator-input-card">
            <h3>Parameter eingeben</h3>
            
            <div className="input-group">
              <label htmlFor="input-private-wealth">Privates Nettovermögen (€)</label>
              <div className="range-value-display">
                <span>{formatCurrency(privateWealth)}</span> €
              </div>
              <div className="calculator-presets">
                <button type="button" className="preset-btn" onClick={() => { setPrivateWealth(1200000); setBusinessWealth(0); setIsMarried(false); setNumChildren(0); setIncome(65000); }}>Standardbürger (1,2 Mio. €)</button>
                <button type="button" className="preset-btn" onClick={() => { setPrivateWealth(12000000); setBusinessWealth(0); setIsMarried(false); setNumChildren(0); setIncome(180000); }}>Moderner Millionär (12 Mio. €)</button>
                <button type="button" className="preset-btn" onClick={() => { setPrivateWealth(35000000); setBusinessWealth(20000000); setIsMarried(true); setNumChildren(2); setIncome(480000); }}>Unternehmer-Familie (55 Mio. €)</button>
                <button type="button" className="preset-btn" onClick={() => { setPrivateWealth(120000000); setBusinessWealth(60000000); setIsMarried(true); setNumChildren(3); setIncome(1200000); }}>Höchstvermögen (180 Mio. €)</button>
              </div>
              <input 
                type="range" 
                id="input-private-wealth" 
                min="0" 
                max="150000000" 
                step="100000" 
                value={privateWealth}
                onChange={(e) => setPrivateWealth(parseInt(e.target.value))}
              />
              <div className="range-ticks">
                <span>0</span>
                <span>10 Mio. €</span>
                <span>50 Mio. €</span>
                <span>100 Mio. €</span>
                <span>150 Mio. €+</span>
              </div>
              <div className="manual-input-wrapper">
                <input 
                  type="number" 
                  value={privateWealth} 
                  onChange={(e) => setPrivateWealth(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="Exakten Wert eingeben"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="input-business-wealth">Produktives Betriebsvermögen (€)</label>
              <div className="range-value-display">
                <span>{formatCurrency(businessWealth)}</span> €
              </div>
              <input 
                type="range" 
                id="input-business-wealth" 
                min="0" 
                max="100000000" 
                step="500000" 
                value={businessWealth}
                onChange={(e) => setBusinessWealth(parseInt(e.target.value))}
              />
              <div className="range-ticks">
                <span>0</span>
                <span>25 Mio. €</span>
                <span>50 Mio. €</span>
                <span>100 Mio. €+</span>
              </div>
              <div className="manual-input-wrapper">
                <input 
                  type="number" 
                  value={businessWealth} 
                  onChange={(e) => setBusinessWealth(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="Exakten Wert eingeben"
                />
              </div>
            </div>

            <div className="grid grid-2 checkbox-grid">
              <div className="checkbox-wrapper">
                <input 
                  type="checkbox" 
                  id="input-married"
                  checked={isMarried}
                  onChange={(e) => setIsMarried(e.target.checked)}
                />
                <label htmlFor="input-married">
                  Zusammenveranlagung <br />
                  <small className="text-muted">(Verdoppelt den Freibetrag)</small>
                </label>
              </div>
              <div className="number-wrapper">
                <label htmlFor="input-children">Minderjährige Kinder</label>
                <input 
                  type="number" 
                  id="input-children" 
                  min="0" 
                  max="10" 
                  value={numChildren}
                  onChange={(e) => setNumChildren(Math.max(0, parseInt(e.target.value) || 0))}
                />
              </div>
            </div>

            <div className="input-group mt-3 border-top pt-3">
              <label htmlFor="input-income">
                Jährliches Gesamteinkommen (€) <br />
                <small className="text-muted">Für Belastungsobergrenze (§ 7) & Capping</small>
              </label>
              <div className="range-value-display">
                <span>{formatCurrency(income)}</span> €
              </div>
              <input 
                type="range" 
                id="input-income" 
                min="10000" 
                max="10000000" 
                step="10000" 
                value={income}
                onChange={(e) => setIncome(parseInt(e.target.value))}
              />
            </div>
          </div>
          
          {/* Outputs */}
          <div className="glass-card calculator-results-card" id="calculator-results">
            
            {/* 1. Exempt Reassurance View */}
            {!isTaxed && (
              <div className="results-view view-exempt">
                <div className="exempt-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h4>
                  Sie zahlen keinen Cent Abgabe!
                </h4>
                
                <div className="exempt-explanation">
                  <p>
                    Ihr Gesamtvermögen liegt unter dem persönlichen Freibetrag. Die Fairshare-Abgabe ist so konstruiert, dass sie ausschließlich die obersten 0,5 % der absoluten Höchstvermögen erfasst.
                  </p>
                </div>

                <div className="freibetrag-breakdown">
                  <h5>Deine Freibeiträge & Grenzen:</h5>
                  <ul className="freibetrag-list">
                    <li>Persönlicher Freibetrag: <strong>{formatCurrency(totalPrivateFreibetrag)} €</strong></li>
                    <li>Betriebsvermögens-Schutz: <strong>{formatCurrency(businessFreibetrag)} €</strong></li>
                    <li>Weltweites Vermögen: <span>{formatCurrency(totalWealth)} €</span></li>
                  </ul>
                </div>
              </div>
            )}

            {/* 2. Taxed Progressive View */}
            {isTaxed && (
              <div className="results-view view-taxed">
                <div className="tax-badge">
                  <span>Beitragspflichtig</span>
                </div>
                <h4>
                  Berechneter Jahresbeitrag
                </h4>
                
                <div className="tax-value-wrapper">
                  <span className="tax-value text-gradient">{formatCurrency(animatedTax)}</span> 
                  <span className="tax-val-unit"> € / Jahr</span>
                </div>
                
                <div className="progress-bar-container">
                  <div className="progress-label">Effektive Abgabelast: <span>{effectiveRate.toFixed(2)}%</span></div>
                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${barPercent}%` }}></div>
                  </div>
                </div>

                {isCapped && (
                  <div className="capping-alert">
                    <strong>⚠️ Belastungsobergrenze greift!</strong> Die Abgabe wurde auf 60% Ihres Einkommens gekappt (§ 7 des Gesetzes). Sie sparen dadurch {formatCurrency(calculatedTax - finalTax)} €.
                  </div>
                )}

                {!isCapped && stundungPossible && (
                  <div className="capping-alert">
                    <strong>ℹ️ Zinslose Stundung möglich!</strong> Da Ihr Einkommen unter dem Grundfreibetrag liegt, kann die Abgabe gestundet werden (§ 7 des Gesetzes).
                  </div>
                )}

                {/* Impact Conversions */}
                <div className="impact-conversions">
                  <h5>
                    Gesellschaftlicher Mehrwert Ihres Beitrags:
                  </h5>
                  <div className="impact-grid">
                    <div className="impact-item">
                      <span className="impact-icon">🏫</span>
                      <div className="impact-details">
                        <div className="impact-num">{formatNumber(classrooms)}</div>
                        <div className="impact-txt">Modernisierte Klassenzimmer</div>
                      </div>
                    </div>
                    <div className="impact-item">
                      <span className="impact-icon">🚌</span>
                      <div className="impact-details">
                        <div className="impact-num">{formatNumber(tickets)}</div>
                        <div className="impact-txt">ÖPNV-Jahrestickets subventioniert</div>
                      </div>
                    </div>
                    <div className="impact-item">
                      <span className="impact-icon">💨</span>
                      <div className="impact-details">
                        <div className="impact-num">{turbines}</div>
                        <div className="impact-txt">Windkraftanlagen co-finanziert</div>
                      </div>
                    </div>
                    <div className="impact-item">
                      <span className="impact-icon">🩺</span>
                      <div className="impact-details">
                        <div className="impact-num">{formatNumber(nurses)}</div>
                        <div className="impact-txt">Pflegekräfte-Jahresgehälter</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
