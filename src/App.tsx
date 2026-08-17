import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import HomeView from "./pages/Home/HomeView";
import FavouritesView from "./pages/Favourites/FavouritesView";
import AuthView from "./pages/Auth/AuthView";
import useHomeViewModel from "./pages/Home/useHomeViewModel";
import {
  PrivateRoute,
  AuthRoute,
} from "./components/ProtectedRoute/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

function App() {
  const { authLoading } = useAuth();
  const {
    query,
    setQuery,
    movies,
    loading,
    error,
    handleSearch,
    handleAddFavourite,
  } = useHomeViewModel();

  if (authLoading) {
    return <div>Loading authentication...</div>;
  }

  return (
    <div className="app">
      <Header query={query} setQuery={setQuery} onSearch={handleSearch} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomeView
                movies={movies}
                loading={loading}
                error={error}
                query={query}
                onAddFavourite={handleAddFavourite}
              />
            }
          />
          <Route
            path="/auth"
            element={
              <AuthRoute>
                <AuthView />
              </AuthRoute>
            }
          />
          <Route
            path="/favourites"
            element={
              <PrivateRoute>
                <FavouritesView />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
