import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { studentLogin, studentRegister } from "../../../services/api";
import "./Login.css";

function Login() {
  // const { login } = useAuth();
  const [apiError, setApiError] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sign up state
  const [signUpForm, setSignUpForm] = useState({ name: "", email: "", password: "" });
  const [signUpError, setSignUpError] = useState("");
  const [isSignUpLoading, setIsSignUpLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ FORM STATE
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "Student", // ✅ default role
  });

  const [errors, setErrors] = useState({});

  // ✅ VALIDATION
  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = "Username is required";
    if (form.password.length < 6) e.password = "Min 6 characters required";

    // ❌ ROLE VALIDATION (commented, NOT removed)
    // if (!form.role) e.role = "Select a role";

    return e;
  };

  // ✅ HANDLE INPUT
  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setErrors({ ...errors, [field]: "" });
  };

  const handleSignUpChange = (field) => (e) => {
    setSignUpForm({ ...signUpForm, [field]: e.target.value });
    setSignUpError("");
  };

  const handleRegister = () => setIsActive(true);
  const handleLogin = () => setIsActive(false);

  // ✅ LOGIN FUNCTIONALITY
  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!signUpForm.name || !signUpForm.email || !signUpForm.password) {
      setSignUpError("All fields are required");
      return;
    }
    if (signUpForm.password.length < 6) {
      setSignUpError("Password must be at least 6 characters");
      return;
    }

    try {
      setIsSignUpLoading(true);
      const data = await studentRegister(
        signUpForm.name.trim(),
        signUpForm.email.trim(),
        signUpForm.password
      );

      alert(data.message || "Registered Successfully!");
      setIsActive(false); // Switch to sign in panel
      setSignUpForm({ name: "", email: "", password: "" });
    } catch (err) {
      console.error("Register Error:", err);
      setSignUpError(err.message || "Server error. Please try again later.");
    } finally {
      setIsSignUpLoading(false);
    }
  };

  // ✅ LOGIN FUNCTIONALITY
  const handleSignIn = async (e) => {
    e.preventDefault();
    setApiError("");

    const errs = validate();

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    try {
      setIsLoading(true);
      const data = await studentLogin(form.username.trim(), form.password);

      const userData = {
        username: form.username.trim(),
        role: data.role || form.role,
      };

      // Set directly in local storage
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", data.token);

      if (userData.role === "student" || userData.role === "Student") navigate("/student-dashboard");
      else if (userData.role === "admin" || userData.role === "Admin") navigate("/admin-dashboard");
      else navigate("/");

    } catch (error) {
      console.error("Login Error:", error);
      setApiError(error.message || "Server error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (

    <div className="studentLogin-wrapper">

      <div className={`studentLogin-container ${isActive ? "studentLogin-active" : ""}`}>

        {/* SIGN UP */}
        <div className="studentLogin-form-container studentLogin-sign-up">
          <form onSubmit={handleSignUp}>
            <h1>Create Account</h1>

            {signUpError && <p style={{color:"red", fontSize:"14px", marginBottom: "10px"}}>{signUpError}</p>}

            <div className="studentLogin-social-icons">
              <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
              <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
            </div>

            <span>or use your email for registration</span>

            <input type="text" placeholder="Name" value={signUpForm.name} onChange={handleSignUpChange("name")} />
            <input type="email" placeholder="Email" value={signUpForm.email} onChange={handleSignUpChange("email")} />
            <input type="password" placeholder="Password" value={signUpForm.password} onChange={handleSignUpChange("password")} />

            <button type="submit" disabled={isSignUpLoading}>
              {isSignUpLoading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        </div>


        {/* SIGN IN */}
        <div className="studentLogin-form-container studentLogin-sign-in">
          <form onSubmit={handleSignIn}>

            <h1>Sign In</h1>

            {apiError && <p style={{color:"red", fontSize:"14px", marginBottom: "10px"}}>{apiError}</p>}

            <div className="studentLogin-social-icons">
              <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
              <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
            </div>

            <span>or use your email password</span>

            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={handleChange("username")}
            />
            {errors.username && <p style={{color:"red", fontSize:"12px"}}>{errors.username}</p>}

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange("password")}
            />
            {errors.password && <p style={{color:"red", fontSize:"12px"}}>{errors.password}</p>}

            {/* ✅ ROLE DROPDOWN (COMMENTED, NOT REMOVED) */}
            {/*
            <select
              value={form.role}
              onChange={handleChange("role")}
              className="studentLogin-roleSelect"
            >
              <option value="" disabled hidden>Select Role</option>
              <option value="Student">Student</option>
              <option value="Trainer">Trainer</option>
              <option value="Admin">Admin</option>
            </select>

            {errors.role && <p style={{color:"red", fontSize:"12px"}}>{errors.role}</p>}
            */}

            <a href="/" onClick={() => navigate("/forgot-password")}>
              Forget Your Password?
            </a>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

          </form>
        </div>


        {/* TOGGLE */}
        <div className="studentLogin-toggle-container">
          <div className="studentLogin-toggle">

            <div className="studentLogin-toggle-panel studentLogin-toggle-left">
              <h1>Welcome Back!</h1>
              <p>Enter your personal details to use all features</p>

              <button className="studentLogin-hidden" onClick={handleLogin}>
                Sign In
              </button>
            </div>

            <div className="studentLogin-toggle-panel studentLogin-toggle-right">
              <h1>Hello, Friend!</h1>
              <p>Register with your personal details to use all features</p>

              <button className="studentLogin-hidden" onClick={handleRegister}>
                Sign Up
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Login;
