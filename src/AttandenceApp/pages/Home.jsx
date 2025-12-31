import { Link } from "react-router-dom";

export default function Home() {
  const stats = [
    { label: "Total Students", value: "45", icon: "👨‍🎓", color: "#e91e63" },
    { label: "Today's Attendance", value: "92%", icon: "📊", color: "#c2185b" },
    { label: "This Month", value: "88%", icon: "📅", color: "#ad1457" },
    { label: "Active Classes", value: "6", icon: "🏫", color: "#880e4f" }
  ];

  const quickActions = [
    { title: "Mark Attendance", description: "Take today's attendance", path: "/attendance", icon: "✓" },
    { title: "Add Student", description: "Register new student", path: "/students", icon: "+" },
    { title: "View Report", description: "Generate attendance reports", path: "/report", icon: "📈" },
    { title: "Settings", description: "System configuration", path: "#", icon: "⚙️" }
  ];

  const recentActivity = [
    { action: "Attendance marked", class: "Class 10-A", time: "10:30 AM", user: "John Doe" },
    { action: "New student added", class: "Sarah Smith", time: "Yesterday", user: "Admin" },
    { action: "Report generated", class: "Monthly Report", time: "2 days ago", user: "Jane Doe" }
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Attendance Management System</h1>
        <p>Efficiently manage student attendance with real-time tracking and reporting</p>
      </div>

      {/* Statistics Section */}
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <div style={{ fontSize: "24px" }}>{stat.icon}</div>
            <div className="stat-value" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex" style={{ marginTop: "40px", gap: "30px" }}>
        {/* Quick Actions */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Quick Actions</h3>
            <div style={{ display: "grid", gap: "15px", marginTop: "20px" }}>
              {quickActions.map((action, index) => (
                <Link 
                  to={action.path} 
                  key={index}
                  style={{ 
                    textDecoration: "none",
                    color: "inherit"
                  }}
                >
                  <div className="attendance-toggle" style={{ cursor: "pointer" }}>
                    <div style={{ fontSize: "20px" }}>{action.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: "600", color: "#e91e63" }}>{action.title}</div>
                      <div style={{ fontSize: "13px", color: "#666" }}>{action.description}</div>
                    </div>
                    <span style={{ color: "#e91e63" }}>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Recent Activity</h3>
            <div style={{ marginTop: "20px" }}>
              {recentActivity.map((activity, index) => (
                <div 
                  key={index} 
                  style={{ 
                    padding: "15px",
                    borderBottom: index < recentActivity.length - 1 ? "1px solid #ffeef2" : "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: "500", color: "#333" }}>{activity.action}</div>
                    <div style={{ fontSize: "13px", color: "#666" }}>{activity.class}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "13px", color: "#e91e63", fontWeight: "500" }}>{activity.time}</div>
                    <div style={{ fontSize: "12px", color: "#888" }}>{activity.user}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="card mt-30">
        <h3>System Status</h3>
        <div className="flex-between">
          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>Database</div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ 
                width: "100px", 
                height: "6px", 
                background: "#ffeef2", 
                borderRadius: "3px",
                overflow: "hidden"
              }}>
                <div style={{ 
                  width: "85%", 
                  height: "100%", 
                  background: "linear-gradient(90deg, #e91e63, #c2185b)",
                  borderRadius: "3px"
                }}></div>
              </div>
              <span style={{ color: "#e91e63", fontWeight: "600" }}>85%</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>Uptime</div>
            <div style={{ color: "#2e7d32", fontWeight: "600" }}>99.9%</div>
          </div>
          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "5px" }}>Last Backup</div>
            <div style={{ color: "#e91e63", fontWeight: "600" }}>Today, 02:00 AM</div>
          </div>
        </div>
      </div>
    </div>
  );
}