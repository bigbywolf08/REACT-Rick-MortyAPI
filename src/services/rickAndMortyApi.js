const API_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters({ name, status, page, signal }) {
  const params = new URLSearchParams();

  if (name.trim()) {
    params.set('name', name.trim());
  }

  if (status) {
    params.set('status', status);
  }

  params.set('page', page);

  const response = await fetch(`${API_URL}?${params.toString()}`, { signal });

  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error('No se pudo obtener la informacion de la API.');
  }

  return response.json();
}
