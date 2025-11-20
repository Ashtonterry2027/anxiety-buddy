import json
import os
from datetime import datetime
from flask import Flask, render_template, request, jsonify
from chatbot import chat

app = Flask(__name__)

# Path to store journal entries
JOURNAL_FILE = os.path.join(os.path.dirname(__file__), 'data', 'journal.json')

@app.route('/save_journal', methods=['POST'])
def save_journal():
    entry = request.json.get('entry')
    if not entry:
        return jsonify({'status': 'error', 'message': 'No entry provided'}), 400
    # Ensure the data directory exists
    os.makedirs(os.path.dirname(JOURNAL_FILE), exist_ok=True)
    # Load existing entries
    if os.path.exists(JOURNAL_FILE):
        with open(JOURNAL_FILE, 'r') as f:
            try:
                entries = json.load(f)
            except json.JSONDecodeError:
                entries = []
    else:
        entries = []
    # Append new entry with timestamp
    entries.append({
        'timestamp': datetime.utcnow().isoformat() + 'Z',
        'entry': entry
    })
    # Write back to file
    with open(JOURNAL_FILE, 'w') as f:
        json.dump(entries, f, indent=2)
    return jsonify({'status': 'success'}), 200

@app.route('/journal_entries', methods=['GET'])
def journal_entries():
    if not os.path.exists(JOURNAL_FILE):
        return jsonify([])
    with open(JOURNAL_FILE, 'r') as f:
        try:
            entries = json.load(f)
        except json.JSONDecodeError:
            entries = []
    return jsonify(entries)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/get_response', methods=['POST'])
def get_response():
    user_input = request.json.get('message')
    if not user_input:
        return jsonify({'response': "I didn't catch that."})
    
    response = chat.respond(user_input)
    if not response:
        response = "I'm not sure I understand. Can you rephrase that?"
        
    return jsonify({'response': response})

@app.route('/track_mood', methods=['POST'])
def track_mood():
    mood = request.json.get('mood')
    # In a real app, we would save this to a database
    responses = {
        'happy': "That's wonderful! I'm glad you're feeling good.",
        'neutral': "Thanks for sharing. I'm here if you need anything.",
        'sad': "I'm sorry to hear that. Do you want to talk about what's making you sad?",
        'anxious': "It's okay to feel anxious. Remember to breathe. I'm here for you.",
        'angry': "It sounds like you're frustrated. Venting can help—I'm listening."
    }
    response = responses.get(mood, "Thanks for tracking your mood.")
    return jsonify({'response': response})

@app.route('/journal_reflection', methods=['POST'])
def journal_reflection():
    entry = request.json.get('entry')
    # Here we could use a more advanced sentiment analysis or LLM
    # For now, we'll use a simple keyword-based reflection
    
    if not entry:
        return jsonify({'response': "I didn't see any text, but I'm here if you want to try again."})
        
    lower_entry = entry.lower()
    if any(word in lower_entry for word in ['sad', 'cry', 'hurt', 'pain']):
        reflection = "It sounds like you're going through a tough time. Writing it down is a brave first step. Be gentle with yourself today."
    elif any(word in lower_entry for word in ['happy', 'good', 'great', 'joy']):
        reflection = "I'm so glad to hear that! Holding onto these positive moments is a great way to build resilience."
    elif any(word in lower_entry for word in ['anxious', 'worry', 'scared', 'fear']):
        reflection = "Thank you for sharing your worries. Sometimes getting them out of your head and onto 'paper' can help lighten the load."
    else:
        reflection = "Thank you for journaling. Reflecting on your thoughts is a powerful tool for mental clarity. I'm here whenever you need to write more."
        
    return jsonify({'response': reflection})

if __name__ == '__main__':
    app.run(debug=True)

