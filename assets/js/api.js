/**
 * Placeholder API Service
 * Clean structure ready for connecting with future backends (Node.js, Express, Django, Laravel, etc.)
 */

// API Base URL configuration for easy future integration
export const API_BASE_URL = '/api/v1';

/**
 * Placeholder function to authenticate user
 * @param {Object} credentials - { email, password, rememberMe }
 * @returns {Promise<Object>}
 */
export async function loginUser(credentials) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(credentials) }).then(res => res.json());
  console.log('[API Placeholder] loginUser called with:', credentials);
  return Promise.resolve({ success: true, message: 'Login successful', token: 'fake-jwt-token-xyz' });
}

/**
 * Placeholder function to register a new user
 * @param {Object} userData - { fullName, email, password }
 * @returns {Promise<Object>}
 */
export async function signupUser(userData) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/auth/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData) }).then(res => res.json());
  console.log('[API Placeholder] signupUser called with:', userData);
  return Promise.resolve({ success: true, message: 'Account created successfully' });
}

/**
 * Placeholder function to fetch paginated users list with search & filters
 * @param {Object} params - { search, role, status, page, limit }
 * @returns {Promise<Object>}
 */
export async function fetchUsers(params = {}) {
  // TODO: Replace with real fetch/axios call:
  // const query = new URLSearchParams(params).toString();
  // return fetch(`${API_BASE_URL}/users?${query}`).then(res => res.json());
  console.log('[API Placeholder] fetchUsers called with params:', params);
  return Promise.resolve({ success: true, data: [] });
}

/**
 * Placeholder function to create a new user
 * @param {Object} userData
 * @returns {Promise<Object>}
 */
export async function createUser(userData) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/users`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData) }).then(res => res.json());
  console.log('[API Placeholder] createUser called with:', userData);
  return Promise.resolve({ success: true, message: 'User added successfully' });
}

/**
 * Placeholder function to update user details
 * @param {string|number} userId
 * @param {Object} userData
 * @returns {Promise<Object>}
 */
export async function updateUser(userId, userData) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/users/${userId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData) }).then(res => res.json());
  console.log('[API Placeholder] updateUser called for id:', userId, userData);
  return Promise.resolve({ success: true, message: 'User updated successfully' });
}

/**
 * Placeholder function to delete a user
 * @param {string|number} userId
 * @returns {Promise<Object>}
 */
export async function deleteUser(userId) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/users/${userId}`, { method: 'DELETE' }).then(res => res.json());
  console.log('[API Placeholder] deleteUser called for id:', userId);
  return Promise.resolve({ success: true, message: 'User deleted successfully' });
}

/**
 * Placeholder function to update user profile details
 * @param {Object} profileData
 * @returns {Promise<Object>}
 */
export async function updateProfile(profileData) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/profile`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(profileData) }).then(res => res.json());
  console.log('[API Placeholder] updateProfile called with:', profileData);
  return Promise.resolve({ success: true, message: 'Profile updated successfully' });
}

/**
 * Placeholder function to change password
 * @param {Object} passwordData - { currentPassword, newPassword }
 * @returns {Promise<Object>}
 */
export async function changePassword(passwordData) {
  // TODO: Replace with real fetch/axios call:
  // return fetch(`${API_BASE_URL}/auth/change-password`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(passwordData) }).then(res => res.json());
  console.log('[API Placeholder] changePassword called');
  return Promise.resolve({ success: true, message: 'Password changed successfully' });
}

/**
 * Placeholder function to fetch dashboard analytics & metrics
 * @returns {Promise<Object>}
 */
export async function fetchDashboardData() {
  // TODO: Replace with real fetch call:
  // return fetch(`${API_BASE_URL}/dashboard`).then(res => res.json());
  console.log('[API Placeholder] fetchDashboardData called');
  return Promise.resolve({ success: true });
}
