import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>📚 Library</h2>

      <div>
        <button onClick={toggleTheme} style={styles.themeBtn}>
          {theme === "light" ? "🌙 Dark" : "🌞 Light"}
        </button>

        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>

        {user?.role === "user" && (
          <Link to="/cart" style={styles.link}>
            🛒 Cart ({cart.length})
          </Link>
        )}

        {!user && (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/signup" style={styles.link}>Signup</Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin" style={styles.link}>Dashboard</Link>
        )}

        {user && (
          <>
            <span style={styles.role}>👋 {user.role}</span>
            <button onClick={handleLogout} style={styles.logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 32px",
    backgroundColor: "var(--nav-bg)",
    color: "var(--nav-text)"
  },
  logo: {
    margin: 0,
    fontSize: "1.5rem"
  },
  link: {
    marginRight: "16px",
    color: "inherit",
    textDecoration: "none"
  },
  role: {
    marginRight: "12px",
    fontWeight: "bold"
  },
  logout: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px"
  },
  themeBtn: {
    marginRight: "12px"
  }
};

export default Navbar; // ✅ THIS LINE IS THE FIX
