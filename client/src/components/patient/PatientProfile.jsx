// import React, { useState, useEffect } from 'react';
// import Loader from '../common/Loader';

// const PatientProfile = ({ userId }) => {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     dob: '',
//     gender: '',
//     emergencyContactName: '',
//     emergencyContactPhone: '',
//   });

//   useEffect(() => {
//     // Simulate fetching patient profile data
//     const fetchProfile = async () => {
//       try {
//         setLoading(true);
//         const response = await new Promise(resolve => setTimeout(() => {
//           resolve({
//             data: {
//               username: 'Patient John',
//               email: 'john.doe@example.com',
//               phone: '123-456-7890',
//               address: '123 Health St, Wellness City',
//               dob: '1985-04-12',
//               gender: 'Male',
//               emergencyContactName: 'Jane Doe',
//               emergencyContactPhone: '987-654-3210',
//             }
//           });
//         }, 800));
//         setProfile(response.data);
//         setFormData(response.data); // Initialize form data with fetched data
//       } catch (err) {
//         setError("Failed to fetch profile.");
//         console.error("Error fetching profile:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProfile();
//   }, [userId]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       // Simulate API call to update profile
//       console.log('Updating profile with:', formData);
//       await new Promise(resolve => setTimeout(resolve, 1000));
//       setProfile(formData); // Update local state with new data
//       setIsEditing(false);
//       alert('Profile updated successfully!');
//     } catch (err) {
//       setError("Failed to update profile.");
//       console.error("Error updating profile:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return <Loader message="Loading profile..." />;
//   }

//   if (error) {
//     return <div className="text-red-500 p-4">{error}</div>;
//   }

//   if (!profile) {
//     return <div className="text-gray-500 p-4">No profile data found.</div>;
//   }

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto my-8">
//       <h2 className="text-2xl font-semibold text-dark mb-4">Your Profile</h2>

//       {isEditing ? (
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label htmlFor="username" className="block text-gray-700 text-sm font-bold mb-2">Username</label>
//             <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} className="input-field" required />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
//             <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="input-field" required />
//           </div>
//           <div>
//             <label htmlFor="phone" className="block text-gray-700 text-sm font-bold mb-2">Phone</label>
//             <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="input-field" />
//           </div>
//           <div>
//             <label htmlFor="address" className="block text-gray-700 text-sm font-bold mb-2">Address</label>
//             <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} className="input-field" />
//           </div>
//           <div>
//             <label htmlFor="dob" className="block text-gray-700 text-sm font-bold mb-2">Date of Birth</label>
//             <input type="date" id="dob" name="dob" value={formData.dob} onChange={handleChange} className="input-field" />
//           </div>
//           <div>
//             <label htmlFor="gender" className="block text-gray-700 text-sm font-bold mb-2">Gender</label>
//             <select id="gender" name="gender" value={formData.gender} onChange={handleChange} className="input-field">
//               <option value="">Select Gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>
//           <div className="border-t pt-4 mt-4 border-gray-200">
//             <h3 className="text-lg font-semibold text-dark mb-2">Emergency Contact</h3>
//             <div>
//               <label htmlFor="emergencyContactName" className="block text-gray-700 text-sm font-bold mb-2">Name</label>
//               <input type="text" id="emergencyContactName" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleChange} className="input-field" />
//             </div>
//             <div>
//               <label htmlFor="emergencyContactPhone" className="block text-gray-700 text-sm font-bold mb-2">Phone</label>
//               <input type="tel" id="emergencyContactPhone" name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleChange} className="input-field" />
//             </div>
//           </div>
//           {error && <p className="text-red-500 text-xs italic text-center mt-4">{error}</p>}
//           <div className="flex justify-end space-x-3">
//             <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">
//               Cancel
//             </button>
//             <button type="submit" className="btn-primary" disabled={loading}>
//               {loading ? 'Saving...' : 'Save Changes'}
//             </button>
//           </div>
//         </form>
//       ) : (
//         <div className="space-y-3">
//           <p><strong className="text-dark">Username:</strong> {profile.username}</p>
//           <p><strong className="text-dark">Email:</strong> {profile.email}</p>
//           <p><strong className="text-dark">Phone:</strong> {profile.phone || 'N/A'}</p>
//           <p><strong className="text-dark">Address:</strong> {profile.address || 'N/A'}</p>
//           <p><strong className="text-dark">Date of Birth:</strong> {profile.dob || 'N/A'}</p>
//           <p><strong className="text-dark">Gender:</strong> {profile.gender || 'N/A'}</p>
//           <div className="border-t pt-4 mt-4 border-gray-200">
//             <h3 className="text-lg font-semibold text-dark mb-2">Emergency Contact</h3>
//             <p><strong className="text-dark">Name:</strong> {profile.emergencyContactName || 'N/A'}</p>
//             <p><strong className="text-dark">Phone:</strong> {profile.emergencyContactPhone || 'N/A'}</p>
//           </div>
//           <button onClick={() => setIsEditing(true)} className="btn-primary mt-6">
//             <i className="fas fa-edit mr-2"></i> Edit Profile
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PatientProfile;


import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
// import { authApi } from '../../api';

const PatientProfile = () => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    gender: '',
    bloodGroup: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        dob: currentUser.dob || '1990-01-01',
        address: currentUser.address || '123 Main St, City, Country',
        gender: currentUser.gender || 'other',
        bloodGroup: currentUser.bloodGroup || 'A+'
      });
    }
    
    // Simulate fetching appointment history
    setAppointments([
      { id: 1, date: '2023-10-15', doctor: 'Dr. Sarah Johnson', specialty: 'Cardiology', status: 'Completed' },
      { id: 2, date: '2023-11-22', doctor: 'Dr. Michael Chen', specialty: 'Orthopedics', status: 'Upcoming' },
      { id: 3, date: '2023-12-05', doctor: 'Dr. Emily Rodriguez', specialty: 'Dermatology', status: 'Canceled' }
    ]);
    
    // Simulate fetching prescriptions
    setPrescriptions([
      { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', status: 'Active' },
      { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', status: 'Active' },
      { id: 3, name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', status: 'Expired' }
    ]);
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage('Profile updated successfully!');
    } catch (error) {
      setMessage('Failed to update profile');
    } finally {
      setLoading(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left sidebar */}
          <div className="md:w-1/3">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-center">
                <div className="flex justify-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24 flex items-center justify-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <h2 className="mt-4 text-xl font-bold text-white">{formData.firstName} {formData.lastName}</h2>
                <p className="text-blue-100">{formData.email}</p>
                <div className="mt-4 flex justify-center space-x-2">
                  <span className="bg-blue-400 bg-opacity-30 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {formData.gender === 'male' ? 'Male' : formData.gender === 'female' ? 'Female' : 'Other'}
                  </span>
                  <span className="bg-blue-400 bg-opacity-30 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {formData.bloodGroup}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</h3>
                    <p className="mt-1 text-gray-700">{formData.phone || 'Not provided'}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Date of Birth</h3>
                    <p className="mt-1 text-gray-700">{formData.dob || 'Not provided'}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Address</h3>
                    <p className="mt-1 text-gray-700">{formData.address}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Member Since</h3>
                    <p className="mt-1 text-gray-700">January 15, 2022</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Health Summary</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Blood Pressure</span>
                    <span className="text-sm font-medium text-gray-700">120/80 mmHg</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Cholesterol</span>
                    <span className="text-sm font-medium text-gray-700">180 mg/dL</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full w-3/4"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">BMI</span>
                    <span className="text-sm font-medium text-gray-700">24.2</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Main content */}
          <div className="md:w-2/3">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {/* Tabs */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'profile'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Profile Information
                  </button>
                  <button
                    onClick={() => setActiveTab('appointments')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'appointments'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Appointments
                  </button>
                  <button
                    onClick={() => setActiveTab('prescriptions')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === 'prescriptions'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Prescriptions
                  </button>
                </nav>
              </div>
              
              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'profile' && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
                      <button className="text-sm text-blue-600 font-medium hover:text-blue-800">
                        Change Password
                      </button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                            First Name
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              id="firstName"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleChange}
                              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              required
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              id="lastName"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              required
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                            </div>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              required
                              disabled
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                              </svg>
                            </div>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-2">
                            Date of Birth
                          </label>
                          <input
                            type="date"
                            id="dob"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                            Gender
                          </label>
                          <select
                            id="gender"
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        
                        <div>
                          <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700 mb-2">
                            Blood Group
                          </label>
                          <select
                            id="bloodGroup"
                            name="bloodGroup"
                            value={formData.bloodGroup}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                          </select>
                        </div>
                        
                        <div className="md:col-span-2">
                          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                            Address
                          </label>
                          <textarea
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="3"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center pt-4">
                        <div>
                          {message && (
                            <div className={`px-4 py-2 rounded-lg ${
                              message.includes('success') 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {message}
                            </div>
                          )}
                        </div>
                        <button
                          type="submit"
                          disabled={loading}
                          className="px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center"
                        >
                          {loading ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Saving...
                            </>
                          ) : (
                            'Update Profile'
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                )}
                
                {activeTab === 'appointments' && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Appointment History</h2>
                    <div className="space-y-4">
                      {appointments.map(appointment => (
                        <div key={appointment.id} className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors">
                          <div className="flex flex-col md:flex-row md:items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-800">{appointment.doctor}</h3>
                              <p className="text-sm text-gray-600">{appointment.specialty}</p>
                            </div>
                            <div className="mt-2 md:mt-0">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mr-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {appointment.date}
                              </span>
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                appointment.status === 'Completed' 
                                  ? 'bg-green-100 text-green-800' 
                                  : appointment.status === 'Upcoming' 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : 'bg-red-100 text-red-800'
                              }`}>
                                {appointment.status}
                              </span>
                            </div>
                          </div>
                          <div className="mt-4 flex space-x-3">
                            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                              View Details
                            </button>
                            {appointment.status === 'Upcoming' && (
                              <button className="text-sm text-red-600 hover:text-red-800 font-medium">
                                Cancel Appointment
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === 'prescriptions' && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Current Prescriptions</h2>
                    <div className="space-y-4">
                      {prescriptions.map(prescription => (
                        <div key={prescription.id} className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors">
                          <div className="flex flex-col md:flex-row md:items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-800">{prescription.name}</h3>
                              <p className="text-sm text-gray-600">{prescription.dosage} • {prescription.frequency}</p>
                            </div>
                            <div>
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                prescription.status === 'Active' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {prescription.status}
                              </span>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-gray-500">
                              Prescribed on: Oct 15, 2023 • Refills: 2 remaining
                            </div>
                            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                              Download Prescription
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Emergency Contact Card */}
            <div className="mt-6 bg-white rounded-2xl shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Emergency Contact</h3>
                <button className="text-sm text-blue-600 font-medium hover:text-blue-800">
                  Edit
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800">Jane Smith</h4>
                  <p className="text-sm text-gray-600">Spouse</p>
                  <div className="mt-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-gray-700">(555) 123-4567</span>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800">John Doe</h4>
                  <p className="text-sm text-gray-600">Sibling</p>
                  <div className="mt-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-gray-700">(555) 987-6543</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;