import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Sidebar from '../components/common/Sidebar'; // Generic sidebar
import DoctorSidebar from '../components/doctor/DoctorSidebar';
import PatientSidebar from '../components/patient/PatientSidebar';
import FamilySidebar from '../components/family/FamilySidebar';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/common/Loader';
import { Navigate } from 'react-router-dom'; // For redirection

const DashboardLayout = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100"><Loader message="Authenticating..." /></div>;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />; // Redirect to login if not authenticated
  }

  // Determine which sidebar to render based on user role
  const renderSidebar = () => {
    switch (user.user_type) {
      case 'doctor':
        return <DoctorSidebar />;
      case 'patient':
        return <PatientSidebar />;
      case 'family':
        return <FamilySidebar />;
      default:
        return <Sidebar menuItems={[]} title="User Panel" />; // Fallback or empty sidebar
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <div className="flex flex-1">
        {renderSidebar()}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardLayout;