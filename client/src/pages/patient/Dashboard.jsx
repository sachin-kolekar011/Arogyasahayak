import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const PatientSidebar = () => {
  const { currentUser } = useAuth();

  return (
    <div className="w-64 bg-white shadow-md">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <img 
            src={currentUser.avatar || '/assets/images/placeholder-user.png'} 
            alt="User" 
            className="h-10 w-10 rounded-full"
          />
          <div>
            <p className="font-medium">{currentUser.firstName} {currentUser.lastName}</p>
            <p className="text-xs text-gray-500">Patient</p>
          </div>
        </div>
      </div>
      
      <nav className="p-2">
        <NavLink 
          to="/patient/dashboard" 
          className={({ isActive }) => 
            `flex items-center px-3 py-2 rounded-md text-sm font-medium ${
              isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink 
          to="/patient/history" 
          className={({ isActive }) => 
            `flex items-center px-3 py-2 rounded-md text-sm font-medium ${
              isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Medical History
        </NavLink>
        <NavLink 
          to="/patient/profile" 
          className={({ isActive }) => 
            `flex items-center px-3 py-2 rounded-md text-sm font-medium ${
              isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Profile
        </NavLink>
        {/* <NavLink 
          to="/patient/settings" 
          className={({ isActive }) => 
            `flex items-center px-3 py-2 rounded-md text-sm font-medium ${
              isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Settings
        </NavLink> */}
      </nav>
    </div>
  );
};

export default PatientSidebar;