import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Statement() {

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/account/statement",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTransactions(res.data);
      setLoading(false);

    } catch (error) {
      console.error(error);
      alert("Failed to load transactions");
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{textAlign:"center"}}>Loading Statement...</h2>;
  }

  return (
    <div style={styles.container}>

      <h2>Account Statement</h2>

      <table style={styles.table}>

        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>From</th>
            <th>To</th>
          </tr>
        </thead>

        <tbody>

          {transactions.map((tx) => (

            <tr key={tx.id}>

              <td>{new Date(tx.created_at).toLocaleDateString()}</td>

              <td
                style={{
                  color: tx.transaction_type === "credit" ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {tx.transaction_type}
              </td>

              <td>₹{tx.amount}</td>

              <td>{tx.sender_name || "You"}</td>

              <td>{tx.receiver_name || "You"}</td>

            </tr>

          ))}

        </tbody>

      </table>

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
    width: "700px",
    margin: "80px auto",
    textAlign: "center",
    fontFamily: "Arial"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  },

  back: {
    marginTop: "20px",
    padding: "10px 20px",
    cursor: "pointer"
  }
};

export default Statement;