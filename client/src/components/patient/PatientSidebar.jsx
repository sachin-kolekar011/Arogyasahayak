import React from 'react';
import Sidebar from '../common/Sidebar'; // Re-use the generic Sidebar
import patientIcon from '../../assets/images/patient-icon.png'; // Assuming you have this icon

const PatientSidebar = () => {
  const patientMenuItems = [
    { name: 'Dashboard', path: '/patient/dashboard', icon: <i className="fas fa-home"></i> },
    { name: 'Medical History', path: '/patient/history', icon: <i className="fas fa-file-medical"></i> },
    { name: 'Medicine Reminders', path: '/patient/reminders', icon: <i className="fas fa-clock"></i> },
    { name: 'Family Connect', path: '/patient/family-connect', icon: <i className="fas fa-users"></i> },
    { name: 'AI Assistant', path: '/ai-assistant', icon: <i className="fas fa-robot"></i> },
    { name: 'Profile', path: '/patient/profile', icon: <i className="fas fa-user-circle"></i> },
    // { name: 'Settings', path: '/patient/settings', icon: <i className="fas fa-cog"></i> },
    // { name: 'Book Appointment', path: '/book-appointment-request/DOC001', icon: <i className="fas fa-cog"></i> },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-center items-center p-4">
        <img src={patientIcon} alt="Patient Icon" className="h-20 w-20 object-contain" />
      </div>
      <Sidebar menuItems={patientMenuItems} title="Patient Panel" />
    </div>
  );
};

export default PatientSidebar;