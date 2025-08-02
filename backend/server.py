from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pickle

application = Flask(__name__)
CORS(application)  # Allow all origins (safe for local dev)

# Add this route to verify Flask is working
@application.route('/')
def home():
    return "✅ Flask is running"

# Load model
model = pickle.load(open('model.pkl', 'rb'))

@application.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        features = [
            data['sepal_length'],
            data['sepal_width'],
            data['petal_length'],
            data['petal_width']
        ]
        prediction = model.predict([features])
        predicted_class = int(prediction[0])

        # Use if-elif-else instead of map
        if predicted_class == 0:
            class_name = "Iris Setosa"
        elif predicted_class == 1:
            class_name = "Iris Versicolour"
        elif predicted_class == 2:
            class_name = "Iris Virginica"
        else:
            class_name = "Unknown Class"

        return jsonify({'class': class_name})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    application.run(debug=True)
