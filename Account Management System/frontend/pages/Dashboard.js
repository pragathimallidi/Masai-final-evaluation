import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchBalance();
  }, []);

  const fetchBalance = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/account/balance",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBalance(res.data.balance);
      setLoading(false);

    } catch (error) {
      console.error(error);
      alert("Failed to fetch balance");
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div style={styles.container}>

      <h1>Account Dashboard</h1>

      <div style={styles.balanceBox}>
        <h2>Current Balance</h2>
        <h1 style={{ color: "green" }}>₹{balance}</h1>
      </div>

      <div style={styles.buttons}>

        <button
          style={styles.btn}
          onClick={() => navigate("/send-money")}
        >
          Send Money
        </button>

        <button
          style={styles.btn}
          onClick={() => navigate("/statement")}
        >
          Account Statement
        </button>

        <button
          style={styles.logout}
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

const styles = {

  container: {
    textAlign: "center",
    marginTop: "80px",
    fontFamily: "Arial"
  },

  balanceBox: {
    border: "2px solid #ddd",
    padding: "30px",
    width: "300px",
    margin: "20px auto",
    borderRadius: "10px"
  },

  buttons: {
    marginTop: "30px"
  },

  btn: {
    padding: "12px 25px",
    margin: "10px",
    fontSize: "16px",
    cursor: "pointer"
  },

  logout: {
    padding: "12px 25px",
    margin: "10px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "red",
    color: "white"
  }
};

export default Dashboard;