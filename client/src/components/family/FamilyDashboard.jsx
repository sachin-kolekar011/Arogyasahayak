import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../common/Loader';
import PatientStatus from './PatientStatus'; // Will be created below

const FamilyDashboard = ({ familyMemberId }) => {
  const [connectedPatients, setConnectedPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching connected patients for this family member
    const fetchConnectedPatients = async () => {
      try {
        setLoading(true);
        const response = await new Promise(resolve => setTimeout(() => {
          resolve({
            data: [
              { id: 'PAT001', name: 'Alice Johnson', relationship: 'Sister', lastStatusUpdate: '2025-07-29T10:30:00Z', healthStatus: 'Stable' },
              { id: 'PAT003', name: 'Charlie Davis', relationship: 'Son', lastStatusUpdate: '2025-07-29T09:00:00Z', healthStatus: 'Critical' },
            ]
          });
        }, 900));
        setConnectedPatients(response.data);
      } catch (err) {
        setError("Failed to fetch connected patients.");
        console.error("Error fetching connected patients:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConnectedPatients();
  }, [familyMemberId]); // Re-fetch if familyMemberId changes

  if (loading) {
    return <Loader message="Loading family dashboard..." />;
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-dark mb-8">Family Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Overview of Connected Patients */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-primary mb-4">Connected Patients Overview</h2>
          {connectedPatients.length === 0 ? (
            <p className="text-gray-500">No patients connected yet. Ask your loved one to share access with you.</p>
          ) : (
            <ul className="space-y-3">
              {connectedPatients.map(patient => (
                <li key={patient.id} className="border-b border-gray-200 pb-2 last:border-b-0">
                  <Link to={`/family/patient/${patient.id}/status`} className="flex justify-between items-center text-dark hover:text-primary transition-colors">
                    <span className="font-semibold">{patient.name} ({patient.relationship})</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
                      ${patient.healthStatus === 'Stable' ? 'bg-green-100 text-green-800' :
                        patient.healthStatus === 'Critical' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'}`}>
                      {patient.healthStatus}
                    </span>
                  </Link>
                  <p className="text-xs text-gray-500 mt-1">Last Update: {new Date(patient.lastStatusUpdate).toLocaleString()}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick Actions / Information */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-primary mb-4">Family Resources</h2>
          <ul className="space-y-3">
            <li>
              <Link to="/ai-assistant" className="text-blue-600 hover:text-blue-800 font-medium">
                <i className="fas fa-robot mr-2"></i>Access AI Health Assistant
              </Link>
            </li>
            <li>
              <Link to="/family/settings" className="text-blue-600 hover:text-blue-800 font-medium">
                <i className="fas fa-cog mr-2"></i>Manage Your Settings
              </Link>
            </li>
            <li>
              <p className="text-gray-700">Receive health alerts (with patient consent)</p>
            </li>
          </ul>
        </div>
      </div>

      {/* Detailed Status for a selected patient (can be dynamic based on route) */}
      {connectedPatients.length > 0 && (
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-dark mb-6">Recent Patient Status Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {connectedPatients.map(patient => (
              <PatientStatus key={patient.id} patientId={patient.id} patientName={patient.name} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FamilyDashboard;