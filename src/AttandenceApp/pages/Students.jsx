import { useState } from "react";

export default function Students() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [classGrade, setClassGrade] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([
    { id: 1, name: "Ali Khan", rollNo: "2021001", classGrade: "10-A", email: "ali@email.com", joinDate: "2023-01-15" },
    { id: 2, name: "Sara Ahmed", rollNo: "2021002", classGrade: "10-A", email: "sara@email.com", joinDate: "2023-01-15" },
    { id: 3, name: "Ahmed Raza", rollNo: "2021003", classGrade: "10-B", email: "ahmed@email.com", joinDate: "2023-02-20" },
    { id: 4, name: "Fatima Noor", rollNo: "2021004", classGrade: "10-B", email: "fatima@email.com", joinDate: "2023-02-20" }
  ]);

  const addStudent = () => {
    if (!name || !rollNo || !classGrade) {
      alert("Please fill all required fields");
      return;
    }
    
    const newStudent = {
      id: students.length + 1,
      name,
      rollNo,
      classGrade,
      email: email || "N/A",
      joinDate: new Date().toISOString().split('T')[0]
    };
    
    setStudents([newStudent, ...students]);
    setName("");
    setRollNo("");
    setClassGrade("");
    setEmail("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Student Management</h2>
        <p>Add, edit, and manage student records</p>
      </div>

      <div className="flex" style={{ gap: "40px" }}>
        {/* Add Student Form */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Add New Student</h3>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div className="flex" style={{ gap: "15px" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Roll Number *</label>
                <input
                  type="text"
                  placeholder="e.g., 2021001"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
              </div>
              
              <div className="form-group" style={{ flex: 1 }}>
                <label>Class *</label>
                <select value={classGrade} onChange={(e) => setClassGrade(e.target.value)}>
                  <option value="">Select Class</option>
                  <option value="10-A">10-A</option>
                  <option value="10-B">10-B</option>
                  <option value="11-A">11-A</option>
                  <option value="11-B">11-B</option>
                  <option value="12-A">12-A</option>
                  <option value="12-B">12-B</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="text"
                placeholder="student@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <button className="btn-primary" onClick={addStudent}>
              Add Student
            </button>
          </div>

          {/* Statistics */}
          <div className="card mt-20">
            <h3>Class Distribution</h3>
            <div style={{ marginTop: "20px" }}>
              {["10-A", "10-B", "11-A", "11-B", "12-A", "12-B"].map(grade => {
                const count = students.filter(s => s.classGrade === grade).length;
                if (count === 0) return null;
                
                return (
                  <div key={grade} style={{ marginBottom: "15px" }}>
                    <div className="flex-between">
                      <span>{grade}</span>
                      <span style={{ color: "#e91e63", fontWeight: "600" }}>{count} students</span>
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
                        width: `${(count / students.length) * 100}%`, 
                        height: "100%", 
                        background: "linear-gradient(90deg, #e91e63, #c2185b)",
                        borderRadius: "4px"
                      }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Students List */}
        <div style={{ flex: 2 }}>
          <div className="card">
            <div className="flex-between mb-20">
              <h3>Students List</h3>
              <div style={{ color: "#e91e63", fontWeight: "600" }}>
                Total: {students.length} students
              </div>
            </div>
            
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Email</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td style={{ fontWeight: "600", color: "#e91e63" }}>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>
                        <span style={{
                          background: "#ffeef2",
                          color: "#e91e63",
                          padding: "4px 12px",
                          borderRadius: "20px",
                          fontSize: "13px",
                          fontWeight: "500"
                        }}>
                          {student.classGrade}
                        </span>
                      </td>
                      <td>{student.email}</td>
                      <td>{student.joinDate}</td>
                      <td>
                        <div className="flex" style={{ gap: "8px" }}>
                          <button className="btn-secondary btn-small">Edit</button>
                          <button 
                            className="btn-secondary btn-small"
                            onClick={() => deleteStudent(student.id)}
                            style={{ color: "#f44336", borderColor: "#ffcdd2" }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {students.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
                No students found. Add your first student using the form.
              </div>
            )}
          </div>

          {/* Import/Export Options */}
          <div className="card mt-20">
            <h3>Bulk Operations</h3>
            <div className="flex" style={{ gap: "15px", marginTop: "20px" }}>
              <button className="btn-secondary" style={{ flex: 1 }}>
                📥 Import from CSV
              </button>
              <button className="btn-secondary" style={{ flex: 1 }}>
                📤 Export to Excel
              </button>
              <button className="btn-secondary" style={{ flex: 1 }}>
                🖨️ Print List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}