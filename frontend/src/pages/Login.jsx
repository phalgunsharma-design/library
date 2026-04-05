import { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

    const handleLogin = async () => {
  setError("");

  try {
    // 1️⃣ Login request
    const res = await API.post("/auth/login", {
      email,
      password
    });

    // 2️⃣ Save token
    localStorage.setItem("token", res.data.token);

    // 3️⃣ Immediately update auth state (🔥 THIS FIXES REFRESH ISSUE)
    setUser({ role: res.data.role });

    // 4️⃣ Optional success feedback
    alert("Login successful");

    // 5️⃣ Redirect
    navigate("/");
  } catch {
    setError("Invalid email or password");
  }
};


  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

   <form
  onSubmit={e => {
    e.preventDefault();
    handleLogin();
  }}
>
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={e => setEmail(e.target.value)}
  />

  <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={e => setPassword(e.target.value)}
  />

  <button type="submit">Login</button>
</form>

<p style={{ textAlign: "center" }}>
  <Link to="/forgot-password">Forgot Password?</Link>
</p>


      <p>
        Don’t have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}

export default Login;
