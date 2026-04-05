import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    price: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAddBook = async () => {
    setError("");

    if (!form.title || !form.author || !form.isbn || !form.price) {
      setError("All fields are required");
      return;
    }

    try {
      await API.post("/books", form);
      navigate("/");
    } catch {
      setError("Failed to add book");
    }
  };

  return (
    <div className="form-box">
      <h2>Add Book</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Book Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Author"
        value={form.author}
        onChange={e => setForm({ ...form, author: e.target.value })}
      />

      <input
        placeholder="ISBN"
        value={form.isbn}
        onChange={e => setForm({ ...form, isbn: e.target.value })}
      />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })}
      />

      <button onClick={handleAddBook}>Add Book</button>
    </div>
  );
}

export default AddBook;
