import React from 'react';
import './WireframeCard.css';

const WireframeCard = ({ title, children }) => (
  <section className="wireframeCard">
    <header className="wireframeCard__header">
      <h2>{title}</h2>
    </header>
    <div className="wireframeCard__body">{children}</div>
  </section>
);

export default WireframeCard;
