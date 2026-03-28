from flask import Flask, jsonify, request
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

# 🔐 Replace with your WooCommerce credentials
BASE_URL = "https://yourstore.com/wp-json/wc/v3"
CK = "ck_xxx"
CS = "cs_xxx"

auth = (CK, CS)

# 🧠 In-memory logs
logs = []


@app.route('/customers', methods=['GET'])
def get_customers():
    return jsonify([
        {
            "id": 1,
            "first_name": "Suhani",
            "last_name": "Parab",
            "email": "suhani@test.com",
            "total_orders": 3,
            "total_spent": 7500
        },
        {
            "id": 2,
            "first_name": "Rahul",
            "last_name": "Sharma",
            "email": "rahul@test.com",
            "total_orders": 1,
            "total_spent": 1200
        },
         {
            "id": 3,
            "first_name": "Raj",
            "last_name": "Sharma",
            "email": "raj@test.com",
            "total_orders": 2,
            "total_spent": 12500
        },
         {
            "id": 4,
            "first_name": "Teja",
            "last_name": "Naik",
            "email": "teja@test.com",
            "total_orders": 10,
            "total_spent": 11200
        },
         {
            "id": 5,
            "first_name": "Siya",
            "last_name": "Verekar",
            "email": "siya@test.com",
            "total_orders": 10,
            "total_spent": 12000
        },
         {
            "id": 6,
            "first_name": "Raj",
            "last_name": "Thakur",
            "email": "thakur@test.com",
            "total_orders": 6,
            "total_spent": 13000
        }

    
    ])


@app.route('/orders', methods=['GET'])
def get_orders():
    return jsonify([
        {
            "id": 101,
            "customer_name": "Suhani Parab",
            "status": "completed",
            "total": "2500"
        },
        {
            "id": 102,
            "customer_name": "Rahul Sharma",
            "status": "pending",
            "total": "1200"
        },
        {
            "id": 103,
            "customer_name": "Raj Sharma",
            "status": "pending",
            "total": "12500"
        },
        {
            "id": 104,
            "customer_name": "Teja Naik",
            "status": "completed",
            "total": "11200"
        },
        {
            "id": 105,
            "customer_name": "Siya Verekar",
            "status": "pending",
            "total": "12000"
        },
        {
            "id": 106,
            "customer_name": "Raj Thakur",
            "status": "pending",
            "total": "13000"
        }
    ])


# 💬 Communication workflow
@app.route('/send-message', methods=['POST'])
def send_message():
    data = request.json

    message = f"Message sent to {data['email']} for Order #{data['order_id']} ({data['type']})"
    logs.append(message)

    return jsonify({"status": "success", "message": message})


# 📜 Logs
@app.route('/logs', methods=['GET'])
def get_logs():
    return jsonify(logs)


if __name__ == '__main__':
    app.run(debug=True)