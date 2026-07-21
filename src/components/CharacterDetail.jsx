function CharacterDetail({ character, onClose }) {
  if (!character) {
    return (
      <aside className="detail-panel placeholder">
        <h2>Selecciona un personaje</h2>
        <p>El detalle mostrara origen, ubicacion, genero y episodios.</p>
      </aside>
    );
  }

  return (
    <aside className="detail-panel">
      <button className="close-button" type="button" onClick={onClose}>
        Cerrar
      </button>
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <dl>
        <div>
          <dt>Estado</dt>
          <dd>{character.status}</dd>
        </div>
        <div>
          <dt>Especie</dt>
          <dd>{character.species}</dd>
        </div>
        <div>
          <dt>Genero</dt>
          <dd>{character.gender}</dd>
        </div>
        <div>
          <dt>Origen</dt>
          <dd>{character.origin.name}</dd>
        </div>
        <div>
          <dt>Ubicacion</dt>
          <dd>{character.location.name}</dd>
        </div>
        <div>
          <dt>Episodios</dt>
          <dd>{character.episode.length}</dd>
        </div>
      </dl>
    </aside>
  );
}

export default CharacterDetail;
