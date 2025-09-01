import styles from './App.module.css'
import { useEffect, useState } from 'react'

function App() {
  const [viewLista, setViewLista] = useState(false);
  const [filmes, setFilmes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [contFilmes, setContFilmes] = useState(0);

  const optionsGET = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NzI3ZmI0YzQyNzYyNjhiMTYyYzYwNTVmNzliMWY1YiIsIm5iZiI6MTc1NjczMzk0My41NjQsInN1YiI6IjY4YjVhMWY3OGQyMDAwZDM1NzNjZDUzMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.-VIJDEnim7uzHcpYLHED0WNFGnzZIjFrTQr0Ou_svIw'
      }
    };

  async function fetchMovies() {
    const res = await fetch(`https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc`, optionsGET);
    return res.json();
  }
  async function fetchMoviesById(id) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=pt-BR`, optionsGET);
    return res.json();
  }

  useEffect(() => {
    if (viewLista) {
      fetchMovies().then(data => {
        setFilmes(data.results);
        if (!totalResults) {
          setTotalPages(data.total_pages);
          setTotalResults(data.total_results);
        }
      });
    }
  }, [viewLista, page]);

  function ListaFilmes() {
  return (
    <ul className={styles.lista}>
      {filmes.map(filme => (
        <li key={filme.id} className={styles.itemLista} onClick={() => handleClick(filme.id)}>
          <p className={styles.titulo}>{filme.title}</p>
          <img
            src={`https://image.tmdb.org/t/p/w200${filme.poster_path}`}
            alt={filme.title}
            className={styles.poster}
          />
        </li>
      ))}
    </ul>
  )
}

function handleClick(id) {
  const filmeSelecionado = fetchMoviesById(id);
  console.log(filmeSelecionado);
}

  return (
    <>
      {!viewLista ?
        <button
          onClick={() => {
            setViewLista(!viewLista);
            setContFilmes(20);
          }}>Listar Filmes
        </button>
        : <button
          onClick={() => {
            setViewLista(!viewLista);
            setPage(1);
          }}>Ocultar Filmes
        </button>}
      <br />
      {page !== 1 & viewLista ?
        <button
          onClick={() => {
            setPage(page - 1);
            setContFilmes(contFilmes - filmes.length);
          }}>Página anterior
        </button> : ''}
      {page !== totalPages & viewLista ?
        <button
          onClick={() => {
            setPage(page + 1);
            setContFilmes(contFilmes + filmes.length);
          }}>Próxima página
        </button> : ''}
      <div>
        {viewLista && <p>Mostrando {contFilmes} de {totalResults} resultados</p>}
      </div>
      <div>
        {viewLista ? <ListaFilmes /> : ''}
      </div>
    </>
  )
}

export default App;