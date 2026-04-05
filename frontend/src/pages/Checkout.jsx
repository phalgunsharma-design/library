import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handlePayment = () => {
    alert(`Payment successful! ₹${total}`);
    clearCart();
    navigate("/");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      <h2>Checkout</h2>
      <p>Total Amount: ₹{total}</p>

      <button onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Checkout;
