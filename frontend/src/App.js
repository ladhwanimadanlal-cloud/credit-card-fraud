import { useState } from "react";
import axios from "axios";

function App() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!amount) return alert("Enter amount");

    const features = new Array(30).fill(0);
    features[29] = parseFloat(amount);

    try {
      setLoading(true);

      const res = await axios.post("http://127.0.0.1:5000/predict", {
        features: features
      });

      setResult(res.data);
      setLoading(false);
    } catch (err) {
      alert("Backend not connected!");
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <h1 style={styles.title}>
        💳 Credit Card Fraud Detection System
      </h1>

      {/* CARDS */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Total Transactions</h3>
          <h2>1200</h2>
        </div>

        <div style={styles.card}>
          <h3>Fraud Alerts</h3>
          <h2 style={{ color: "#ff4d4d" }}>
            {result && result.prediction === 1 ? "1" : "0"}
          </h2>
        </div>

        <div style={styles.card}>
          <h3>Status</h3>
          <h2>
            {result
              ? result.prediction === 1
                ? "❌ Fraud"
                : "✅ Safe"
              : "Idle"}
          </h2>
        </div>
      </div>

      {/* INPUT SECTION */}
      <div style={styles.inputBox}>
        <h2>Analyze Transaction</h2>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleCheck} style={styles.button}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {result && (
          <div style={styles.resultBox}>
            <h3 style={{
              color: result.prediction === 1 ? "#ff4d4d" : "#00ff99"
            }}>
              {result.prediction === 1
                ? "❌ Fraud Detected"
                : "✅ Safe Transaction"}
            </h3>

            <p>Confidence: {result.probability.toFixed(4)}</p>
          </div>
        )}
      </div>

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial",
    background: "linear-gradient(135deg, #0f172a, #1e293b)"
  },
  title: {
    textAlign: "center",
    color: "#38bdf8",
    marginBottom: "30px"
  },
  cardContainer: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap"
  },
  card: {
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "10px",
    width: "220px",
    textAlign: "center",
    color: "white",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
  },
  inputBox: {
    marginTop: "40px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    padding: "30px",
    borderRadius: "10px",
    maxWidth: "500px",
    marginInline: "auto",
    textAlign: "center",
    color: "white"
  },
  input: {
    padding: "12px",
    width: "80%",
    borderRadius: "6px",
    border: "none",
    marginTop: "15px"
  },
  button: {
    marginTop: "20px",
    padding: "12px 25px",
    background: "#38bdf8",
    border: "none",
    color: "black",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  resultBox: {
    marginTop: "20px"
  }
};

export default App;