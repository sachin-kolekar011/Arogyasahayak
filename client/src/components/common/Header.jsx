import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import logo from '../../../public/assets/images/logo.png';
import doctorIcon from '../../assets/images/doctor-icon.avif';
import patientIcon from '../../assets/images/patient-icon.png';
import familyIcon from '../../assets/images/family-icon1.png';



const roleNav = {
  doctor: [
    { to: '/doctor/dashboard', label: 'Dashboard' },
    { to: '/doctor/patients', label: 'Patients' },
    { to: '/ai-assistant', label: 'AI Assistant' },
  ],
  patient: [
    { to: '/patient/dashboard', label: 'Dashboard' },
    { to: '/patient/history', label: 'History' },
    { to: '/patient/reminders', label: 'Reminders' },
    { to: '/ai-assistant', label: 'AI Assistant' },
  ],
  family: [
    { to: '/family/dashboard', label: 'Dashboard' },
    { to: '/family/connected-patients', label: 'Connected' },
    { to: '/ai-assistant', label: 'AI Assistant' },
  ],
};

const roleIcons = {
  doctor: doctorIcon,
  patient: patientIcon,
  family: familyIcon,
};

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const role = user?.user_type;
  const navLinks = role ? roleNav[role] || [] : [];
  const profileLink =
    role === 'doctor'
      ? '/doctor/profile/:id'
      : role === 'patient'
      ? '/patient/profile/:id'
      : role === 'family'
      ? '/family/profile/:id'
      : '/';
  const profileIcon = roleIcons[role] || logo;

  return (
    <header className="w-full bg-white/90 shadow-md sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-full flex items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Medicare Connect Logo" className="h-10 w-10 rounded-full shadow" />
          <span className="text-2xl font-bold text-blue-700 tracking-tight">Medicare Connect</span>
        </Link>
        <nav className="flex-1 flex justify-center">
          <ul className="flex gap-6 items-center">
            <li>
              <Link
                to="/about"
                className={`text-lg font-medium px-2 py-1 rounded transition-colors duration-200 ${location.pathname === '/about' ? 'text-blue-700 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
              >
                About
              </Link>
            </li>
            {user ? (
              navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`text-lg font-medium px-2 py-1 rounded transition-colors duration-200 ${location.pathname === link.to ? 'text-blue-700 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))
            ) : null}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-gray-600 text-sm hidden md:block">Welcome, {user.username || user.name || 'User'}!</span>
              <Link to={profileLink} className="flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 border border-blue-200 hover:bg-blue-100 transition">
                <img src={profileIcon} alt="Profile" className="h-8 w-8 rounded-full border border-blue-200" />
                <span className="text-blue-700 font-semibold text-base">Profile</span>
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg text-sm font-semibold shadow transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition">Login</Link>
              <Link to="/register" className="btn bg-white border border-blue-600 text-blue-700 px-5 py-2 rounded hover:bg-blue-50 transition">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;