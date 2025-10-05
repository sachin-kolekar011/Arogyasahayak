import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ menuItems, title }) => {
  const location = useLocation();

  return (
    <div className="w-64 bg-dark text-white flex flex-col p-4 shadow-lg h-full">
      <h3 className="text-2xl font-bold mb-6 text-center text-primary">{title || 'Dashboard'}</h3>
      <nav>
        <ul className="space-y-3">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg hover:bg-primary-dark transition-colors duration-200
                  ${location.pathname === item.path ? 'bg-primary text-white' : 'text-gray-300 hover:text-white'}`}
              >
                {item.icon && <span className="mr-3">{item.icon}</span>}
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;