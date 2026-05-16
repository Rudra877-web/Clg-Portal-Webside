 /* login pages */
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  // ✅ Link import added
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth(); // Auth context
  const [error, setError] = useState(""); 
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // ✅ Correct backend URL
    const response = await fetch("http://localhost:5000/api/login", 
    {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});


      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");
        console.log("Login response:", data);

        // Save token in localStorage
        localStorage.setItem("user", JSON.stringify(data.token));

        // Update AuthContext state
        login();

        // Navigate to dashboard
        navigate("/dashboard");
      } else {
        setError(data.message || "Invalid email or password");
        alert("Enter valid email & password");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("Something went wrong");
      alert("Cannot connect to server. Please check backend.");
    }
  };

  return (
    <div className="container">
      <div className="login-container">
        <form onSubmit={handleLogin} className="login-form">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {error && <p className="error">{error}</p>}

          {/* ✅ Fixed: use Link instead of <a> */}
          <p> 
            <Link to="/forgot-password" class="forgot-id">Forgot Password?</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;











