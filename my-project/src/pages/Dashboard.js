import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Dashboard = ({ userName, points, onNavigate }) => (
  <WireframeCard title="EcoRecicla">
    <div className="wireframeCenter">
      <div className="wireframeBlock big">
        <div className="wireframeBlockTitle">Puntos Ecológicos</div>
        <div className="wireframeBlockValue">{points}</div>
      </div>

      <button className="wireframeButton" type="button" onClick={() => onNavigate('Recolección')}>
        Programar Recolección
      </button>

      <button className="wireframeButton" type="button" onClick={() => onNavigate('Centers')}>
        Centros de Reciclaje
      </button>

      <button className="wireframeButton" type="button" onClick={() => onNavigate('Stats')}>
        Ver Estadísticas
      </button>

      <button className="wireframeButton" type="button" onClick={() => onNavigate('Profile')}>
        Mi Perfil
      </button>
    </div>
  </WireframeCard>
);

export default Dashboard;
