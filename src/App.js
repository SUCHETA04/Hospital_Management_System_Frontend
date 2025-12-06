import logo from './logo.svg';
import './App.css';
import { Navbar } from 'react-bootstrap';
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from "react-router-dom";
import Login from './Components/Login.js';
import Register from './Components/Register.js';
import DashBoard from './Components/DashBoard.js';

function App() {
  return (
    <div className="App">
      <Router>
      <div style={styles.container}>
        <h2>Welcome to Hospital Management System</h2>
        <nav>
          <Link to="/login" style={styles.link}>Login</Link> | 
          <Link to="/register" style={styles.link}>Register</Link>
        </nav>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<DashBoard />} />
        </Routes>
       
      </div>
    </Router>

    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "40px" },
  link: { margin: "10px", textDecoration: "none" },
};
export default App;