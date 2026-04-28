import React, { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

function Dashboard() {
  const [threats, setThreats] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [search, setSearch] = useState("");

  const [stats, setStats] = useState({
    total: 120,
    users: 50
  });

  const [chartData, setChartData] = useState([
    { name: "Mon", threats: 2 },
    { name: "Tue", threats: 4 },
    { name: "Wed", threats: 6 },
    { name: "Thu", threats: 3 },
    { name: "Fri", threats: 5 }
  ]);

  const [pieData, setPieData] = useState([
    { name: "Phishing", value: 5 },
    { name: "Fake Login", value: 3 },
    { name: "Malware", value: 2 }
  ]);

  const colors = ["#38bdf8", "#facc15", "#f87171"];

  // 🔥 LIVE SIMULATION
  useEffect(() => {
    const interval = setInterval(() => {
      const types = ["Phishing", "Fake Login", "Malware"];
      const randomType = types[Math.floor(Math.random() * 3)];

      const newThreat = {
        id: Date.now(),
        email: `user${Math.floor(Math.random() * 100)}@company.com`,
        type: randomType,
        time: new Date().toLocaleTimeString()
      };

      setThreats(prev => [newThreat, ...prev.slice(0, 7)]);
      setAlerts(prev => [...prev, newThreat]);

      setTimeout(() => {
        setAlerts(prev => prev.filter(a => a.id !== newThreat.id));
      }, 3000);

      setStats(prev => ({
        total: prev.total + 1,
        users: prev.users + (Math.random() > 0.5 ? 1 : 0)
      }));

      const randomDay = Math.floor(Math.random() * 5);
      setChartData(prev =>
        prev.map((d, i) =>
          i === randomDay ? { ...d, threats: d.threats + 1 } : d
        )
      );

      // update pie
      setPieData(prev =>
        prev.map(p =>
          p.name === randomType ? { ...p, value: p.value + 1 } : p
        )
      );

    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const filteredThreats = threats.filter(t =>
    t.email.toLowerCase().includes(search.toLowerCase()) ||
    t.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* ALERTS */}
      {alerts.map((a, i) => (
        <div key={a.id} style={{
          position: "fixed",
          top: `${20 + i * 60}px`,
          right: "20px",
          background: "#7f1d1d",
          padding: "12px 16px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.5)"
        }}>
          🚨 {a.type} blocked
        </div>
      ))}

      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Dashboard</h1>

      {/* STATS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <StatCard title="Threats Blocked" value={stats.total} />
        <StatCard title="Users Protected" value={stats.users} />
      </div>

      {/* CHARTS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "20px",
        marginTop: "40px"
      }}>
        {/* BAR */}
        <div style={boxStyle}>
          <h3>Weekly Threat Activity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="threats" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE */}
        <div style={boxStyle}>
          <h3>Threat Types</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={80}>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* TABLE */}
      <div style={{ ...boxStyle, marginTop: "40px" }}>
        <h3>Live Threat Feed</h3>

        <input
          placeholder="Search threats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            marginTop: "10px",
            padding: "8px",
            borderRadius: "6px",
            border: "none",
            width: "100%"
          }}
        />

        <table style={{ width: "100%", marginTop: "15px" }}>
          <thead>
            <tr>
              <th align="left">Email</th>
              <th align="left">Type</th>
              <th align="left">Time</th>
              <th align="left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredThreats.map(t => (
              <tr key={t.id}>
                <td>{t.email}</td>
                <td>{t.type}</td>
                <td>{t.time}</td>
                <td style={{ color: "#f87171" }}>Blocked</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* COMPONENTS */
function StatCard({ title, value }) {
  return (
    <div style={{
      flex: 1,
      background: "#1e293b",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.4)"
    }}>
      <h3 style={{ fontSize: "14px", color: "#94a3b8" }}>{title}</h3>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

const boxStyle = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.4)"
};

export default Dashboard;