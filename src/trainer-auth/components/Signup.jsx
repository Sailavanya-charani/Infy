import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Mail, Lock, Phone } from 'lucide-react';
import { validateEmail, validatePassword } from '../utils/validation';
import { trainerRegister } from '../../services/api';
import '../styles/login.css';
import '../styles/signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [errors, setErrors]     = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading]       = useState(false);
  const [apiError, setApiError]         = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.fullName.trim())                        errs.fullName        = 'Full name is required';
    if (!validateEmail(formData.email))                   errs.email           = 'Invalid email address';
    if (!/^[0-9]{10}$/.test(formData.phone))              errs.phone           = 'Phone must be exactly 10 digits';
    if (!validatePassword(formData.password).isValid)     errs.password        = 'Min 8 chars, include a number & symbol';
    if (formData.password !== formData.confirmPassword)   errs.confirmPassword = 'Passwords do not match';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setIsLoading(true);
    setApiError('');

    try {
      await trainerRegister(
        formData.fullName,
        formData.email,
        formData.phone,
        formData.password,
        formData.confirmPassword
      );
      navigate('/trainer/login', { state: { message: 'Account created! Please sign in.' } });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        {/* ── LEFT: Branded Visual (centered) ── */}
        <div className="auth-image-section">
          <img src="/mnt/data/a2b9b7ca-6bdc-4eb8-96f3-d8165e900f1f.png" alt="" className="auth-image" />
          <div className="auth-image-overlay" />

          <div className="auth-image-content">
            <h2 className="auth-tagline">
              Empowering Trainers.
              <span>Building Futures.</span>
            </h2>
            <p className="auth-tagline-sub">
              Join thousands of professional trainers shaping the next generation.
            </p>

            <div className="auth-stats">
              <div className="stat-pill">
                <strong>12K+</strong>
                <span>Trainers</span>
              </div>
              <div className="stat-pill">
                <strong>98%</strong>
                <span>Satisfaction</span>
              </div>
              <div className="stat-pill">
                <strong>50+</strong>
                <span>Courses</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Signup Form ── */}
        <div className="auth-form-section signup-form-section">
          <div className="auth-header">
            <h1>Create Account</h1>
            <p>Join as a professional trainer today.</p>
          </div>

          {/* API Error */}
          {apiError && (
            <div className="error-text" style={{
              padding: '10px 14px',
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '8px',
              marginBottom: '12px',
              textAlign: 'center',
            }}>
              {apiError}
            </div>
          )}

          <form className="auth-form signup-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="su-name">Full Name</label>
              <div className="input-wrapper">
                <User size={17} className="input-icon" />
                <input
                  id="su-name" type="text" name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName} onChange={handleChange}
                  className={errors.fullName ? 'error' : ''}
                  disabled={isLoading}
                />
              </div>
              {errors.fullName && <span className="error-text">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="su-email">Email Address</label>
              <div className="input-wrapper">
                <Mail size={17} className="input-icon" />
                <input
                  id="su-email" type="email" name="email"
                  placeholder="name@example.com"
                  value={formData.email} onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  autoComplete="email"
                  disabled={isLoading}
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="su-phone">Phone Number</label>
              <div className="input-wrapper">
                <Phone size={17} className="input-icon" />
                <input
                  id="su-phone" type="tel" name="phone"
                  placeholder="10-digit mobile number"
                  value={formData.phone} onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  maxLength={10}
                  autoComplete="tel"
                  disabled={isLoading}
                />
              </div>
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="su-password">Password</label>
              <div className="input-wrapper">
                <Lock size={17} className="input-icon" />
                <input
                  id="su-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Min 8 chars, include number & symbol"
                  value={formData.password} onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                  autoComplete="new-password"
                  disabled={isLoading}
                />
                <button
                  type="button" className="toggle-password"
                  onClick={() => setShowPassword(s => !s)}
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="su-confirm">Confirm Password</label>
              <div className="input-wrapper">
                <Lock size={17} className="input-icon" />
                <input
                  id="su-confirm" type="password" name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword} onChange={handleChange}
                  className={errors.confirmPassword ? 'error' : ''}
                  autoComplete="new-password"
                  disabled={isLoading}
                />
              </div>
              {errors.confirmPassword && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}
            </div>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? 'Creating account…' : 'Create Account →'}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account?
            <Link to="/trainer/login">Login here</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;