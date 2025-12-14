import { useState } from "react";
import "./App.css";

function App() {
  const [hours, setHours] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const predictMarks = async () => {
    if (hours === "") return;

    setLoading(true);

    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ hours: Number(hours) }),
    });

    const data = await response.json();
    setPrediction(data.prediction);
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Student Marks Predictor</h2>

        <input
          type="number"
          placeholder="Enter study hours"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />

        <button onClick={predictMarks}>Predict</button>

        {loading && <p className="loading">Predicting...</p>}

        {prediction !== null && (
          <h3 className="result">
            Predicted marks if you studied {hours} hours: {prediction}
          </h3>
        )}
      </div>
    </div>
  );
}

export default App;
