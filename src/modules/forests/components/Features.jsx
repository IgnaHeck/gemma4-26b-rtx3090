import React from 'react';
import '../ForestsLanding.css';

const features = [
  {
    title: 'Biodiversity',
    description: 'Forests are home to millions of species of plants, animals, and microorganisms.',
    icon: '🌳'
  },
  {
    title: 'Climate Regulation',
    description: 'Trees absorb carbon dioxide and release oxygen, helping to regulate the Earth\'s climate.',
    icon: '☁️'
  },
  {
    title: 'Water Cycle',
    description: 'Forests play a crucial role in the water cycle by absorbing and releasing water.',
    icon: '💧'
  }
];

function Features() {
  return (
    <section className="features">
      <h2>Forest Wonders</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;