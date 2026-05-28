import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Budget from './components/Budget';
import Calculator from './components/Calculator';
import LawExplorer from './components/LawExplorer';
import MythBuster from './components/MythBuster';
import Team from './components/Team';
import Petition from './components/Petition';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Dynamic Glow Backdrops */}
      <div className="glow-bg">
        <div className="glow-1"></div>
        <div className="glow-2"></div>
      </div>

      {/* Assembly of Modular Components */}
      <Header />
      
      <main>
        <Hero />
        <Problem />
        <Budget />
        <Calculator />
        <LawExplorer />
        <MythBuster />
        <Team />
        <Petition />
      </main>

      <Footer />
    </>
  );
}
