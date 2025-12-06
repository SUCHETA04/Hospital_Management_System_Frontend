import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.name || !formData.email || !formData.password) {
      setMessage("Please fill all fields");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setMessage("Invalid email format");
      return false;
    }
    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:8084/api/auth/register", formData);
      if (res.data.includes("User registered successfully!")) {
        setMessage("Registration successful! Redirecting...");
        setTimeout(() => navigate("/login"), 1500); // ✅ redirect after register
      } else {
        setMessage(res.data.message || "Registration failed");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      <h3>Register</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password (min 6 chars)"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

const styles = {
  container: { marginTop: "40px" },
  form: { display: "flex", flexDirection: "column", alignItems: "center" },
  input: { margin: "5px", padding: "10px", width: "250px" },
  button: { padding: "10px 20px", marginTop: "10px", cursor: "pointer" },
};

export default Register;