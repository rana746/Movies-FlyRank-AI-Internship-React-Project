import MovieCard from "../../components/MovieCard/MovieCard";
import type { Movie } from "../../types";

interface HomeViewProps {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  query: string;
  onAddFavourite?: (movie: Movie) => void | Promise<void>;
}

// Home screen interface
function HomeView({
  movies,
  loading,
  error,
  query,
  onAddFavourite,
}: HomeViewProps) {
  return (
    <div className="home-container">
      {loading && <p className="loading-message">Loading movies...</p>}

      {error && <p className="error-message">{error}</p>}

      {movies.length > 0 && (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onAddFavourite={onAddFavourite}
            />
          ))}
        </div>
      )}

      {!loading && movies.length === 0 && query && (
        <p className="no-results">No movies found for "{query}"</p>
      )}
    </div>
  );
}

export default HomeView;
