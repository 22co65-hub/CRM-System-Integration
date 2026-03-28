import React, { useEffect, useState } from "react";
import "./App.css";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function App() {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [logs, setLogs] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [insights, setInsights] = useState([]);

  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    fetchCustomers();
    fetchOrders();
    fetchLogs();
  }, []);

  useEffect(() => {
  fetchCustomers();
  fetchOrders();
  fetchLogs();

  const interval = setInterval(() => {
    fetchOrders();
    fetchLogs();
  }, 2000);

  return () => clearInterval(interval);
}, []);

  // ✅ Customers API (safe)
  const fetchCustomers = () => {
    fetch("http://127.0.0.1:5000/customers")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCustomers(data);
        } else {
          console.error("Customers API error:", data);
          setCustomers([]);
        }
      });
  };

  // ✅ Orders API (safe)
  const fetchOrders = () => {
    fetch("http://127.0.0.1:5000/orders")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          console.error("Orders API error:", data);
          setOrders([]);
        }
      });
  };

  // ✅ Logs
  const fetchLogs = () => {
    fetch("http://127.0.0.1:5000/logs")
      .then(res => res.json())
      .then(data => setLogs(Array.isArray(data) ? data : []));
  };

  // ✅ Send message
  const sendMessage = (order, type) => {
    fetch("http://127.0.0.1:5000/send-message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: "customer@email.com",
        order_id: order.id,
        type: type
      })
    }).then(() => fetchLogs());
  };

  // ✅ Login
  const handleLogin = () => {
    if (username === "admin" && password === "admin") {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  // ✅ Safe filters
  const filteredCustomers = Array.isArray(customers)
    ? customers.filter(c =>
        c.email.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const filteredOrders = Array.isArray(orders)
    ? orders.filter(o =>
        statusFilter === "all" ? true : o.status === statusFilter
      )
    : [];

  // ✅ AI Insights
  useEffect(() => {
    if (customers.length > 0) {
      const result = customers.map(c => {
        if (c.total_spent > 10000) {
          return `💎 High-value customer: ${c.first_name}`;
        } else if (c.total_orders > 2) {
          return `🔁 Repeat customer: ${c.first_name}`;
        } else {
          return `📢 New customer: ${c.first_name}`;
        }
      });
      setInsights(result);
    }
  }, [customers]);

  // ✅ Chart Data
  const chartData = {
    labels: orders.map((o, i) => `#${i + 1}`),
    datasets: [
      {
        label: "Order Amount",
        data: orders.map(o => Number(o.total || 0))
      }
    ]
  };

  // 🔐 Login Screen
if (!loggedIn) {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #4f46e5, #7c3aed)"
    }}>
      <div style={{
        width: "350px",
        padding: "30px",
        borderRadius: "15px",
        background: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        textAlign: "center"
      }}>
        
        <h2 style={{ marginBottom: "10px" }}>🔐 CRM Login</h2>
        <p style={{ color: "gray", marginBottom: "20px" }}>
          Welcome back! Please login
        </p>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#4f46e5",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Login
        </button>

        <p style={{ marginTop: "15px", fontSize: "12px", color: "gray" }}>
          Use admin / admin
        </p>
      </div>
    </div>
  );
}

  // 🚀 MAIN UI
  return (
    <div className="container">
      <h1 style={{ fontWeight: "600" }}>
  🚀 CRM Dashboard
      </h1>

      {/* Dashboard Cards */}
      <div className="card-container">
        <div className="card">
          <h3>Total Customers</h3>
          <p>{customers.length}</p>
        </div>
        <div className="card">
          <h3>Total Orders</h3>
          <p>{orders.length}</p>
        </div>
        <div className="card">
          <h3>Revenue</h3>
          <p>
            ₹{orders.reduce((sum, o) => sum + Number(o.total || 0), 0)}
          </p>
        </div>
      </div>

      {/* Customers */}
      <h2>Customers</h2>
      <input
        placeholder="Search by email"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Total Orders</th>
            <th>Total Spent</th>
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map(c => (
            <tr key={c.id}
              style={{
                background: c.total_spent > 5000 ? "#e6ffe6" : "white"
              }}>
              <td>{c.first_name} {c.last_name}</td>
              <td>{c.email}</td>
              <td>{c.total_orders}</td>
              <td>₹{c.total_spent}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Orders */}
      <h2>Orders</h2>
      <select onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customer_name}</td>
              <td style={{
                color:
                  o.status === "completed" ? "green" :
                  o.status === "pending" ? "orange" : "red",
                fontWeight: "bold"
              }}>
                {o.status}
              </td>
              <td>₹{o.total}</td>
              <td>
                <button onClick={() => sendMessage(o, "Order Placed")}>
                  Notify
                </button>
                <button onClick={() => sendMessage(o, "Order Completed")}>
                  Thank You
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Logs */}
      <h2>Communication Logs</h2>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>

      {/* Chart */}
      <h2>📊 Sales Overview</h2>
      <Bar data={chartData} />

      {/* AI Insights */}
      <h2>🤖 AI Recommendations</h2>
      <ul>
        {insights.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;