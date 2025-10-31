// // import React from 'react';
// // import { BrowserRouter as Router } from 'react-router-dom';
// // import AppRouter from './router/AppRouter';
// // import { AuthProvider } from './contexts/AuthContext';
// // import { NotificationProvider } from './contexts/NotificationContext';
// // import { MedicalProvider } from './contexts/MedicalContext';
// // import ErrorBoundary from './components/common/ErrorBoundary';

// // function App() {
// //   return (
// //     <ErrorBoundary>
// //       <Router>
// //         <AuthProvider>
// //           <NotificationProvider>
// //             <MedicalProvider>
// //               <AppRouter />
// //             </MedicalProvider>
// //           </NotificationProvider>
// //         </AuthProvider>
// //       </Router>
// //     </ErrorBoundary>
// //   );
// // }

// // export default App;




// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


// // Import Pages
// import HomePage from './pages/HomePage';
// import AboutPage from './pages/AboutPage';
// import LoginPage from './pages/auth/LoginPage';
// import RegisterPage from './pages/auth/RegisterPage';
// // import NotFoundPage from './pages/NotFoundPage';

// // family pages 
// import FamilyDashboardPage from './pages/family/FamilyDashboardPage';
// import FamilyConnectedPatientsPage from './pages/family/FamilyConnectedPatientsPage';


// import { AuthProvider } from './contexts/AuthContext'; // Import AuthProvider and useAuth

// const PrivateRoute = ({ children, roles = [] }) => {
//   const { user, isAuthenticated, loading } = useAuth();

//   if (loading) {
//     return <div className="min-h-screen flex items-center justify-center bg-gray-100"><Loader message="Loading..." /></div>;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   if (roles.length > 0 && !roles.includes(user.role)) {
//     // Redirect to a specific dashboard or unauthorized page if role doesn't match
//     if (user.role === 'doctor') return <Navigate to="/doctor/dashboard" replace />;
//     if (user.role === 'patient') return <Navigate to="/patient/dashboard" replace />;
//     if (user.role === 'family') return <Navigate to="/family/dashboard" replace />;
//     return <Navigate to="/" replace />; // Fallback to home
//   }

//   return children;
// }; 

// function App() {


//   // Private Route Component


//   return (

//       <Router>
//         {/* <AuthProvider>  */}
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/" element={<HomePage />} />
//             <Route path="/about" element={<AboutPage />} />
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/register" element={<RegisterPage />} />

           
         
//             {/* Family Routes */}
//             <Route path="/family/dashboard" element={
//               <PrivateRoute roles={['family']}>
//                 <FamilyDashboardPage />
//               </PrivateRoute>
//             } />
//           </Routes>
      
//       </Router>
//   );
// }

// export default App;



// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './contexts/AuthContext'; // Import AuthProvider and useAuth
// import ErrorBoundary from './components/common/ErrorBoundary'; // Import ErrorBoundary
// import Loader from './components/common/Loader'; // Import Loader

// // Import Pages
// import HomePage from './pages/HomePage';
// import AboutPage from './pages/AboutPage';
// import LoginPage from './pages/auth/LoginPage';
// import RegisterPage from './pages/auth/RegisterPage';
// import NotFoundPage from './pages/NotFoundPage';
// import AIAssistantPage from './pages/AIAssistantPage';

// // Doctor Pages
// import DoctorDashboardPage from './pages/doctor/DoctorDashboardPage';
// import DoctorPatientListPage from './pages/doctor/DoctorPatientListPage';
// import DoctorAddRecordPage from './pages/doctor/DoctorAddRecordPage';
// import DoctorScanQRPage from './pages/doctor/DoctorScanQRPage';

// // Patient Pages
// import PatientDashboardPage from './pages/patient/PatientDashboardPage';
// import PatientMedicalHistoryPage from './pages/patient/PatientMedicalHistoryPage';
// import PatientMedicineReminderPage from './pages/patient/PatientMedicineReminderPage';
// import PatientFamilyConnectPage from './pages/patient/PatientFamilyConnectPage';
// import PatientProfilePage from './pages/patient/PatientProfilePage';

// // Family Pages
// import FamilyDashboardPage from './pages/family/FamilyDashboardPage';
// import FamilyConnectedPatientsPage from './pages/family/FamilyConnectedPatientsPage';



// import DoctorProfilePage from './pages/patient/DoctorProfilePage';
// import DoctorProfilePage1 from './components/doctor/DoctorProfile';
// import BookAppointmentPage from './pages/patient/BookAppointmentPage';
// import AppointmentRequestPage from './pages/patient/AppointmentRequestPage';
// import MedicalHistoryPage from './pages/patient/MedicalHistoryPage';
// // Private Route Component
// const PrivateRoute = ({ children, roles = [] }) => {
//   const { user, isAuthenticated, loading } = useAuth();

//   if (loading) {
//     return <div className="min-h-screen flex items-center justify-center bg-gray-100"><Loader message="Loading..." /></div>;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   if (roles.length > 0 && !roles.includes(user.user_type)) {
//     // Redirect to a specific dashboard or unauthorized page if role doesn't match
//     if (user.user_type === 'doctor') return <Navigate to="/doctor/dashboard" replace />;
//     if (user.user_type === 'patient') return <Navigate to="/patient/dashboard" replace />;
//     if (user.user_type === 'family') return <Navigate to="/family/dashboard" replace />;
//     return <Navigate to="/" replace />; // Fallback to home
//   }

//   return children;
// };


// function App() {
//   return (
//     <ErrorBoundary>
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
//         <Router>
//           <AuthProvider>
//             <main className="flex-1 w-full px-0 py-0">
//               <Routes>
//                 {/* Public Routes */}
//                 <Route path="/" element={<HomePage />} />
//                 <Route path="/about" element={<AboutPage />} />
//                 <Route path="/login" element={<LoginPage />} />
//                 <Route path="/register" element={<RegisterPage />} />

//                 {/* AI Assistant (Accessible by all authenticated roles) */}
//                 <Route path="/ai-assistant" element={
//                   <PrivateRoute roles={['doctor', 'patient', 'family']}>
//                     <AIAssistantPage />
//                   </PrivateRoute>
//                 }/>

//                 <Route path="/patient/doctor-profile/:id" element={
//                   <PrivateRoute roles={['doctor', 'patient', 'family']}>
//                       <DoctorProfilePage />
//                   </PrivateRoute>
//                 }/>

//                 {/* Doctor Routes */}
//                 <Route path="/doctor/dashboard" element={
//                   <PrivateRoute roles={['doctor']}>
//                     <DoctorDashboardPage />
//                   </PrivateRoute>
//                 }/>

//                 <Route path="/doctor/profile/:id" element={
//                   <PrivateRoute roles={['doctor']}>
//                     <DoctorProfilePage1/>
//                   </PrivateRoute>
//                 }/>
//                 <Route path="/doctor/patients" element={
//                   <PrivateRoute roles={['doctor']}>
//                     <DoctorPatientListPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/doctor/records/add" element={
//                   <PrivateRoute roles={['doctor']}>
//                     <DoctorAddRecordPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/doctor/records/add/:patientId" element={
//                   <PrivateRoute roles={['doctor']}>
//                     <DoctorAddRecordPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/doctor/scan-qr" element={
//                   <PrivateRoute roles={['doctor']}>
//                     <DoctorScanQRPage />
//                   </PrivateRoute>
//                 } />

//                 {/* Patient Routes */}
//                 <Route path="/patient/dashboard" element={
//                   <PrivateRoute roles={['patient']}>
//                     <PatientDashboardPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/patient/history" element={
//                   <PrivateRoute roles={['patient','doctor']}>
//                     <MedicalHistoryPage/>
//                   </PrivateRoute>
//                 } />
//                 <Route path="/patient/reminders" element={
//                   <PrivateRoute roles={['patient']}>
//                     <PatientMedicineReminderPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/patient/family-connect" element={
//                   <PrivateRoute roles={['patient']}>
//                     <PatientFamilyConnectPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/patient/profile" element={
//                   <PrivateRoute roles={['patient']}>
//                     <PatientProfilePage />
//                   </PrivateRoute>
//                 } />

  
//                 <Route path="/patient/book-appointment-request/:id" element={
//                   <PrivateRoute roles={['patient','doctor']}>
//                     <AppointmentRequestPage/>
//                   </PrivateRoute>
//                 } />

//                 {/* Family Routes */}
//                 <Route path="/family/dashboard" element={
//                   <PrivateRoute roles={['family']}>
//                     <FamilyDashboardPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/family/connected-patients" element={
//                   <PrivateRoute roles={['family']}>
//                     <FamilyConnectedPatientsPage />
//                   </PrivateRoute>
//                 } />
//                 <Route path="/family/patient/:patientId/status" element={
//                   <PrivateRoute roles={['family']}>
//                     <FamilyConnectedPatientsPage />
//                   </PrivateRoute>
//                 } />

//                 {/* Catch-all for 404 */}
//                 <Route path="*" element={<NotFoundPage />} />
//               </Routes>
//             </main>
//           </AuthProvider>
//         </Router>
//       </div>
//     </ErrorBoundary>
//   );
// }

// export default App;



import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MedicalProvider } from './contexts/MedicalContext'; // Import MedicalProvider
import ErrorBoundary from './components/common/ErrorBoundary';
import Loader from './components/common/Loader';

// Import Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import AIAssistantPage from './pages/AIAssistantPage';

// Doctor Pages
import DoctorDashboardPage from './pages/doctor/DoctorDashboardPage';
import DoctorPatientListPage from './pages/doctor/DoctorPatientListPage';
import DoctorAddRecordPage from './pages/doctor/DoctorAddRecordPage';
import DoctorScanQRPage from './pages/doctor/DoctorScanQRPage';

// Patient Pages
import PatientDashboardPage from './pages/patient/PatientDashboardPage';
import PatientMedicalHistoryPage from './pages/patient/PatientMedicalHistoryPage';
import PatientMedicineReminderPage from './pages/patient/PatientMedicineReminderPage';
import PatientFamilyConnectPage from './pages/patient/PatientFamilyConnectPage';
import PatientProfilePage from './pages/patient/PatientProfilePage';

// Family Pages
import FamilyDashboardPage from './pages/family/FamilyDashboardPage';
import FamilyConnectedPatientsPage from './pages/family/FamilyConnectedPatientsPage';

import DoctorProfilePage from './pages/patient/DoctorProfilePage';
import DoctorProfilePage1 from './components/doctor/DoctorProfile';
import DoctorProfilePage2 from './pages/doctor/DoctorProfilePage';

import BookAppointmentPage from './pages/patient/BookAppointmentPage';
import AppointmentRequestPage from './pages/patient/AppointmentRequestPage';
import MedicalHistoryPage from './pages/patient/MedicalHistoryPage';

// Private Route Component
const PrivateRoute = ({ children, roles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100"><Loader message="Loading..." /></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles.length > 0 && !roles.includes(user.user_type)) {
    // Redirect to a specific dashboard or unauthorized page if role doesn't match
    if (user.user_type === 'doctor') return <Navigate to="/doctor/dashboard" replace />;
    if (user.user_type === 'patient') return <Navigate to="/patient/dashboard" replace />;
    if (user.user_type === 'family') return <Navigate to="/family/dashboard" replace />;
    return <Navigate to="/" replace />; // Fallback to home
  }

  return children;
};

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
        <Router>
          <AuthProvider>
            <MedicalProvider> {/* Add MedicalProvider here */}
              <main className="flex-1 w-full px-0 py-0">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  {/* AI Assistant (Accessible by all authenticated roles) */}
                  <Route path="/ai-assistant" element={
                    <PrivateRoute roles={['doctor', 'patient', 'family']}>
                      <AIAssistantPage />
                    </PrivateRoute>
                  }/>

                  <Route path="/patient/doctor-profile/:id" element={
                    <PrivateRoute roles={['doctor', 'patient', 'family']}>
                      <DoctorProfilePage />
                    </PrivateRoute>
                  }/>

                  {/* Doctor Routes */}
                  <Route path="/doctor/dashboard" element={
                    <PrivateRoute roles={['doctor']}>
                      <DoctorDashboardPage />
                    </PrivateRoute>
                  }/>

                  <Route path="/doctor/profile/:id" element={
                    // <PrivateRoute roles={['doctor']}>
                      <DoctorProfilePage2/>
                    // </PrivateRoute>
                  }/>

                  <Route path="/doctor/profile/:id" element={
                    // <PrivateRoute roles={['doctor']}>
                      <DoctorProfilePage2/>
                    // </PrivateRoute>
                  }/>
                  <Route path="/doctor/patients" element={
                    <PrivateRoute roles={['doctor']}>
                      <DoctorPatientListPage />
                    </PrivateRoute>
                  } />
                  <Route path="/doctor/records/add" element={
                    <PrivateRoute roles={['doctor']}>
                      <DoctorAddRecordPage />
                    </PrivateRoute>
                  } />
                  <Route path="/doctor/records/add/:patientId" element={
                    <PrivateRoute roles={['doctor']}>
                      <DoctorAddRecordPage />
                    </PrivateRoute>
                  } />
                  <Route path="/doctor/scan-qr" element={
                    <PrivateRoute roles={['doctor']}>
                      <DoctorScanQRPage />
                    </PrivateRoute>
                  } />


                  {/* new routes  */}
                  <Route path="/doctor/patient/:patientId/medical-history" element={<PatientMedicalHistoryPage />} />

                  {/* Patient Routes */}
                  <Route path="/patient/dashboard" element={
                    <PrivateRoute roles={['patient']}>
                      <PatientDashboardPage />
                    </PrivateRoute>
                  } />
                  <Route path="/patient/history" element={
                    <PrivateRoute roles={['patient','doctor']}>
                      <MedicalHistoryPage/>
                    </PrivateRoute>
                  } />
                  <Route path="/patient/reminders" element={
                    <PrivateRoute roles={['patient']}>
                      <PatientMedicineReminderPage />
                    </PrivateRoute>
                  } />
                  <Route path="/patient/family-connect" element={
                    <PrivateRoute roles={['patient']}>
                      <PatientFamilyConnectPage />
                    </PrivateRoute>
                  } />
                  <Route path="/patient/profile" element={
                    <PrivateRoute roles={['patient']}>
                      <PatientProfilePage />
                    </PrivateRoute>
                  } />

                  <Route path="/patient/book-appointment-request/:id" element={
                    <PrivateRoute roles={['patient','doctor']}>
                      <AppointmentRequestPage/>
                    </PrivateRoute>
                  } />

                  {/* Family Routes */}
                  <Route path="/family/dashboard" element={
                    <PrivateRoute roles={['family']}>
                      <FamilyDashboardPage />
                    </PrivateRoute>
                  } />
                  <Route path="/family/connected-patients" element={
                    <PrivateRoute roles={['family']}>
                      <FamilyConnectedPatientsPage />
                    </PrivateRoute>
                  } />
                  <Route path="/family/patient/:patientId/status" element={
                    <PrivateRoute roles={['family']}>
                      <FamilyConnectedPatientsPage />
                    </PrivateRoute>
                  } />

                  {/* Catch-all for 404 */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
            </MedicalProvider> {/* Close MedicalProvider */}
          </AuthProvider>
        </Router>
      </div>
    </ErrorBoundary>
  );
}

export default App;