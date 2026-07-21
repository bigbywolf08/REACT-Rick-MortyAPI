# Rick and Morty React App

Aplicacion web desarrollada con React para consultar personajes desde la API REST de Rick and Morty.

## Funcionalidades

- Listado de personajes obtenido desde `https://rickandmortyapi.com/api/character`.
- Busqueda por nombre.
- Filtro por estado: Alive, Dead y Unknown.
- Indicador visual de carga.
- Manejo de errores de consulta.
- Vista de informacion adicional al seleccionar un personaje.
- Componentes independientes y reutilizables.
- Diseno responsive para escritorio, tablet y movil.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
- Rick and Morty API

## Hooks utilizados

- `useState`: gestiona personajes, filtros, pagina actual, personaje seleccionado, carga y errores.
- `useEffect`: ejecuta la consulta a la API cada vez que cambian los filtros o la pagina.

## Estructura del proyecto

```text
src/
  components/
    CharacterCard.jsx
    CharacterDetail.jsx
    CharacterList.jsx
    ErrorMessage.jsx
    LoadingSpinner.jsx
    SearchBar.jsx
    StatusFilter.jsx
  services/
    rickAndMortyApi.js
  App.jsx
  main.jsx
  styles.css
```

## Instalacion y ejecucion

```bash
npm install
npm run dev
```

Para generar una version de produccion:

```bash
npm run build
```

## Capturas de pantalla

Agregar las capturas en una carpeta llamada `screenshots/` y referenciarlas aqui, por ejemplo:

```md
![Vista principal](screenshots/vista-principal.png)
![Detalle del personaje](screenshots/detalle-personaje.png)
```

## API

La aplicacion consume directamente la API publica:

```text
https://rickandmortyapi.com/api/character
```

Los filtros se envian como parametros de consulta:

- `name`: nombre del personaje.
- `status`: estado del personaje.
- `page`: pagina de resultados.
