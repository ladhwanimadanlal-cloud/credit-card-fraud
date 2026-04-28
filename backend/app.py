from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)

# ✅ CORS enable (React connect ke liye)
CORS(app)

# ✅ Load trained model
model = joblib.load('model.pkl')


# ✅ Home route (optional - testing ke liye)
@app.route('/')
def home():
    return "Fraud Detection API Running..."


# ✅ Prediction API
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()

        if 'features' not in data:
            return jsonify({"error": "No features provided"}), 400

        features = data['features']

        # Convert to numpy array
        features = np.array(features).reshape(1, -1)

        # Prediction
        prediction = model.predict(features)[0]
        probability = model.predict_proba(features)[0][1]

        return jsonify({
            "prediction": int(prediction),
            "probability": float(probability)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ✅ Run server
if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)