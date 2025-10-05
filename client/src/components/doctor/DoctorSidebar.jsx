import React from 'react';
import Sidebar from '../common/Sidebar'; // Re-use the generic Sidebar
import doctorIcon from '../../assets/images/doctor-icon.avif'; // Assuming you have this icon

const DoctorSidebar = () => {
  const doctorMenuItems = [
    { name: 'Dashboard', path: '/doctor/dashboard', icon: <i className="fas fa-home"></i> },
    { name: 'Patients', path: '/doctor/patients', icon: <i className="fas fa-users"></i> },
    { name: 'Add Record', path: '/doctor/records/add', icon: <i className="fas fa-plus-circle"></i> },
    { name: 'Scan QR /    Ged Medical History', path: '/doctor/scan-qr', icon: <i className="fas fa-qrcode"></i> },
    { name: 'AI Assistant', path: '/ai-assistant', icon: <i className="fas fa-robot"></i> },
    { name: 'Profile', path: '/doctor/profile/9', icon: <i className="fas fa-user-circle"></i> }
    // { name: 'Profile', path: '/doctor/profile/:{id}', icon: <i className="fas fa-user-circle"></i> },
    // { name: 'Settings', path: '/doctor/settings', icon: <i className="fas fa-cog"></i> },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-center items-center p-4">
        <img src={doctorIcon} alt="Doctor Icon" className="h-20 w-20 object-contain" />
      </div>
      <Sidebar menuItems={doctorMenuItems} title="Doctor Panel" />
    </div>
  );
};

export default DoctorSidebar;