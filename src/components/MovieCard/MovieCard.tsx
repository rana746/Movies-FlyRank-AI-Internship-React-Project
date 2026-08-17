import type { Movie } from "../../types";
import "./MovieCard.css";

interface MovieCardProps {
  movie: Movie;
  onAddFavourite?: (movie: Movie) => void | Promise<void>;
}

function MovieCard({ movie, onAddFavourite }: MovieCardProps) {
  return (
    <div className="movie-card">
      {movie.Poster && movie.Poster !== "N/A" && (
        <img src={movie.Poster} alt={movie.Title} className="movie-poster" />
      )}
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">Year: {movie.Year}</p>
        <p className="movie-type">Type: {movie.Type}</p>
        <button
          type="button"
          className="favourite-button"
          onClick={() => onAddFavourite?.(movie)}
        >
          ♡ Add to Favourites
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
