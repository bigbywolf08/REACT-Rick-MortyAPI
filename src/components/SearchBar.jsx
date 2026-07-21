function SearchBar({ value, onChange }) {
  return (
    <label className="control">
      <span>Buscar por nombre</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej: Rick, Morty, Summer"
      />
    </label>
  );
}

export default SearchBar;
