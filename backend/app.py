from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.linear_model import LinearRegression

app = Flask(__name__)
CORS(app)  # allow React to talk to Flask

# -------- ML PART --------
data = {
    "hours": [1, 2, 3, 4, 5, 6, 7, 8],
    "marks": [20, 30, 35, 50, 60, 65, 75, 85]
}

df = pd.DataFrame(data)
X = df[["hours"]]
y = df["marks"]

model = LinearRegression()
model.fit(X, y)
# -------------------------

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    h = int(data["hours"])

    if h == 0:
        predicted_marks = 0
    else:
        input_data = pd.DataFrame({"hours": [h]})
        predicted_marks = int(model.predict(input_data)[0])

    predicted_marks = max(0, min(predicted_marks, 100))

    return jsonify({
        "hours": h,
        "prediction": predicted_marks
    })

if __name__ == "__main__":
    app.run(debug=True)
