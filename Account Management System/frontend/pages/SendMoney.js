import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SendMoney() {

  const [receiverId, setReceiverId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleTransfer = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/account/transfer",
        {
          receiverId,
          amount
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Money sent successfully");

      setReceiverId("");
      setAmount("");

      navigate("/dashboard");

    } catch (error) {
      alert("Transfer failed. Check balance or receiver.");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>

      <h2>Send Money</h2>

      <form onSubmit={handleTransfer} style={styles.form}>

        <input
          type="text"
          placeholder="Receiver User ID"
          value={receiverId}
          onChange={(e)=>setReceiverId(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          {loading ? "Processing..." : "Send Money"}
        </button>

      </form>

      <button
        style={styles.back}
        onClick={() => navigate("/dashboard")}
      >
        Back to Dashboard
      </button>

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
  },

  back: {
    marginTop: "15px",
    padding: "10px",
    cursor: "pointer"
  }
};

export default SendMoney;