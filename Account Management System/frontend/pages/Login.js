import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      // store JWT token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {
      alert("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>

      <h2>Login</h2>

      <form onSubmit={handleLogin} style={styles.form}>

        <input
          type="email"
          placeholder="Enter Email"
          required
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          required
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      <p>
        Don't have an account? <Link to="/signup">Signup</Link>
      </p>

    </div>
  );
}

const styles = {

  container: {
    width: "350px",
    margin: "100px auto",
    textAlign: "center",
    fontFamily: "Arial"
  },

  form: {
    display: "flex",
    flexDirection: "column"
  },

  input: {
    padding: "10px",
    margin: "10px 0",
    fontSize: "16px"
  },

  button: {
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none"
  }
};

export default Login;