import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ErrorBoundary from '../components/common/ErrorBoundary';
import PrivateRoute from './PrivateRoute';
import Home from '../pages/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import DoctorDashboard from '../pages/doctor/Dashboard';
import DoctorPatients from '../pages/doctor/Patients';
import DoctorRecords from '../pages/doctor/Records';
import DoctorProfile from '../pages/doctor/Profile';
import PatientDashboard from '../pages/patient/Dashboard';
import PatientHistory from '../pages/patient/History';
import PatientProfile from '../pages/patient/Profile';
import PatientSettings from '../pages/patient/Settings';
import FamilyDashboard from '../pages/family/Dashboard';
import FamilySettings from '../pages/family/Settings';
import About from '../pages/About';
import NotFound from '../pages/NotFound';

import BookAppointmentPage from '../pages/patient/BookAppointmentPage';
import AppointmentRequestPage from '../pages/patient/AppointmentRequestPage';
import MedicalHistoryPage from '../pages/patient/MedicalHistoryPage';

const AppRouter = () => {
  const { currentUser } = useAuth();

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          
          <Route path="/login" element={
            currentUser ? <Navigate to="/" /> : <Login />
          } />
          <Route path="/register" element={
            currentUser ? <Navigate to="/" /> : <Register />
          } />
          
          {/* Doctor Routes */}
          <Route path="/doctor" element={
            <PrivateRoute allowedRoles={['doctor']}>
              <Navigate to="/doctor/dashboard" />
            </PrivateRoute>
          } />
          <Route path="/doctor/dashboard" element={
            <PrivateRoute allowedRoles={['doctor']}>
              <DoctorDashboard />
            </PrivateRoute>
          } />
          <Route path="/doctor/patients" element={
            <PrivateRoute allowedRoles={['doctor']}>
              <DoctorPatients />
            </PrivateRoute>
          } />
          <Route path="/doctor/records" element={
            <PrivateRoute allowedRoles={['doctor']}>
              <DoctorRecords />
            </PrivateRoute>
          } />

          <Route path="/doctor/records/add" element={
            <PrivateRoute allowedRoles={['doctor']}>
              <DoctorAddRecordPage />
            </PrivateRoute>
          } />
          {/* <Route path="/doctor/profile/DOC001" element={
            <PrivateRoute allowedRoles={['doctor']}>
              <DoctorProfile />
            </PrivateRoute>
          } /> */}
          <Route path="/doctor/profile/2" element={
            // <PrivateRoute allowedRoles={['doctor']}>
              <DoctorProfile />
            // </PrivateRoute>
          } />
          
          {/* Patient Routes */}
          <Route path="/patient" element={
            <PrivateRoute allowedRoles={['patient']}>
              <Navigate to="/patient/dashboard" />
            </PrivateRoute>
          } />
          <Route path="/patient/dashboard" element={
            <PrivateRoute allowedRoles={['patient']}>
              <PatientDashboard />
            </PrivateRoute>
          } />
          <Route path="/patient/history" element={
            <PrivateRoute allowedRoles={['patient']}>
             <MedicalHistoryPage />
            </PrivateRoute>
          } />
          <Route path="/patient/profile" element={
            <PrivateRoute allowedRoles={['patient']}>
              <PatientProfile />
            </PrivateRoute>
          } />

          <Route path="/patient/book-appointment-request/${doctorId}" element={
            <PrivateRoute allowedRoles={['patient']}>
              <AppointmentRequestPage/>
            </PrivateRoute>
          } />

          <Route path="/patient/settings" element={
            <PrivateRoute allowedRoles={['patient']}>
              <PatientSettings />
            </PrivateRoute>
          } />

          
          
          {/* Family Routes */}
          <Route path="/family" element={
            <PrivateRoute allowedRoles={['family']}>
              <Navigate to="/family/dashboard" />
            </PrivateRoute>
          } />
          <Route path="/family/dashboard" element={
            <PrivateRoute allowedRoles={['family']}>
              <FamilyDashboard />
            </PrivateRoute>
          } />
          <Route path="/family/settings" element={
            <PrivateRoute allowedRoles={['family']}>
              <FamilySettings />
            </PrivateRoute>
          } />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default AppRouter;