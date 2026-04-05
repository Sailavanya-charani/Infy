import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TrainerLogin.css";

function TrainerLogin() {

  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/trainer-dashboard");
  };

  return (

    <div className="trainerPortalAuth-wrapper">

      <div className={`trainerPortalAuth-card ${isSignup ? "trainerPortalAuth-active" : ""}`}>

        {/* LEFT IMAGE PANEL */}

        <div className="trainerPortalAuth-imagePanel">

          <div className="trainerPortalAuth-imageText">
            <h2>Empower Students</h2>
            <p>Manage Courses & Training</p>
          </div>

        </div>

        {/* RIGHT FORM PANEL */}

        <div className="trainerPortalAuth-formSection">

          {/* LOGIN FORM */}

          <form className="trainerPortalAuth-loginForm" onSubmit={handleLogin}>

            <h2 className="trainerPortalAuth-title">Trainer Login</h2>

            <input
              className="trainerPortalAuth-input"
              type="email"
              placeholder="Trainer Email"
            />

            <input
              className="trainerPortalAuth-input"
              type="password"
              placeholder="Password"
            />

            <button className="trainerPortalAuth-btn" type="submit">
              Login
            </button>

            <p className="trainerPortalAuth-text">
              Don't have an account?
              <span
                className="trainerPortalAuth-link"
                onClick={() => setIsSignup(true)}
              >
                {" "}Sign Up
              </span>
            </p>

          </form>


          {/* SIGNUP FORM */}

          <form className="trainerPortalAuth-signupForm">

            <h2 className="trainerPortalAuth-title">
              Create Trainer Account
            </h2>

            <input
              className="trainerPortalAuth-input"
              type="text"
              placeholder="First Name"
            />

            <input
              className="trainerPortalAuth-input"
              type="text"
              placeholder="Last Name"
            />

            <input
              className="trainerPortalAuth-input"
              type="email"
              placeholder="Email"
            />

            <input
              className="trainerPortalAuth-input"
              type="password"
              placeholder="Password"
            />

            <button className="trainerPortalAuth-btn">
              Create Account
            </button>

            <p className="trainerPortalAuth-text">
              Already have an account?
              <span
                className="trainerPortalAuth-link"
                onClick={() => setIsSignup(false)}
              >
                {" "}Login
              </span>
            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default TrainerLogin;
