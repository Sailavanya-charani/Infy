import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../components/Login';
import Signup from '../components/Signup';
import ForgotPassword from '../components/ForgotPassword';
import VerifyOTP from '../components/VerifyOTP';
import ResetPassword from '../components/ResetPassword';

const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="login"           element={<Login />} />
      <Route path="signup"          element={<Signup />} />
      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="verify-otp"      element={<VerifyOTP />} />
      <Route path="reset-password"  element={<ResetPassword />} />
      {/* Redirect /trainer to /trainer/login */}
      <Route path="" element={<Navigate to="login" replace />} />
    </Routes>
  );
};

export default AuthRoutes;

