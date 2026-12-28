import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    try {
      // Verify login details using Spring Boot
      const response = await API.post("/auth/login", {
        email: cleanEmail,
        password: password
      });

      const loggedInUser = response.data;

      // Save JWT token
      localStorage.setItem("token", loggedInUser.token);

      // Save user details without the token
      const userSession = {
        id: loggedInUser.id,
        name: loggedInUser.name,
        email: loggedInUser.email,
        role: loggedInUser.role
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(userSession)
      );

      alert("Login successful!");

      // Redirect based on backend role
      if (loggedInUser.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (error) {
      alert(
        error.response?.data?.error ||
        "Invalid email or password!"
      );
    }
  }

  return (
    <div className="login-page">

      <form className="login-form" onSubmit={handleLogin}>

        <span className="eyebrow">WELCOME TO EVENTCONNECT</span>

        <h1>Welcome Back!</h1>

        <p>Log in to discover and book exciting events.</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-submit-btn">
          Login
        </button>

        <p className="login-register-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </form>

    </div>
  );
}

export default Login;