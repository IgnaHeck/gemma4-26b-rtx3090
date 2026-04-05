import React from 'react';
import { motion } from 'framer-motion';
import '../ForestsLanding.css';

const infoItems = [
  {
    title: 'The Importance of Trees',
    content: 'Trees are the lungs of our planet. They provide us with oxygen, food, and shelter while also fighting climate change by absorbing carbon dioxide.'
  },
  {
    title: 'Forest Ecosystems',
    content: 'A forest is more than just a collection of trees; it is a complex web of life where every organism plays a vital role in maintaining balance.'
  }
];

function Info() {
  return (
    <section className="info">
      <div className="info-container">
        <motion.div
          className="info-content"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {infoItems.map((item, index) => (
            <motion.div
              key={index}
              className="info-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
            >
              <h3>{item.title}</h3>
              <p>{item.content}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          className="info-image-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <div className="info-image-placeholder">
            <span style={{ fontSize: '5rem', opacity: 0.5 }}>🌲</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Info;