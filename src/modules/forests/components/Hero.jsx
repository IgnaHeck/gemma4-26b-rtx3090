import React from 'react';
import { motion } from 'framer-motion';
import { TreeDeciduous, CloudRain, Droplets, Sparkles } from 'lucide-react';
import '../ForestsLanding.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          The Magic of Forests
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          Discover the ancient wisdom and breathtaking beauty of our woodland worlds.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <button className="cta-button">Explore More</button>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;