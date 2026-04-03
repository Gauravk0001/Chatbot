from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import joblib
import json
import random
import os

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# Load ML model and data
model = joblib.load('model.pkl')
vectorizer = joblib.load('vectorizer.pkl')
with open('intents.json') as f:
    intents_data = json.load(f)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/predict', methods=['POST'])
def predict():
    user_input = request.json.get('message', '').lower()
    if not user_input:
        return jsonify({'response': "Please enter a message."})
    
    # Predict intent
    X_test = vectorizer.transform([user_input])
    tag = model.predict(X_test)[0]
    
    # Get random response
    for intent in intents_data['intents']:
        if intent['tag'] == tag:
            response = random.choice(intent['responses'])
            return jsonify({'response': response, 'intent': tag})
    
    return jsonify({'response': "Sorry, I don't understand."})

if __name__ == '__main__':
    app.run(debug=True, port=8000)
