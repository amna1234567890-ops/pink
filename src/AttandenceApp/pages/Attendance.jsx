import { useState, useEffect } from "react";

export default function Attendance() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState("10-A");
  const [attendanceData, setAttendanceData] = useState([
    { id: 1, name: "Ali Khan", rollNo: "2021001", present: true },
    { id: 2, name: "Sara Ahmed", rollNo: "2021002", present: false },
    { id: 3, name: "Ahmed Raza", rollNo: "2021003", present: true },
    { id: 4, name: "Fatima Noor", rollNo: "2021004", present: true },
    { id: 5, name: "Bilal Khan", rollNo: "2021005", present: false },
    { id: 6, name: "Zainab Ali", rollNo: "2021006", present: true },
    { id: 7, name: "Omar Farooq", rollNo: "2021007", present: true },
    { id: 8, name: "Ayesha Malik", rollNo: "2021008", present: false }
  ]);

  const toggleAttendance = (id) => {
    setAttendanceData(attendanceData.map(student => 
      student.id === id ? { ...student, present: !student.present } : student
    ));
  };

  const markAllPresent = () => {
    setAttendanceData(attendanceData.map(student => ({ ...student, present: true })));
  };

  const markAllAbsent = () => {
    setAttendanceData(attendanceData.map(student => ({ ...student, present: false })));
  };

  const saveAttendance = () => {
    const presentCount = attendanceData.filter(s => s.present).length;
    const absentCount = attendanceData.length - presentCount;
    alert(`Attendance saved!\nPresent: ${presentCount}\nAbsent: ${absentCount}\nDate: ${date}`);
  };

  const presentCount = attendanceData.filter(s => s.present).length;
  const totalCount = attendanceData.length;
  const attendancePercentage = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

  return (
    <div className="page">
      <div className="page-header">
        <h2>Attendance Management</h2>
        <p>Mark and manage daily attendance records</p>
      </div>

      <div className="flex" style={{ gap: "40px" }}>
        {/* Left Column: Filters and Controls */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Attendance Settings</h3>
            
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label>Class</label>
              <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
                <option value="10-A">10-A</option>
                <option value="10-B">10-B</option>
                <option value="11-A">11-A</option>
                <option value="11-B">11-B</option>
                <option value="12-A">12-A</option>
                <option value="12-B">12-B</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Subject (Optional)</label>
              <select>
                <option value="">All Subjects</option>
                <option value="math">Mathematics</option>
                <option value="science">Science</option>
                <option value="english">English</option>
                <option value="history">History</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Session</label>
              <div className="flex" style={{ gap: "10px" }}>
                <button className="btn-secondary" style={{ flex: 1 }}>Morning</button>
                <button className="btn-secondary" style={{ flex: 1 }}>Afternoon</button>
              </div>
            </div>
            
            <div className="mt-30">
              <button className="btn-primary" style={{ width: "100%" }} onClick={saveAttendance}>
                💾 Save Attendance
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="card mt-20">
            <h3>Today's Summary</h3>
            <div style={{ marginTop: "20px" }}>
              <div className="flex-between" style={{ marginBottom: "15px" }}>
                <span>Total Students</span>
                <span style={{ fontWeight: "600", color: "#e91e63" }}>{totalCount}</span>
              </div>
              <div className="flex-between" style={{ marginBottom: "15px" }}>
                <span>Present</span>
                <span style={{ fontWeight: "600", color: "#2e7d32" }}>{presentCount}</span>
              </div>
              <div className="flex-between" style={{ marginBottom: "15px" }}>
                <span>Absent</span>
                <span style={{ fontWeight: "600", color: "#c62828" }}>{totalCount - presentCount}</span>
              </div>
              <div className="flex-between">
                <span>Attendance Rate</span>
                <span style={{ fontWeight: "600", color: "#e91e63" }}>{attendancePercentage}%</span>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div style={{ 
              width: "100%", 
              height: "10px", 
              background: "#ffeef2", 
              borderRadius: "5px",
              marginTop: "20px",
              overflow: "hidden"
            }}>
              <div style={{ 
                width: `${attendancePercentage}%`, 
                height: "100%", 
                background: "linear-gradient(90deg, #e91e63, #c2185b)",
                borderRadius: "5px"
              }}></div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card mt-20">
            <h3>Quick Actions</h3>
            <div className="flex" style={{ gap: "10px", marginTop: "15px" }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={markAllPresent}>
                ✓ Mark All Present
              </button>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={markAllAbsent}>
                ✗ Mark All Absent
              </button>
            </div>
            <button className="btn-secondary" style={{ width: "100%", marginTop: "10px" }}>
              📤 Export Today's Report
            </button>
          </div>
        </div>

        {/* Right Column: Attendance List */}
        <div style={{ flex: 2 }}>
          <div className="card">
            <div className="flex-between mb-20">
              <div>
                <h3 style={{ marginBottom: "5px" }}>Class {selectedClass} - {date}</h3>
                <div style={{ color: "#666", fontSize: "14px" }}>
                  {presentCount} present, {totalCount - presentCount} absent
                </div>
              </div>
              <div className="flex" style={{ gap: "10px" }}>
                <button className="btn-secondary btn-small">📄 Previous</button>
                <button className="btn-secondary btn-small">📅 Calendar</button>
              </div>
            </div>

            <div style={{ maxHeight: "500px", overflowY: "auto" }}>
              {attendanceData.map((student) => (
                <div key={student.id} className="attendance-toggle">
                  <div style={{ display: "flex", alignItems: "center", gap: "15px", flex: 1 }}>
                    <div style={{ 
                      width: "40px", 
                      height: "40px", 
                      background: "#ffeef2", 
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#e91e63",
                      fontWeight: "600",
                      fontSize: "14px"
                    }}>
                      {student.rollNo.slice(-2)}
                    </div>
                    <div>
                      <div style={{ fontWeight: "500", color: "#333" }}>{student.name}</div>
                      <div style={{ fontSize: "13px", color: "#666" }}>Roll No: {student.rollNo}</div>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => toggleAttendance(student.id)}
                    className={student.present ? "btn-primary" : "btn-secondary"}
                    style={{ 
                      minWidth: "120px",
                      background: student.present ? "linear-gradient(45deg, #e91e63, #c2185b)" : "white",
                      color: student.present ? "white" : "#666"
                    }}
                  >
                    {student.present ? "✓ Present" : "✗ Absent"}
                  </button>
                </div>
              ))}
            </div>

            {/* Summary Footer */}
            <div style={{ 
              marginTop: "30px", 
              padding: "20px", 
              background: "#fff5f7",
              borderRadius: "10px",
              border: "1px solid #ffeef2"
            }}>
              <div className="flex-between">
                <div>
                  <div style={{ fontSize: "14px", color: "#666" }}>Status Summary</div>
                  <div style={{ fontSize: "20px", fontWeight: "700", color: "#e91e63" }}>
                    {attendancePercentage}% Attendance
                  </div>
                </div>
                <div className="flex" style={{ gap: "20px" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "24px", fontWeight: "700", color: "#2e7d32" }}>{presentCount}</div>
                    <div style={{ fontSize: "12px", color: "#666" }}>PRESENT</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "24px", fontWeight: "700", color: "#c62828" }}>{totalCount - presentCount}</div>
                    <div style={{ fontSize: "12px", color: "#666" }}>ABSENT</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Attendance History */}
          <div className="card mt-20">
            <h3>Recent Attendance History</h3>
            <div className="table-responsive" style={{ marginTop: "20px" }}>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Class</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Rate</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { date: "2024-03-15", class: "10-A", present: 32, absent: 2, rate: 94 },
                    { date: "2024-03-14", class: "10-A", present: 30, absent: 4, rate: 88 },
                    { date: "2024-03-13", class: "10-A", present: 33, absent: 1, rate: 97 },
                    { date: "2024-03-12", class: "10-A", present: 31, absent: 3, rate: 91 }
                  ].map((record, index) => (
                    <tr key={index}>
                      <td>{record.date}</td>
                      <td>{record.class}</td>
                      <td style={{ color: "#2e7d32", fontWeight: "600" }}>{record.present}</td>
                      <td style={{ color: "#c62828", fontWeight: "600" }}>{record.absent}</td>
                      <td>
                        <div style={{ 
                          background: "#ffeef2",
                          color: "#e91e63",
                          padding: "4px 12px",
                          borderRadius: "20px",
                          fontSize: "13px",
                          fontWeight: "500",
                          display: "inline-block"
                        }}>
                          {record.rate}%
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${record.rate >= 90 ? 'status-present' : 'status-absent'}`}>
                          {record.rate >= 90 ? 'Good' : 'Needs Attention'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}