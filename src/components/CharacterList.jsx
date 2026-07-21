import CharacterCard from './CharacterCard.jsx';

function CharacterList({ characters, selectedCharacter, onSelectCharacter }) {
  if (characters.length === 0) {
    return (
      <div className="empty-state">
        <h2>No hay resultados</h2>
        <p>Prueba con otro nombre o cambia el filtro de estado.</p>
      </div>
    );
  }

  return (
    <section className="character-grid" aria-label="Listado de personajes">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          isSelected={selectedCharacter?.id === character.id}
          onSelect={onSelectCharacter}
        />
      ))}
    </section>
  );
}

export default CharacterList;
