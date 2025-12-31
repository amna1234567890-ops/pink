import { useState } from "react";

export default function Report() {
  const [reportType, setReportType] = useState("daily");
  const [selectedClass, setSelectedClass] = useState("10-A");
  const [startDate, setStartDate] = useState("2024-03-01");
  const [endDate, setEndDate] = useState("2024-03-15");

  const attendanceData = [
    { name: "Ali Khan", present: 28, absent: 2, percentage: 93 },
    { name: "Sara Ahmed", present: 27, absent: 3, percentage: 90 },
    { name: "Ahmed Raza", present: 29, absent: 1, percentage: 97 },
    { name: "Fatima Noor", present: 26, absent: 4, percentage: 87 },
    { name: "Bilal Khan", present: 25, absent: 5, percentage: 83 },
    { name: "Zainab Ali", present: 30, absent: 0, percentage: 100 },
    { name: "Omar Farooq", present: 28, absent: 2, percentage: 93 },
    { name: "Ayesha Malik", present: 24, absent: 6, percentage: 80 }
  ];

  const classStats = [
    { class: "10-A", total: 35, present: 32, percentage: 91 },
    { class: "10-B", total: 32, present: 30, percentage: 94 },
    { class: "11-A", total: 30, present: 27, percentage: 90 },
    { class: "11-B", total: 28, present: 25, percentage: 89 },
    { class: "12-A", total: 33, present: 31, percentage: 94 },
    { class: "12-B", total: 29, present: 26, percentage: 90 }
  ];

  const generateReport = () => {
    alert(`Report generated for ${reportType} report\nClass: ${selectedClass}\nPeriod: ${startDate} to ${endDate}`);
  };

  const exportToPDF = () => {
    alert("Exporting report to PDF...");
  };

  const exportToExcel = () => {
    alert("Exporting report to Excel...");
  };

  const printReport = () => {
    alert("Opening print dialog...");
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Attendance Reports & Analytics</h2>
        <p>Generate detailed attendance reports and view analytics</p>
      </div>

      {/* Report Filters */}
      <div className="card">
        <h3>Generate Report</h3>
        <div className="flex" style={{ gap: "20px", marginTop: "20px" }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Report Type</label>
            <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="daily">Daily Report</option>
              <option value="weekly">Weekly Report</option>
              <option value="monthly">Monthly Report</option>
              <option value="term">Term Report</option>
              <option value="custom">Custom Period</option>
            </select>
          </div>
          
          <div className="form-group" style={{ flex: 1 }}>
            <label>Class</label>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
              <option value="all">All Classes</option>
              <option value="10-A">10-A</option>
              <option value="10-B">10-B</option>
              <option value="11-A">11-A</option>
              <option value="11-B">11-B</option>
              <option value="12-A">12-A</option>
              <option value="12-B">12-B</option>
            </select>
          </div>
        </div>
        
        <div className="flex" style={{ gap: "20px", marginTop: "20px" }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          
          <div className="form-group" style={{ flex: 1 }}>
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex" style={{ gap: "15px", marginTop: "30px" }}>
          <button className="btn-primary" onClick={generateReport}>
            📊 Generate Report
          </button>
          <button className="btn-secondary" onClick={exportToPDF}>
            📥 Export PDF
          </button>
          <button className="btn-secondary" onClick={exportToExcel}>
            📥 Export Excel
          </button>
          <button className="btn-secondary" onClick={printReport}>
            🖨️ Print
          </button>
        </div>
      </div>

      {/* Statistics Overview */}
      <div className="stats-container mt-20">
        <div className="stat-card">
          <div style={{ fontSize: "24px" }}>📈</div>
          <div className="stat-value">91%</div>
          <div className="stat-label">Overall Attendance</div>
        </div>
        
        <div className="stat-card">
          <div style={{ fontSize: "24px" }}>🎯</div>
          <div className="stat-value">94%</div>
          <div className="stat-label">This Month</div>
        </div>
        
        <div className="stat-card">
          <div style={{ fontSize: "24px" }}>⭐</div>
          <div className="stat-value">6</div>
          <div className="stat-label">Perfect Attendance</div>
        </div>
        
        <div className="stat-card">
          <div style={{ fontSize: "24px" }}>⚠️</div>
          <div className="stat-value">3</div>
          <div className="stat-label">Needs Attention</div>
        </div>
      </div>

      <div className="flex" style={{ gap: "40px", marginTop: "30px" }}>
        {/* Individual Student Report */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <div className="flex-between mb-20">
              <h3>Individual Attendance</h3>
              <div style={{ fontSize: "14px", color: "#666" }}>
                Period: {startDate} to {endDate}
              </div>
            </div>
            
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Percentage</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((student, index) => (
                    <tr key={index}>
                      <td style={{ fontWeight: "500" }}>{student.name}</td>
                      <td style={{ color: "#2e7d32", fontWeight: "600" }}>{student.present}</td>
                      <td style={{ color: "#c62828", fontWeight: "600" }}>{student.absent}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{ 
                            width: "60px", 
                            height: "6px", 
                            background: "#ffeef2", 
                            borderRadius: "3px",
                            overflow: "hidden"
                          }}>
                            <div style={{ 
                              width: `${student.percentage}%`, 
                              height: "100%", 
                              background: student.percentage >= 90 ? 
                                "linear-gradient(90deg, #4caf50, #2e7d32)" :
                                student.percentage >= 80 ?
                                "linear-gradient(90deg, #ff9800, #f57c00)" :
                                "linear-gradient(90deg, #f44336, #c62828)",
                              borderRadius: "3px"
                            }}></div>
                          </div>
                          <span style={{ 
                            color: student.percentage >= 90 ? "#2e7d32" :
                                   student.percentage >= 80 ? "#ff9800" : "#c62828",
                            fontWeight: "600"
                          }}>
                            {student.percentage}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${student.percentage >= 90 ? 'status-present' : 'status-absent'}`}>
                          {student.percentage >= 90 ? 'Good' : 
                           student.percentage >= 80 ? 'Fair' : 'Poor'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Class Comparison */}
          <div className="card mt-20">
            <h3>Class Performance</h3>
            <div style={{ marginTop: "20px" }}>
              {classStats.map((stat, index) => (
                <div key={index} style={{ marginBottom: "15px" }}>
                  <div className="flex-between">
                    <span>{stat.class}</span>
                    <span style={{ fontWeight: "600", color: "#e91e63" }}>{stat.percentage}%</span>
                  </div>
                  <div style={{ 
                    width: "100%", 
                    height: "8px", 
                    background: "#ffeef2", 
                    borderRadius: "4px",
                    marginTop: "5px",
                    overflow: "hidden"
                  }}>
                    <div style={{ 
                      width: `${stat.percentage}%`, 
                      height: "100%", 
                      background: "linear-gradient(90deg, #e91e63, #c2185b)",
                      borderRadius: "4px"
                    }}></div>
                  </div>
                  <div style={{ 
                    fontSize: "12px", 
                    color: "#666", 
                    marginTop: "5px",
                    display: "flex",
                    justifyContent: "space-between"
                  }}>
                    <span>{stat.present} present of {stat.total}</span>
                    <span>{stat.total - stat.present} absent</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analytics & Charts */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Attendance Trends</h3>
            <div className="chart-container">
              <div style={{ 
                height: "200px", 
                display: "flex", 
                alignItems: "flex-end", 
                gap: "15px",
                marginTop: "20px"
              }}>
                {[85, 88, 92, 90, 87, 91, 94].map((value, index) => (
                  <div key={index} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ 
                      height: `${value * 2}px`, 
                      background: "linear-gradient(to top, #e91e63, #c2185b)",
                      borderRadius: "6px 6px 0 0",
                      position: "relative"
                    }}>
                      <div style={{ 
                        position: "absolute",
                        top: "-25px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        color: "#e91e63",
                        fontWeight: "600",
                        fontSize: "12px"
                      }}>
                        {value}%
                      </div>
                    </div>
                    <div style={{ 
                      fontSize: "12px", 
                      color: "#666", 
                      marginTop: "10px",
                      fontWeight: "500"
                    }}>
                      Day {index + 1}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ 
                textAlign: "center", 
                marginTop: "30px", 
                color: "#666",
                fontSize: "14px"
              }}>
                Last 7 Days Attendance Trend
              </div>
            </div>
          </div>

          {/* Top Performers */}
          <div className="card mt-20">
            <h3>Top Performers</h3>
            <div style={{ marginTop: "20px" }}>
              {attendanceData
                .sort((a, b) => b.percentage - a.percentage)
                .slice(0, 5)
                .map((student, index) => (
                  <div key={index} className="attendance-toggle">
                    <div className="flex" style={{ alignItems: "center", gap: "15px", flex: 1 }}>
                      <div style={{ 
                        width: "32px", 
                        height: "32px", 
                        background: "#ffeef2", 
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#e91e63",
                        fontWeight: "600",
                        fontSize: "16px"
                      }}>
                        {index + 1}
                      </div>
                      <div>
                        <div style={{ fontWeight: "500", color: "#333" }}>{student.name}</div>
                        <div style={{ fontSize: "13px", color: "#666" }}>
                          {student.present} days present
                        </div>
                      </div>
                    </div>
                    <div style={{ 
                      background: student.percentage === 100 ? "#e8f5e9" : "#ffeef2",
                      color: student.percentage === 100 ? "#2e7d32" : "#e91e63",
                      padding: "6px 15px",
                      borderRadius: "20px",
                      fontWeight: "600",
                      fontSize: "14px"
                    }}>
                      {student.percentage}%
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Report Summary */}
          <div className="card mt-20">
            <h3>Report Summary</h3>
            <div style={{ marginTop: "20px" }}>
              <div className="flex-between" style={{ marginBottom: "10px" }}>
                <span>Report Period:</span>
                <span style={{ fontWeight: "500", color: "#e91e63" }}>
                  {startDate} to {endDate}
                </span>
              </div>
              <div className="flex-between" style={{ marginBottom: "10px" }}>
                <span>Total Students:</span>
                <span style={{ fontWeight: "500" }}>35</span>
              </div>
              <div className="flex-between" style={{ marginBottom: "10px" }}>
                <span>Average Attendance:</span>
                <span style={{ fontWeight: "500", color: "#2e7d32" }}>91%</span>
              </div>
              <div className="flex-between" style={{ marginBottom: "10px" }}>
                <span>Best Class:</span>
                <span style={{ fontWeight: "500", color: "#e91e63" }}>10-A (94%)</span>
              </div>
              <div className="flex-between">
                <span>Generated On:</span>
                <span style={{ fontWeight: "500" }}>{new Date().toLocaleDateString()}</span>
              </div>
            </div>
            
            <div style={{ 
              marginTop: "30px", 
              padding: "20px", 
              background: "#fff5f7",
              borderRadius: "10px",
              border: "1px solid #ffeef2"
            }}>
              <div style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
                Recommendations
              </div>
              <ul style={{ 
                margin: "0", 
                paddingLeft: "20px", 
                color: "#666",
                fontSize: "13px"
              }}>
                <li>3 students have attendance below 80%</li>
                <li>Consider parent meetings for low attendance cases</li>
                <li>Overall attendance is above target (90%)</li>
                <li>Class 10-B shows consistent improvement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}