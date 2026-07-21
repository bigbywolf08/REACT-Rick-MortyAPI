import { useEffect, useState } from 'react';
import CharacterDetail from './components/CharacterDetail.jsx';
import CharacterList from './components/CharacterList.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import SearchBar from './components/SearchBar.jsx';
import StatusFilter from './components/StatusFilter.jsx';
import { getCharacters } from './services/rickAndMortyApi.js';

function App() {
  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadCharacters() {
      try {
        setIsLoading(true);
        setError('');

        const data = await getCharacters({
          name: searchTerm,
          status: statusFilter,
          page,
          signal: controller.signal,
        });

        if (isActive) {
          setCharacters(data.results);
          setTotalPages(data.info.pages);
          setSelectedCharacter((currentCharacter) => {
            if (!currentCharacter) {
              return null;
            }

            return data.results.some((character) => character.id === currentCharacter.id)
              ? currentCharacter
              : null;
          });
        }
      } catch (requestError) {
        if (requestError.name !== 'AbortError' && isActive) {
          setError(requestError.message);
          setCharacters([]);
          setTotalPages(0);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [searchTerm, statusFilter, page, retryCount]);

  function handleSearchChange(value) {
    setSearchTerm(value);
    setPage(1);
  }

  function handleStatusChange(value) {
    setStatusFilter(value);
    setPage(1);
  }

  function retryRequest() {
    setRetryCount((currentValue) => currentValue + 1);
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">API REST + React Hooks</p>
          <h1>Personajes de Rick and Morty</h1>
          <p>
            Explora personajes consumidos directamente desde la API publica,
            filtra resultados y revisa informacion adicional al seleccionar una tarjeta.
          </p>
        </div>
      </header>

      <section className="filters" aria-label="Filtros de busqueda">
        <SearchBar value={searchTerm} onChange={handleSearchChange} />
        <StatusFilter value={statusFilter} onChange={handleStatusChange} />
      </section>

      {error && <ErrorMessage message={error} onRetry={retryRequest} />}

      <section className="content-layout">
        <div>
          <div className="results-summary">
            <h2>Listado de personajes</h2>
            <span>
              Pagina {totalPages === 0 ? 0 : page} de {totalPages}
            </span>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <CharacterList
              characters={characters}
              selectedCharacter={selectedCharacter}
              onSelectCharacter={setSelectedCharacter}
            />
          )}

          <div className="pagination" aria-label="Paginacion">
            <button
              type="button"
              onClick={() => setPage((currentPage) => currentPage - 1)}
              disabled={page <= 1 || isLoading}
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => setPage((currentPage) => currentPage + 1)}
              disabled={page >= totalPages || totalPages === 0 || isLoading}
            >
              Siguiente
            </button>
          </div>
        </div>

        <CharacterDetail
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      </section>
    </main>
  );
}

export default App;
