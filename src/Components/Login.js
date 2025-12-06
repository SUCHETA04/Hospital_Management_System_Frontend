import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login({setIsLoggedIn}) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.email || !formData.password) {
      setMessage("Please fill all fields");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setMessage("Invalid email format");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:8084/api/auth/login", formData);
      if (res.data === "Login successful!") {
        setMessage("Login successful!");
        setIsLoggedIn(true);
        navigate("/dashboard"); // ✅ redirect after login
      } else {
        setMessage(res.data.message || "Invalid credentials");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid username or password");
    }
  };

  return (
    <div style={styles.container}>
      <h3>Login</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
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
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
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

export default Login;