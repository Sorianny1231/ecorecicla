import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Schedule = ({ events, onToggleRegister }) => (
  <WireframeCard title="Programación">
    <div className="wireframeList">
      {events.map((event) => (
        <div key={event.id} className="wireframeItem">
          <div>
            <strong>{event.title}</strong>
            <div className="muted">{event.date}</div>
          </div>
          <button className="wireframeButton" type="button" onClick={() => onToggleRegister(event.id)}>
            {event.registered ? 'Anulado' : 'Me apunto'}
          </button>
        </div>
      ))}
    </div>
  </WireframeCard>
);

export default Schedule;
