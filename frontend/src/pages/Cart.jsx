import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty
  } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div
          key={item._id}
          className="card"
          style={{ padding: "15px", marginBottom: "15px" }}
        >
          <h4>{item.title}</h4>
          <p>Price: ₹{item.price}</p>

          {/* QUANTITY CONTROLS */}
          <div style={styles.qtyBox}>
            <button onClick={() => decreaseQty(item._id)}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => increaseQty(item._id)}>+</button>
          </div>

          {/* REMOVE BUTTON */}
          <button
            style={styles.remove}
            onClick={() => removeFromCart(item._id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button
        style={styles.checkout}
        onClick={() => navigate("/checkout")}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}

const styles = {
  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "10px 0"
  },
  remove: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  checkout: {
    marginTop: "20px",
    background: "#22c55e",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default Cart;
