from flask import Flask, render_template, jsonify, request
from game_engine import GameEngine

app = Flask(__name__)
game = GameEngine()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/state')
def get_state():
    return jsonify(game.get_state())

@app.route('/api/next_turn', methods=['POST'])
def next_turn():
    state = game.next_turn()
    return jsonify(state)

@app.route('/api/action', methods=['POST'])
def execute_action():
    data = request.json
    action_type = data.get('type')
    payload = data.get('payload', {})
    result = game.execute_action(action_type, payload)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
