import { useEffect, useState } from "react";
import type { Movie } from "../../types";
import FavouritesModel from "./FavouritesModel";
import { useAuth } from "../../context/AuthContext";

export const useFavouritesViewModel = () => {
  const { user } = useAuth();
  const [model] = useState(() => new FavouritesModel());
  const [favourites, setFavourites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMovies = async () => {
    if (!user?.uid) {
      setError("User not authenticated");
      setFavourites([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const movies = await model.loadFavourites(user.uid);
      setFavourites(movies);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "An error occurred while loading favourites.";
      setError(message);
      setFavourites([]);
    } finally {
      setLoading(false);
    }
  };

  const removeMovie = async (imdbID: string) => {
    if (!user?.uid) {
      setError("User not authenticated");
      return;
    }

    setError(null);

    try {
      await model.deleteFavourite(user.uid, imdbID);
      setFavourites((current) =>
        current.filter((movie) => movie.imdbID !== imdbID),
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "An error occurred while deleting the favourite.";
      setError(message);
    }
  };

  useEffect(() => {
    loadMovies();
  }, [model, user?.uid]);

  return {
    favourites,
    loading,
    error,
    loadMovies,
    removeMovie,
  };
};

export default useFavouritesViewModel;
