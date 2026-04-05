import React from 'react';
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
        {infoItems.map((item, index) => (
          <div key={index} className="info-item">
            <h3>{item.title}</h3>
            <p>{item.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Info;