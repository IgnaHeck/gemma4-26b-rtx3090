import React from 'react';
import { motion } from 'framer-motion';
import { TreeDeciduous, CloudRain, Droplets, Sparkles } from 'lucide-react';
import '../ForestsLanding.css';

const features = [
  {
    title: 'Biodiversity',
    description: 'Forests are home to millions of species of plants, animals, and microorganisms.',
    icon: <TreeDeciduous size={40} />
  },
  {
    title: 'Climate Regulation',
    description: 'Trees absorb carbon dioxide and release oxygen, helping to regulate the Earth\'s climate.',
    icon: <CloudRain size={40} />
  },
  {
    title: 'Water Cycle',
    description: 'Forests play a crucial role in the water cycle by absorbing and releasing water.',
    icon: <Droplets size={40} />
  }
];

function Features() {
  return (
    <section className="features">
      <div className="features-container">
        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Forest Wonders</h2>
        </motion.div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;