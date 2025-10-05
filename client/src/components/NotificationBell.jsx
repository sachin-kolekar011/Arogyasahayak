import React, { useState, useEffect, useRef } from 'react';
// import { useNotifications } from '../hooks/useNotifications'; // We'll create this hook later
import { formatDistanceToNowStrict } from 'date-fns'; // npm install date-fns

const NotificationBell = () => {
  // const { notifications, markAsRead, unreadCount } = useNotifications(); // Uncomment when useNotifications is ready
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Dummy data for demonstration until useNotifications is available
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New medical record added by Dr. Smith.', read: false, timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() }, // 5 mins ago
    { id: 2, message: 'Your family member John Doe viewed your status.', read: false, timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString() }, // 30 mins ago
    { id: 3, message: 'Time to take your Amoxicillin dose!', read: true, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() }, // 2 days ago
    { id: 4, message: 'Appointment reminder: Dr. Jane for 2 PM tomorrow.', read: true, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() }, // 1 day ago
  ]);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };
  // End dummy data

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="relative p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
        aria-label="Notifications"
      >
        <i className="fas fa-bell text-xl text-gray-700"></i>
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full transform translate-x-1/2 -translate-y-1/2">
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-dark">Notifications</h3>
          </div>
          {notifications.length === 0 ? (
            <p className="p-4 text-gray-500 text-sm">No new notifications.</p>
          ) : (
            <ul className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
              {notifications.map((notification) => (
                <li
                  key={notification.id}
                  className={`p-4 cursor-pointer hover:bg-gray-50 ${!notification.read ? 'bg-blue-50 bg-opacity-70 font-semibold' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <p className="text-sm text-gray-800">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNowStrict(new Date(notification.timestamp), { addSuffix: true })}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <div className="p-4 text-center border-t border-gray-200">
            <button
              onClick={() => setNotifications(prev => prev.map(n => ({...n, read: true})))} // Mark all as read
              className="text-primary hover:underline text-sm"
            >
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;