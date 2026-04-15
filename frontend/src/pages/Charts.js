import React, { useEffect, useState } from "react";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
  PointElement,
  LineElement
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
  PointElement,
  LineElement
);

const Charts = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
   fetch("https://food-ordering-website-ldem.onrender.com/reportdata")
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data);
        setOrders(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // 🔹 SUMMARY
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.amt || 0),
    0
  );

  const users = new Set(orders.map((o) => o.emailid));
  const totalUsers = users.size;

  // 🔹 TOP ITEMS
  const itemMap = {};
  orders.forEach((o) => {
    const name = o.itemname || "Unknown";
    itemMap[name] = (itemMap[name] || 0) + Number(o.qty || 0);
  });

  const labels = Object.keys(itemMap);
  const values = Object.values(itemMap);

  // 🍔 FOOD COLORS
  const foodColors = ["#ff6b35", "#ff9f1c", "#ff3c38", "#2ec4b6", "#f4d35e"];

  const barData = {
    labels,
    datasets: [
      {
        label: "Items Sold",
        data: values,
        backgroundColor: foodColors,
      },
    ],
  };

  const pieData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: foodColors,
      },
    ],
  };

  // 🔹 DATE-WISE FIXED
  const dateMap = {};

  orders.forEach((o) => {
    if (!o.date) return;

    const d = new Date(o.date);
    if (isNaN(d)) return;

    const date = d.toLocaleDateString();

    dateMap[date] = (dateMap[date] || 0) + Number(o.amt || 0);
  });

  const dateLabels = Object.keys(dateMap);
  const dateValues = Object.values(dateMap);

  const lineData = {
    labels: dateLabels,
    datasets: [
      {
        label: "Daily Revenue",
        data: dateValues,
        borderColor: "#e63946",
        backgroundColor: "#ff6b35",
        tension: 0.4,
      },
    ],
  };

  return (
    <div
      className="container mt-4"
      style={{
        background: "#fff8f0",
        minHeight: "100vh",
        padding: "20px",
        borderRadius: "10px"
      }}
    >
      <h2 className="text-center mb-4" style={{ color: "#d35400" }}>
        📊 Admin Reports Dashboard
      </h2>

      {/* 🔹 SUMMARY CARDS */}
      <div className="row text-center mb-4">
        {[ 
          { title: "Total Users", value: totalUsers },
          { title: "Total Orders", value: totalOrders },
          { title: "Total Revenue", value: `₹${totalRevenue}` }
        ].map((card, i) => (
          <div className="col-md-4" key={i}>
            <div
              className="card p-3 shadow"
              style={{
                borderRadius: "15px",
                borderLeft: "6px solid #ff6b35",
                background: "#ffffff"
              }}
            >
              <h5>{card.title}</h5>
              <h3>{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 CHARTS */}
      <div className="row">
        <div className="col-md-6">
          <div style={chartBox}>
            <h5 className="text-center">Top Selling Items</h5>
            <Bar key="bar-chart" data={barData} />
          </div>
        </div>

        <div className="col-md-6">
          <div style={chartBox}>
            <h5 className="text-center">Item Distribution</h5>
            <Pie key="pie-chart" data={pieData} />
          </div>
        </div>

        <div className="col-md-12 mt-4">
          <div style={chartBox}>
            <h5 className="text-center">Date-wise Sales Report</h5>
            <Line key="line-chart" data={lineData} />
          </div>
        </div>
      </div>
    </div>
  );
};

// 💎 Reusable chart style
const chartBox = {
  background: "#ffffff",
  padding: "15px",
  borderRadius: "15px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

export default Charts;