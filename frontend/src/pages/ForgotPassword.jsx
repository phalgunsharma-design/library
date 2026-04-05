import { useState } from "react";
import API from "../services/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async () => {
    await API.post("/auth/forgot-password", { email });
    setMsg("If email exists, reset link sent");
  };

  return (
    <div className="form-box">
      <h2>Forgot Password</h2>

      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <button onClick={handleSubmit}>Send Reset Link</button>
    </div>
  );
}

export default ForgotPassword;
