import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HomeModel from "./HomeModel";
import FavouritesModel from "../Favourites/FavouritesModel";
import { useAuth } from "../../context/AuthContext";
import type { Movie } from "../../types";

// React state and actions for Home screen
export const useHomeViewModel = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [model] = useState(() => new HomeModel());
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load initial movies on component mount
  useEffect(() => {
    const loadInitialMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const initialMovies = await model.initialMovies();
        setMovies(initialMovies);
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "An error occurred while loading movies";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    loadInitialMovies();
  }, [model]);

  // Reload initial movies when query is cleared
  useEffect(() => {
    if (query === "") {
      const loadInitialMovies = async () => {
        setLoading(true);
        setError(null);

        try {
          const initialMovies = await model.initialMovies();
          setMovies(initialMovies);
        } catch (err) {
          const errorMessage =
            err instanceof Error
              ? err.message
              : "An error occurred while loading movies";
          setError(errorMessage);
        } finally {
          setLoading(false);
        }
      };

      loadInitialMovies();
    }
  }, [query, model]);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);

    try {
      const results = await model.getMovies(query);
      setMovies(results);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "An error occurred while searching for movies";
      setError(errorMessage);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFavourite = async (movie: Movie) => {
    if (!user) {
      navigate("/favourites");
      return;
    }

    try {
      const favouritesModel = new FavouritesModel();
      await favouritesModel.saveFavourite(user.uid, movie);
      console.log("Added to favourites:", movie.Title);
    } catch (err) {
      console.error("Failed to save favourite:", err);
    }
  };

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    handleSearch,
    handleAddFavourite,
  };
};

export default useHomeViewModel;
