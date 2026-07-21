function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <div>
        <strong>Ocurrio un problema</strong>
        <p>{message}</p>
      </div>
      <button type="button" onClick={onRetry}>
        Reintentar
      </button>
    </div>
  );
}

export default ErrorMessage;
