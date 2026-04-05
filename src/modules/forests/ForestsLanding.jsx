import React from 'react';
import './ForestsLanding.css';
import Hero from './components/Hero';
import Features from './components/Features';
import Info from './components/Info';

function ForestsLanding() {
  return (
    <div className="forests-landing">
      <Hero />
      <Features />
      <Info />
    </div>
  );
}

export default ForestsLanding;