const STATUS_OPTIONS = [
  { label: 'Todos', value: '' },
  { label: 'Alive', value: 'alive' },
  { label: 'Dead', value: 'dead' },
  { label: 'Unknown', value: 'unknown' },
];

function StatusFilter({ value, onChange }) {
  return (
    <label className="control">
      <span>Estado</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value || 'all'} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default StatusFilter;
