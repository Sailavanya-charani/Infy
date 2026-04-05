import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin, adminRegister } from "../../../services/api";
import "./AdminLogin.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function AdminLogin() {
  const [toggled, setToggled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  // Login form state
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  // Register form state
  const [registerForm, setRegisterForm] = useState({ username: "", email: "", password: "" });

  const handleRegisterMode = (e) => {
    e.preventDefault();
    setToggled(true);
    setApiError("");
  };

  const handleLoginMode = (e) => {
    e.preventDefault();
    setToggled(false);
    setApiError("");
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginForm.username || !loginForm.password) {
      setApiError("Username and password are required.");
      return;
    }

    try {
      setIsLoading(true);
      setApiError("");
      const data = await adminLogin(loginForm.username, loginForm.password);

      // Set directly in local storage
      const userData = { username: loginForm.username, role: data.role || "admin" };
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", data.token);

      navigate("/admin-dashboard");
    } catch (err) {
      console.error("Admin Login Error:", err);
      setApiError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!registerForm.username || !registerForm.email || !registerForm.password) {
      setApiError("All fields are required.");
      return;
    }

    try {
      setIsLoading(true);
      setApiError("");
      const data = await adminRegister(registerForm.username, registerForm.email, registerForm.password);
      alert(data.message || "Registration successful! Please sign in.");
      setToggled(false);
    } catch (err) {
      console.error("Admin Register Error:", err);
      setApiError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-auth-page">

      <div className={`admin-auth-wrapper ${toggled ? "toggled" : ""}`}>
        
        <div className="admin-auth-background-shape"></div>
        <div className="admin-auth-secondary-shape"></div>

        <div className="admin-auth-credentials-panel signin">
          <h2 className="slide-element">Login</h2>

          {apiError && !toggled && <p style={{color: "var(--accent-red)", marginBottom: "15px", textAlign: "center"}}>{apiError}</p>}

          <form onSubmit={handleLoginSubmit}>
            <div className="admin-auth-field-wrapper slide-element">
              <input 
                type="text" 
                required 
                value={loginForm.username} 
                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
              />
              <label>Username</label>
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="admin-auth-field-wrapper slide-element">
              <input 
                type="password" 
                required 
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
              />
              <label>Password</label>
              <i className="fa-solid fa-lock"></i>
            </div>

            <div className="admin-auth-field-wrapper slide-element">
              <button className="admin-auth-submit-button" type="submit" disabled={isLoading}>
                {isLoading ? "Please wait..." : "Login"}
              </button>
            </div>

            <div className="admin-auth-switch-link slide-element">
              <p>
                Don't have an account? <br />
                <a href="/" className="register-trigger" onClick={handleRegisterMode}>
                  Sign Up
                </a>
              </p>
            </div>
          </form>
        </div>

        <div className="admin-auth-welcome-section signin">
          <h2 className="slide-element">WELCOME BACK!</h2>
        </div>

        <div className="admin-auth-credentials-panel signup">
          <h2 className="slide-element">Register</h2>

          {apiError && toggled && <p style={{color: "var(--accent-red)", marginBottom: "15px", textAlign: "center"}}>{apiError}</p>}

          <form onSubmit={handleRegisterSubmit}>
            <div className="admin-auth-field-wrapper slide-element">
              <input 
                type="text" 
                required 
                value={registerForm.username}
                onChange={(e) => setRegisterForm({...registerForm, username: e.target.value})}
              />
              <label>Username</label>
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="admin-auth-field-wrapper slide-element">
              <input 
                type="email" 
                required 
                value={registerForm.email}
                onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
              />
              <label>Email</label>
              <i className="fa-solid fa-envelope"></i>
            </div>

            <div className="admin-auth-field-wrapper slide-element">
              <input 
                type="password" 
                required 
                value={registerForm.password}
                onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
              />
              <label>Password</label>
              <i className="fa-solid fa-lock"></i>
            </div>

            <div className="admin-auth-field-wrapper slide-element">
              <button className="admin-auth-submit-button" type="submit" disabled={isLoading}>
                {isLoading ? "Please wait..." : "Register"}
              </button>
            </div>

            <div className="admin-auth-switch-link slide-element">
              <p>
                Already have an account? <br />
                <a href="/" className="login-trigger" onClick={handleLoginMode}>
                  Sign In
                </a>
              </p>
            </div>
          </form>
        </div>

        <div className="admin-auth-welcome-section signup">
          <h2 className="slide-element">WELCOME!</h2>
        </div>

      </div>

      <div className="admin-auth-footer">
        <p>
          {/* Made with ❤️ by  */}
          <a href="/">Infycode</a>
        </p>
      </div>

    </div>
  );
}

export default AdminLogin;
