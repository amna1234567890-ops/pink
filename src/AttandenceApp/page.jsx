import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Students.jsx";
import Attendance from "./pages/Attendance.jsx";
import Report from "./pages/Report.jsx";
import "./style.css";

function Navigation() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="nav">
      <Link to="/" className={isActive("/")}>Home</Link>
      <Link to="/students" className={isActive("/students")}>Students</Link>
      <Link to="/attendance" className={isActive("/attendance")}>Attendance</Link>
      <Link to="/report" className={isActive("/report")}>Report</Link>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </BrowserRouter>
  );
}