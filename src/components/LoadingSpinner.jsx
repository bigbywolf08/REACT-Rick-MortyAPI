function LoadingSpinner() {
  return (
    <div className="status-message" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      Cargando personajes...
    </div>
  );
}

export default LoadingSpinner;
