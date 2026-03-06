import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Profile = ({
  profile,
  points,
  events,
  centers,
  favoriteCenterIds = [],
  onToggleFavorite,
  onToggleEvent,
  onUpdate,
  onLogout,
}) => {
  const [local, setLocal] = React.useState(profile);

  React.useEffect(() => {
    setLocal(profile);
  }, [profile]);

  const handleChange = (field) => (e) => {
    setLocal(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = () => {
    onUpdate(local);
  };

  const registeredEvents = events.filter(e => e.registered);
  const favoriteCenters = centers.filter(c => favoriteCenterIds.includes(c.id));

  return (
    <WireframeCard title="Perfil">
      <div className="wireframeBlock">
        <strong>Datos personales</strong>
        <div className="wireframeField">
          <label>Nombre</label>
          <input className="wireframeInput" value={local.name} onChange={handleChange('name')} />
        </div>
        <div className="wireframeField">
          <label>Correo</label>
          <input className="wireframeInput" value={local.email} onChange={handleChange('email')} />
        </div>
        <button className="wireframeButton" type="button" onClick={handleSave}>
          Guardar cambios
        </button>
      </div>

      <div className="wireframeBlock">
        <strong>Resumen</strong>
        <div className="muted">Puntos acumulados: {points} pts</div>
        <div className="muted">Eventos confirmados: {registeredEvents.length}</div>
        <div className="muted">Centros favoritos: {favoriteCenters.length}</div>
      </div>

      <div className="wireframeBlock">
        <strong>Eventos registrados</strong>
        {registeredEvents.length === 0 ? (
          <div className="muted">No estás registrado en ningún evento.</div>
        ) : (
          <ul className="wireframeList">
            {registeredEvents.map((event) => (
              <li key={event.id} className="wireframeItem">
                <span>{event.title} ({event.date})</span>
                <button className="wireframeButton secondary" type="button" onClick={() => onToggleEvent(event.id)}>
                  Anular
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="wireframeBlock">
        <strong>Centros favoritos</strong>
        {favoriteCenters.length === 0 ? (
          <div className="muted">No tienes centros marcados como favoritos.</div>
        ) : (
          <ul className="wireframeList">
            {favoriteCenters.map((center) => (
              <li key={center.id} className="wireframeItem">
                <span>{center.name}</span>
                <button
                  className="wireframeButton secondary"
                  type="button"
                  onClick={() => onToggleFavorite(center.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button className="wireframeButton secondary" type="button" onClick={onLogout}>
        Cerrar sesión
      </button>
    </WireframeCard>
  );
};

export default Profile;
