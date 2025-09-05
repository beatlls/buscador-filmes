import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import Pagination from "./components/Pagination";
import DetailsModal from "./components/DetailsModal";
import FavoritesBar from "./components/Favoritesbar";
import { searchMovies, getMovieDetails } from "./api/omdb";
import useFavorites from "./hooks/useFavorites";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [details, setDetails] = useState(null);

  const { favorites, toggleFavorite, removeFavorite } = useFavorites();

  async function fetchSearch(q, p = 1) {
    setLoading(true);
    setError(null);
    try {
      const data = await searchMovies(q, p);
      setResults(data.Search || []);
      setTotalPages(Math.ceil((data.totalResults || 0) / 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function fetchDetails(id) {
    try {
      const data = await getMovieDetails(id);
      setDetails(data);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSubmit() {
    setPage(1);
    fetchSearch(query, 1);
  }

  function handlePage(p) {
    setPage(p);
    fetchSearch(query, p);
  }

  function openDetails(id) {
    setDetails(null); // limpa antes
    setDetailsOpen(true);
    fetchDetails(id);
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <header className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">🎬 Buscador de Filmes</h1>
            <p className="opacity-70">OMDb + React + Favoritos</p>
          </div>
        </header>

        <SearchBar query={query} onChange={setQuery} onSubmit={handleSubmit} />

        <FavoritesBar
          favorites={favorites}
          onSelect={(id) => openDetails(id)}
          onRemove={removeFavorite}
        />

        <section className="mt-6 p-4 md:p-6 bg-white rounded-2xl shadow">
          {loading && <div>🔎 Buscando… aguarde.</div>}
          {error && <div className="text-red-600">Erro: {error}</div>}

          {!loading && !error && results?.length === 0 && (
            <div className="opacity-70">
              Digite um termo de busca e clique em <b>Buscar</b>.
            </div>
          )}

          {!loading && !error && results?.length > 0 && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {results.map((m) => (
                  <MovieCard
                    key={m.imdbID}
                    movie={m}
                    onDetails={openDetails}
                    onToggleFav={toggleFavorite}
                    isFav={favorites.some((f) => f.imdbID === m.imdbID)}
                  />
                ))}
              </div>

              <div className="mt-6">
                <Pagination page={page} totalPages={totalPages} onPage={handlePage} />
              </div>
            </>
          )}
        </section>

        <footer className="mt-10 text-center text-sm opacity-60">
          Feito com React. Dados de filmes por OMDb.
        </footer>

        <DetailsModal
          open={detailsOpen}
          details={details}
          onClose={() => setDetailsOpen(false)}
        />
      </div>
    </div>
  );
}
