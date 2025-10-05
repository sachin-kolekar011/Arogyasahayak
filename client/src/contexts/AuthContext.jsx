import React, { createContext, useState, useEffect, useContext } from 'react'; // <-- Ensure useContext is imported
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Make sure this is imported if you're using the backend integration version

// Create the Auth Context
export const AuthContext = createContext(null);

// Define your backend API base URL
// IMPORTANT: Use import.meta.env.VITE_BACKEND_URL for Vite projects,
// or process.env.REACT_APP_BACKEND_URL for Create React App projects.
// const API_BASE_URL = import.meta.env.VITE_BACKEND_API_URL;
const API_BASE_URL = "http://localhost:5000/api"


// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    try {
      // Use axios for actual API call, not the simulated promise if you've done backend integration
      const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
      const { user: userData, token } = response.data;

      const fullUserData = { ...userData, token };
      setUser(fullUserData);
      localStorage.setItem('user', JSON.stringify(fullUserData));

      if (userData.user_type === 'doctor') {
        navigate('/doctor/dashboard');
      } else if (userData.user_type === 'patient') {
        navigate('/patient/dashboard');
      } else if (userData.user_type === 'family') {
        navigate('/family/dashboard');
      } else {
        navigate('/');
      }
      return { success: true };
    } catch (err) {
      console.error('Login failed:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Login failed';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    setLoading(true);
    try {
      // Use axios for actual API call
      const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
      const { user: newUserData, token } = response.data;


      console.log("User called registration")
      const fullNewUserData = { ...newUserData, token };
      console.log(fullNewUserData) ;
      setUser(fullNewUserData);
      localStorage.setItem('user', JSON.stringify(fullNewUserData));

      if (newUserData.user_type === 'doctor') {
        navigate('/doctor/dashboard');
      } else if (newUserData.user_type === 'patient') {
        navigate('/patient/dashboard');
      } else if (newUserData.user_type === 'family') {
        navigate('/family/dashboard');
      } else {
        navigate('/');
      }
      return { success: true };
    } catch (err) {
      console.error('Registration failed:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const authContextValue = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};