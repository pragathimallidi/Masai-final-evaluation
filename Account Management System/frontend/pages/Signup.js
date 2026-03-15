import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          password
        }
      );

      alert("Account created successfully");

      navigate("/login");

    } catch (error) {
      alert("Signup failed. Email may already exist.");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>

      <h2>Create Account</h2>

      <form onSubmit={handleSignup} style={styles.form}>

        <input
          type="text"
          placeholder="Enter Name"
          required
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={styles.input}
        />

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
          {loading ? "Creating..." : "Signup"}
        </button>

      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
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
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Signup;