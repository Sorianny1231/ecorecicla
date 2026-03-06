import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Points = ({ points, history, onAdd, onRedeem }) => (
  <WireframeCard title="Puntos ecológicos">
    <div className="wireframeBlock">
      <div className="wireframeBlockTitle">Balance</div>
      <div className="wireframeBlockValue">{points} pts</div>
    </div>

    <div className="wireframeGrid">
      <div className="wireframeBlock">
        <strong>Sumar</strong>
        <button className="wireframeButton" type="button" onClick={() => onAdd(50)}>
          +50 pts
        </button>
      </div>
      <div className="wireframeBlock">
        <strong>Canjear</strong>
        <button className="wireframeButton" type="button" onClick={() => onRedeem(40)}>
          -40 pts
        </button>
      </div>
    </div>

    <div className="wireframeBlock">
      <strong>Historial</strong>
      {history.length ? (
        <ul className="wireframeList">
          {history.slice(0, 5).map((entry) => (
            <li key={entry.id}>
              <span className="muted">{entry.date}</span>
              <span>{entry.description}</span>
              <span>{entry.amount > 0 ? `+${entry.amount}` : entry.amount} pts</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="muted">Sin movimientos</div>
      )}
    </div>
  </WireframeCard>
);

export default Points;
