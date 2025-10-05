// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import Loader from '../common/Loader'; // Assuming Loader is in common
// import ErrorBoundary from '../common/ErrorBoundary'; // Assuming ErrorBoundary is in common

// const PatientList = ({ isDashboardView = false }) => {
//   const [patients, setPatients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     // In a real app, this would fetch data from the backend
//     const fetchPatients = async () => {
//       try {
//         setLoading(true);
//         // Simulate API call
//         const response = await new Promise(resolve => setTimeout(() => {
//           resolve({
//             data: [
//               { id: 'PAT001', name: 'Alice Johnson', age: 45, lastVisit: '2024-07-20', status: 'Stable', hasActiveTreatment: true },
//               { id: 'PAT002', name: 'Bob Williams', age: 60, lastVisit: '2024-07-25', status: 'Follow-up', hasActiveTreatment: false },
//               { id: 'PAT003', name: 'Charlie Davis', age: 30, lastVisit: '2024-07-18', status: 'Critical', hasActiveTreatment: true },
//               { id: 'PAT004', name: 'Diana Miller', age: 55, lastVisit: '2024-07-28', status: 'Stable', hasActiveTreatment: true },
//               { id: 'PAT005', name: 'Eve White', age: 28, lastVisit: '2024-07-10', status: 'Stable', hasActiveTreatment: false },
//             ]
//           });
//         }, 1000));
//         setPatients(isDashboardView ? response.data.slice(0, 3) : response.data); // Show fewer for dashboard
//       } catch (err) {
//         setError("Failed to fetch patient list.");
//         console.error("Error fetching patients:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPatients();
//   }, [isDashboardView]);

//   if (loading) {
//     return <Loader message="Loading patients..." />;
//   }

//   if (error) {
//     return <div className="text-red-500 p-4">{error}</div>;
//   }

//   if (patients.length === 0) {
//     return <div className="text-gray-500 p-4">No patients found.</div>;
//   }

//   return (
//     <ErrorBoundary>
//       <div className="bg-white p-6 rounded-lg shadow-md">
//         {!isDashboardView && <h2 className="text-2xl font-semibold text-dark mb-4">All Patients</h2>}
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Patient ID
//                 </th>
//                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Name
//                 </th>
//                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Age
//                 </th>
//                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Last Visit
//                 </th>
//                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Status
//                 </th>
//                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {patients.map((patient) => (
//                 <tr key={patient.id}>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{patient.id}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.name}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.age}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{patient.lastVisit}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm">
//                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
//                       ${patient.status === 'Stable' ? 'bg-green-100 text-green-800' :
//                         patient.status === 'Follow-up' ? 'bg-yellow-100 text-yellow-800' :
//                         'bg-red-100 text-red-800'}`}>
//                       {patient.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                     <Link to={`/doctor/patient/${patient.id}/medical-history`} className="text-primary hover:underline mr-3">
//                       View History
//                     </Link>
//                     {patient.hasActiveTreatment && (
//                       <Link to={`/doctor/patient/${patient.id}/track-treatment`} className="text-accent hover:underline">
//                         Track Treatment
//                       </Link>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//         {isDashboardView && (
//           <div className="text-right mt-4">
//             <Link to="/doctor/patients" className="text-primary hover:underline font-semibold">
//               View All Patients &rarr;
//             </Link>
//           </div>
//         )}
//       </div>
//     </ErrorBoundary>
//   );
// };

// export default PatientList;



import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// import { useMedical } from '../contexts/MedicalContext';
import { useMedical } from '../../contexts/MedicalContext';
import Loader from '../common/Loader';
import ErrorBoundary from '../common/ErrorBoundary';

const PatientList = ({ isDashboardView = false }) => {
  const { doctorPatients, loading, error, fetchDoctorPatients } = useMedical();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPatients, setFilteredPatients] = useState([]);

  useEffect(() => {
    fetchDoctorPatients();
  }, [fetchDoctorPatients]);

  useEffect(() => {
    if (doctorPatients && doctorPatients.length > 0) {
      const filtered = doctorPatients.filter(patient =>
        patient.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.mobile_number?.includes(searchTerm) ||
        patient.village?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.patient_id?.toString().includes(searchTerm)
      );
      setFilteredPatients(filtered);
    }
  }, [doctorPatients, searchTerm]);

  const getStatusColor = (patient) => {
    if (!patient.latest_diagnosis) return 'gray';
    const diagnosis = patient.latest_diagnosis.toLowerCase();
    if (diagnosis.includes('critical') || diagnosis.includes('emergency')) return 'red';
    if (diagnosis.includes('follow') || diagnosis.includes('review')) return 'yellow';
    return 'green';
  };

  const getStatusText = (patient) => {
    if (!patient.latest_diagnosis) return 'No Records';
    const diagnosis = patient.latest_diagnosis.toLowerCase();
    if (diagnosis.includes('critical') || diagnosis.includes('emergency')) return 'Critical';
    if (diagnosis.includes('follow') || diagnosis.includes('review')) return 'Follow-up';
    return 'Stable';
  };

  if (loading) {
    return <Loader message="Loading patients..." />;
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="text-red-500 text-center p-4">
          {error}
          <button 
            onClick={fetchDoctorPatients}
            className="ml-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const displayPatients = isDashboardView ? filteredPatients.slice(0, 5) : filteredPatients;

  return (
    <ErrorBoundary>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          {!isDashboardView && <h2 className="text-2xl font-semibold text-gray-800">My Patients</h2>}
          
          <div className="flex gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            {!isDashboardView && (
              <button
                onClick={fetchDoctorPatients}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
            )}
          </div>
        </div>

        {doctorPatients?.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Patients Found</h3>
            <p className="text-gray-500 mb-4">You haven't treated any patients yet.</p>
            <Link 
              to="/doctor/medical-records" 
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 inline-block"
            >
              Add Your First Record
            </Link>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient ID
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name & Details
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Medical Info
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Consultations
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {displayPatients.map((patient) => (
                    <tr key={patient.patient_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">#{patient.patient_id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{patient.full_name}</div>
                        <div className="text-sm text-gray-500">
                          {patient.age} years • {patient.gender} • {patient.village}
                        </div>
                        {patient.blood_group && (
                          <div className="text-xs text-gray-400 mt-1">
                            Blood Group: {patient.blood_group}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{patient.mobile_number}</div>
                        {patient.emergency_contact_number && (
                          <div className="text-xs text-gray-500">
                            Emergency: {patient.emergency_contact_number}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {patient.latest_diagnosis || 'No diagnosis recorded'}
                        </div>
                        {patient.known_allergies && (
                          <div className="text-xs text-red-500 mt-1">
                            Allergies: {patient.known_allergies}
                          </div>
                        )}
                        {patient.chronic_conditions && (
                          <div className="text-xs text-orange-500">
                            Chronic: {patient.chronic_conditions}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                          ${getStatusColor(patient) === 'red' ? 'bg-red-100 text-red-800' :
                            getStatusColor(patient) === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                            getStatusColor(patient) === 'green' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'}`}>
                          {getStatusText(patient)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div>Total: {patient.total_consultations || 1}</div>
                        <div className="text-xs text-gray-400">
                          Last: {patient.last_consultation_date ? new Date(patient.last_consultation_date).toLocaleDateString() : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <Link 
                          to={`/doctor/patient/${patient.patient_id}/medical-history`}
                          className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-md text-sm transition-colors"
                        >
                          View History
                        </Link>
                        <Link 
                          to={`/doctor/medical-records?patient=${patient.patient_id}`}
                          className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md text-sm transition-colors"
                        >
                          Add Record
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {displayPatients.length === 0 && searchTerm && (
              <div className="text-center py-8 text-gray-500">
                No patients found matching "{searchTerm}"
              </div>
            )}

            {isDashboardView && doctorPatients.length > 5 && (
              <div className="text-right mt-4">
                <Link to="/doctor/patients" className="text-blue-600 hover:underline font-semibold">
                  View All {doctorPatients.length} Patients &rarr;
                </Link>
              </div>
            )}

            {!isDashboardView && (
              <div className="mt-4 text-sm text-gray-500">
                Showing {displayPatients.length} of {doctorPatients.length} patients
              </div>
            )}
          </>
        )}
      </div>
    </ErrorBoundary>
  );
};

export default PatientList;