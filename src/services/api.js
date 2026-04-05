/**
 * api.js — Centralized API service for InfyCode frontend
 * Base URL is read from VITE_API_BASE_URL (set in .env)
 *
 * Every exported function:
 *   • Returns the parsed JSON body on HTTP 2xx
 *   • Throws an Error with the backend's `message` string on failure
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/**
 * Internal helper — wraps fetch + JSON parsing + error extraction
 */
const request = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    // Backend returns either { message } or { error }
    throw new Error(data.message || data.error || 'Something went wrong. Please try again.');
  }

  return data;
};

// ─────────────────────────────────────────────
// ADMIN AUTH
// ─────────────────────────────────────────────

/**
 * POST /api/admin/login
 * @returns {{ message, token, role }}
 */
export const adminLogin = (username, password) =>
  request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

/**
 * POST /api/admin/register
 * @returns {{ message }}
 */
export const adminRegister = (username, email, password) =>
  request('/api/admin/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });

// ─────────────────────────────────────────────
// STUDENT AUTH
// ─────────────────────────────────────────────

/**
 * POST /api/student/login
 * @returns {{ message, token, role }}
 */
export const studentLogin = (username, password) =>
  request('/api/student/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

/**
 * POST /api/student/register
 * @returns {{ message }}
 */
export const studentRegister = (username, email, password) =>
  request('/api/student/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });


// ─────────────────────────────────────────────
// TRAINER AUTH
// ─────────────────────────────────────────────

/**
 * POST /api/trainer/login
 * @returns {{ message, token, role, fullName, email }}
 */
export const trainerLogin = (email, password) =>
  request('/api/trainer/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

/**
 * POST /api/trainer/register
 * @returns {{ message }}
 */
export const trainerRegister = (fullName, email, phone, password, confirmPassword) =>
  request('/api/trainer/register', {
    method: 'POST',
    body: JSON.stringify({ fullName, email, phone, password, confirmPassword }),
  });

// ─────────────────────────────────────────────
// PASSWORD RESET FLOW  (shared — admin & trainer)
// Backend checks both "admins" and "trainers" collections
// ─────────────────────────────────────────────

/**
 * POST /api/password/forgot-password
 * Generates + emails a 6-digit OTP (5-minute expiry).
 * Also used as "resend OTP" — calling it again replaces the previous OTP.
 * @returns {{ message }}
 */
export const sendOTP = (email, role) =>
  request('/api/password/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email, role }),
  });

/**
 * POST /api/password/verify-otp
 * Validates the OTP and returns a short-lived reset token (15 minutes).
 * @returns {{ message, token }}  ← use `token` in resetPassword()
 */
export const verifyOTP = (email, otp, role) =>
  request('/api/password/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ email, otp, role }),
  });

/**
 * POST /api/password/reset-password
 * Updates the user's password using the token issued by verifyOTP.
 * @returns {{ message }}
 */
export const resetPassword = (token, newPassword, confirmPassword) =>
  request('/api/password/reset-password', {
    method: 'POST',
    body: JSON.stringify({ token, newPassword, confirmPassword }),
  });

// ─────────────────────────────────────────────
// COURSES
// ─────────────────────────────────────────────

/**
 * POST /api/courses
 * Creates (publishes) a new course.
 * @param {{ title, description, instructor, category, duration, level, imageUrl }} courseData
 * @returns {{ message, course }}
 */
export const createCourse = (courseData) =>
  request('/api/courses', {
    method: 'POST',
    body: JSON.stringify(courseData),
  });

/**
 * GET /api/courses
 * Retrieves all published courses (newest first).
 * @returns {{ courses: Course[] }}
 */
export const getAllCourses = () => request('/api/courses');

/**
 * GET /api/courses/:id
 * Retrieves a single course by Firebase key.
 * @returns {{ course: Course }}
 */
export const getCourseById = (id) => request(`/api/courses/${id}`);

/**
 * PUT /api/courses/:id
 * Updates allowed fields on an existing course.
 * @param {string} id — Firebase key
 * @param {{ title?, description?, instructor?, category?, duration?, level?, imageUrl? }} fields
 * @returns {{ message, course }}
 */
export const updateCourse = (id, fields) =>
  request(`/api/courses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(fields),
  });

/**
 * DELETE /api/courses/:id
 * Permanently removes a course from Firebase.
 * @returns {{ message }}
 */
export const deleteCourse = (id) =>
  request(`/api/courses/${id}`, { method: 'DELETE' });

/**
 * PUT /api/courses/:id/like
 * Toggles the like status and count on a course.
 * @returns {{ message, isLiked, likes }}
 */
export const toggleCourseLike = (id) =>
  request(`/api/courses/${id}/like`, { method: 'PUT' });
