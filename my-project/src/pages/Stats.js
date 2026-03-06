import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Stats = ({ stats }) => (
  <WireframeCard title="Estadísticas">
    <div className="wireframeGrid">
      <div className="wireframeBlock">
        <strong>Total eventos</strong>
        <div>{stats.totalEvents}</div>
      </div>
      <div className="wireframeBlock">
        <strong>Eventos registrados</strong>
        <div>{stats.registered}</div>
      </div>
      <div className="wireframeBlock">
        <strong>Puntos acumulados</strong>
        <div>{stats.totalPoints} pts</div>
      </div>
      <div className="wireframeBlock">
        <strong>Impacto estimado</strong>
        <div>{stats.impact} kg CO₂</div>
      </div>
    </div>
  </WireframeCard>
);

export default Stats;
