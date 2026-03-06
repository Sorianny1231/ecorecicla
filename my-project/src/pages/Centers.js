import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Centers = ({ centers, query, onQueryChange, favorites = [], onToggleFavorite }) => {
  const [selectedCenter, setSelectedCenter] = React.useState(null);

  const mapUrl = (center) => {
    if (!center?.location) return '';
    const { lat, lng } = center.location;
    const delta = 0.01;
    const left = lng - delta;
    const right = lng + delta;
    const top = lat + delta;
    const bottom = lat - delta;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lng}`;
  };

  return (
    <WireframeCard title="Centros de reciclaje">
      <div className="wireframeField">
        <label>Buscar centro</label>
        <input
          className="wireframeInput"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Ej. Centro Verde"
        />
      </div>

      {selectedCenter ? (
        <div className="wireframeMap">
          <div className="wireframeMapHeader">
            <div>
              <strong>{selectedCenter.name}</strong>
              <div className="muted">{selectedCenter.address}</div>
              <div className="muted">Horario: {selectedCenter.hours}</div>
            </div>
            <button
              className="wireframeButton secondary small"
              type="button"
              onClick={() => setSelectedCenter(null)}
            >
              Cerrar mapa
            </button>
          </div>
          {mapUrl(selectedCenter) ? (
            <iframe
              title="Mapa del centro"
              src={mapUrl(selectedCenter)}
              width="100%"
              height="230"
              style={{ border: '1px solid rgba(0,0,0,0.15)', borderRadius: '10px' }}
            />
          ) : (
            <div className="wireframeStatus">
              No hay ubicación disponible para este centro.
            </div>
          )}
        </div>
      ) : null}

    <div className="wireframeGrid">
      {centers.length === 0 ? (
        <div className="wireframeBlock">No se encontraron centros.</div>
      ) : (
        centers.map((center) => {
          const isFavorite = favorites.includes(center.id);

          const today = new Date();
          const collectionDate = center.nextCollection ? new Date(center.nextCollection) : null;
          let collectionStatus = 'Sin programación';

          if (collectionDate) {
            const todayDate = new Date(today.toDateString());
            const colDate = new Date(collectionDate.toDateString());

            if (colDate.getTime() === todayDate.getTime()) {
              collectionStatus = 'Hoy';
            } else if (colDate < todayDate) {
              collectionStatus = 'En curso';
            } else {
              collectionStatus = 'Próxima';
            }
          }

          return (
            <div
              key={center.id}
              className={`wireframeBlock${isFavorite ? ' favorite' : ''}`}
            >
              <div className="wireframeBlockHeader">
                <strong>{center.name}</strong>
                {isFavorite ? <span className="favoriteBadge">★ Favorito</span> : null}
              </div>
              <div className="muted">{center.address}</div>
              <div className="muted">Horario: {center.hours}</div>
              {center.phone ? <div className="muted">Tel: {center.phone}</div> : null}
              {center.services ? (
                <div className="muted">Servicios: {center.services.join(', ')}</div>
              ) : null}

              {collectionDate ? (
                <div className="wireframeStatus">
                  <strong>Recolección:</strong> {collectionStatus} ({center.nextCollection})
                </div>
              ) : null}

              <div className="wireframeButtonRow">
                <button
                  className="wireframeButton"
                  type="button"
                  onClick={() => setSelectedCenter(center)}
                >
                  Ver mapa
                </button>
                <button
                  className="wireframeButton secondary"
                  type="button"
                  onClick={() => onToggleFavorite(center.id)}
                >
                  {isFavorite ? 'Eliminar favorito' : 'Marcar favorito'}
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  </WireframeCard>
);
};

export default Centers;
