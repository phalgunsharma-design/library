import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);
  const {
    cart,
    addToCart,
    increaseQty,
    decreaseQty
  } = useContext(CartContext);

  const fetchBooks = async (query = "") => {
    try {
      const res = await API.get(`/books?search=${query}`);
      setBooks(res.data);
    } catch {
      console.error("Failed to fetch books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // PART-3 HELPER
  const getQty = (bookId) => {
    const item = cart.find(b => b._id === bookId);
    return item ? item.qty : 0;
  };

  return (
    <div style={{ maxWidth: "1100px", margin: "auto", padding: "20px" }}>
      {/* SEARCH BAR */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by title or ISBN"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />

        <button
          onClick={() => fetchBooks(search)}
          style={{ marginLeft: "10px", padding: "8px" }}
        >
          Search
        </button>

        {user?.role === "admin" && (
          <button
            onClick={() => navigate("/add")}
            style={{ marginLeft: "15px", padding: "8px" }}
          >
            ➕ Add Book
          </button>
        )}
      </div>

      {/* BOOK LIST */}
      {books.length === 0 && <p>No books found</p>}

      <div style={styles.grid}>
        {books.map(book => {
          const qty = getQty(book._id);

          return (
            <div key={book._id} className="card" style={styles.card}>
              <h3>{book.title}</h3>
              <p><b>Author:</b> {book.author}</p>
              <p><b>ISBN:</b> {book.isbn}</p>
              <p><b>Price:</b> ₹{book.price}</p>

              {/* USER CART CONTROLS */}
              {user?.role === "user" && (
                <div style={{ marginTop: "10px" }}>
                  {qty === 0 ? (
                    <button
                      style={styles.cart}
                      onClick={() => addToCart(book)}
                    >
                      🛒 Add to Cart
                    </button>
                  ) : (
                    <div style={styles.qtyBox}>
                      <button onClick={() => decreaseQty(book._id)}>−</button>
                      <span>{qty}</span>
                      <button onClick={() => increaseQty(book._id)}>+</button>
                    </div>
                  )}
                </div>
              )}

              {/* ADMIN DELETE */}
              {user?.role === "admin" && (
                <button
                  style={styles.delete}
                  onClick={async () => {
                    await API.delete(`/books/${book._id}`);
                    fetchBooks();
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px"
  },
  card: {
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
  },
  cart: {
    background: "#22c55e",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  delete: {
    marginTop: "10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Home;
