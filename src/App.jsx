import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Budget from './components/Budget';
import Calculator from './components/Calculator';
import LawExplorer from './components/LawExplorer';
import MythBuster from './components/MythBuster';
import Petition from './components/Petition';
import Footer from './components/Footer';

export default function App() {
  // Global demographic perspective state
  const [perspective, setPerspective] = useState('stability'); // 'stability' | 'u35'

  // Sync state changes with document body class to trigger CSS variable transitions
  useEffect(() => {
    const body = document.body;
    if (perspective === 'u35') {
      body.classList.remove('perspective-stability');
      body.classList.add('perspective-u35');
    } else {
      body.classList.remove('perspective-u35');
      body.classList.add('perspective-stability');
    }
  }, [perspective]);

  const togglePerspective = () => {
    setPerspective((prev) => (prev === 'stability' ? 'u35' : 'stability'));
  };

  return (
    <>
      {/* Dynamic Glow Backdrops */}
      <div className="glow-bg">
        <div className="glow-1"></div>
        <div className="glow-2"></div>
      </div>

      {/* Assembly of Modular Components */}
      <Header perspective={perspective} togglePerspective={togglePerspective} />
      
      <main>
        <Hero perspective={perspective} />
        <Problem perspective={perspective} />
        <Budget perspective={perspective} />
        <Calculator perspective={perspective} />
        <LawExplorer perspective={perspective} />
        <MythBuster perspective={perspective} />
        <Petition perspective={perspective} />
      </main>

      <Footer />
    </>
  );
}
