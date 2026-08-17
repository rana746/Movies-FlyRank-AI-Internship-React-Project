import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Header.css";

interface HeaderProps {
  query: string;
  setQuery: (query: string) => void;
  onSearch: () => void;
}

function Header({ query, setQuery, onSearch }: HeaderProps) {
  const { user, logout } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Failed to logout:", err);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/favourites" className="nav-link">
            Favourites
          </Link>
          {user && (
            <button onClick={handleLogout} className="nav-link logout-button">
              Logout
            </button>
          )}
        </div>
        <form onSubmit={handleSubmit} className="header-search">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}

export default Header;
