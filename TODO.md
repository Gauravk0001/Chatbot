# Chatbot Upgrade TODO

## Current Progress
- [x] Analyze all existing files
- [x] Get user plan approval

## Plan Steps
### 1. Fix & Enhance ML Pipeline
- [x] Expand intents.json with more intents
- [x] Fix train.py: correct typos, save model/vectorizer with joblib
- [x] Remove/fix chatbot_ml.py (CLI, replace with API)

### 2. Add Backend API
- [x] Create requirements.txt
- [x] Create app.py (Flask: serve frontend, /predict endpoint)

### 3. Fix & Enhance Frontend
- [x] Fix index.html (href typo, responsive, voice, clear button)
- [x] Modernize style.css (fix typos, dark mode, animations)
- [x] Update script.js (API calls to /predict, real-time, localStorage history)

### 4. Integration & Test
- [x] Code complete & static verified
- [ ] Manual: cd Chatbot dir, python -m venv venv, venv\Scripts\activate, pip install -r requirements.txt
- [ ] python train.py (generates model.pkl)
- [ ] python app.py
- [ ] Open http://localhost:5000, test chat/ML/dark/voice/history/clear

Updated as steps complete.
