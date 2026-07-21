function CharacterCard({ character, isSelected, onSelect }) {
  return (
    <article className={`character-card ${isSelected ? 'selected' : ''}`}>
      <img src={character.image} alt={character.name} />
      <div className="character-card-content">
        <div>
          <h3>{character.name}</h3>
          <p>{character.species}</p>
        </div>
        <span className={`status-badge ${character.status.toLowerCase()}`}>
          {character.status}
        </span>
        <button type="button" onClick={() => onSelect(character)}>
          Ver detalle
        </button>
      </div>
    </article>
  );
}

export default CharacterCard;
