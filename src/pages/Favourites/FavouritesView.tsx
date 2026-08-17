import MovieCard from "../../components/MovieCard/MovieCard";
import useFavouritesViewModel from "./useFavouritesViewModel";

function FavouritesView() {
  const { favourites, loading, error, removeMovie } = useFavouritesViewModel();

  return (
    <div className="home-container">
      <h1>Favourites</h1>

      {loading && <p className="loading-message">Loading favourites...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && favourites.length === 0 && !error && (
        <p className="no-results">You have no favourite movies yet.</p>
      )}

      {favourites.length > 0 && (
        <div className="movies-grid">
          {favourites.map((movie) => (
            <div key={movie.imdbID}>
              <MovieCard movie={movie} />
              <button
                type="button"
                className="favourite-button"
                onClick={() => removeMovie(movie.imdbID)}
                style={{ width: "100%", marginTop: "0.75rem" }}
              >
                Remove from Favourites
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavouritesView;
