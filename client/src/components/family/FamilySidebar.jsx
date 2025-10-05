import React from 'react';
import Sidebar from '../../components/common/Sidebar'; // Re-use the generic Sidebar
import familyIcon from '../../../public/assets/images/logo.png'; // Assuming you have this icon

const FamilySidebar = () => {
  const familyMenuItems = [
    { name: 'Dashboard', path: '/family/dashboard', icon: <i className="fas fa-home"></i> },
    { name: 'Connected Patients', path: '/family/connected-patients', icon: <i className="fas fa-users"></i> },
    { name: 'AI Assistant', path: '/ai-assistant', icon: <i className="fas fa-robot"></i> },
    { name: 'Profile', path: '/family/profile', icon: <i className="fas fa-user-circle"></i> },
    { name: 'Settings', path: '/family/settings', icon: <i className="fas fa-cog"></i> },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-center items-center p-4">
        <img src={familyIcon} alt="Family Icon" className="h-20 w-20 object-contain" />
      </div>
      <Sidebar menuItems={familyMenuItems} title="Family Panel" />
    </div>
  );
};

export default FamilySidebar;