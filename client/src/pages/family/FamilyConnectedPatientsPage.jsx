import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import PatientStatus from '../../components/family/PatientStatus';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../hooks/useAuth'; // To get current user's ID

const FamilyConnectedPatientsPage = () => {
  const { user } = useAuth();
  const familyMemberId = user?.id || 'FAM001'; // Fallback for demo

  const [connectedPatientsOverview, setConnectedPatientsOverview] = useState([]);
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
              { id: 'PAT001', name: 'Alice Johnson', relationship: 'Sister' },
              { id: 'PAT003', name: 'Charlie Davis', relationship: 'Son' },
              { id: 'PAT005', name: 'Eve White', relationship: 'Friend' },
            ]
          });
        }, 900));
        setConnectedPatientsOverview(response.data);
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
    return <DashboardLayout><div className="p-6 bg-gray-50 min-h-full"><Loader message="Loading connected patients..." /></div></DashboardLayout>;
  }

  if (error) {
    return <DashboardLayout><div className="p-6 bg-gray-50 min-h-full text-red-500">{error}</div></DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className="text-4xl font-bold text-dark mb-8">Your Connected Patients</h1>

        {connectedPatientsOverview.length === 0 ? (
          <p className="text-gray-500 text-center">You are not connected to any patients yet. Ask your loved one to share access with you.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {connectedPatientsOverview.map(patient => (
              <PatientStatus
                key={patient.id}
                patientId={patient.id}
                patientName={`${patient.name} (${patient.relationship})`}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default FamilyConnectedPatientsPage;