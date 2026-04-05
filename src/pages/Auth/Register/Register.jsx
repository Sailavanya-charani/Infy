import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch("/api/student/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || data.error || "Registration failed");
        return;
      }

      alert("Registered Successfully!");
      navigate("/login");
    } catch (err) {
      console.error("Register Error:", err);
      setError("Server error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">

        {/* Left Side */}
        <div className="register-left">
          <h2>Create Account</h2>
          <p>Join us and start your journey</p>
        </div>

        {/* Right Side */}
        <div className="register-right">
          <h3>Sign Up</h3>

          <form onSubmit={handleSubmit}>

            {/* Username */}
            <div className="register-input-group">
              <FaUser className="register-icon" />
              <input
                type="text"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange("username")}
              />
            </div>

            {/* Email */}
            <div className="register-input-group">
              <FaEnvelope className="register-icon" />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange("email")}
              />
            </div>

            {/* Password */}
            <div className="register-input-group">
              <FaLock className="register-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={handleChange("password")}
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {error && <p className="register-error">{error}</p>}

            <button className="register-btn" disabled={isLoading}>
              {isLoading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="register-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Sign In</span>
          </p>

        </div>
      </div>
    </div>
  );
}