from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json
import os



app = Flask(__name__, static_folder=None)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "data.json")

#Serve Frontend
@app.route("/")
def serve_index():
    return send_from_directory("../frontend", "index.html")

@app.route("/static/<path:filename>")
def serve_static(filename):
    return send_from_directory("../frontend", filename)

# Helper functions to read/write expenses from/to the JSON file
def read_expenses():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r") as f:
        return json.load(f)
   
def write_expenses(expenses):
    with open(DATA_FILE, "w") as f:
        json.dump(expenses, f, indent=2)

#API Endpoints
@app.route("/expenses", methods=["GET"])
def get_expenses():
    expenses = read_expenses()
    return jsonify(expenses)

@app.route("/expenses", methods=["POST"])
def add_expenses():
    data = request.get_json()
    expenses = read_expenses()

    new_expense = {
        "id" : len(expenses) + 1,
        "name" : data["name"],
        "amount" : data["amount"],
        "category" : data["category"]
    }

    
    expenses.append(new_expense)
    write_expenses(expenses)
    return jsonify(new_expense), 201

@app.route("/expenses/<int:expense_id>", methods=["DELETE"])
def delete_expense(expense_id):
    expenses = read_expenses()
    expenses = [e for e in expenses if e["id"] != expense_id]
    write_expenses(expenses)
    return jsonify({"message": "Deleted successfully"}), 200

#Run the Flask app/server
if __name__ == "__main__":
    app.run(debug=True)