import React, { useState, useEffect } from 'react';
import Loader from '../common/Loader';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const PatientStatus = ({ patientId, patientName }) => {
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching patient status updates
    const fetchPatientStatus = async () => {
      try {
        setLoading(true);
        const response = await new Promise(resolve => setTimeout(() => {
          resolve({
            data: {
              healthStatus: 'Stable',
              lastUpdate: new Date().toISOString(),
              currentMedications: [
                { name: 'Amoxicillin', dosage: '250mg', frequency: 'BID', takenToday: 1 },
              ],
              recentActivities: [
                { type: 'Medicine Taken', description: 'Amoxicillin dose at 08:00 AM', timestamp: new Date().setHours(8, 0, 0, 0) },
                { type: 'Doctor Visit', description: 'Routine check-up with Dr. White', timestamp: new Date().setDate(new Date().getDate() - 2) },
              ],
              alerts: [],
              nextAppointment: new Date().setDate(new Date().getDate() + 5), // 5 days from now
            }
          });
        }, 700));
        setStatusData(response.data);
      } catch (err) {
        setError("Failed to fetch patient status.");
        console.error("Error fetching patient status:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatientStatus();
  }, [patientId]);

  if (loading) {
    return <Loader message={`Loading status for ${patientName || 'patient'}...`} />;
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  if (!statusData) {
    return <div className="text-gray-500 p-4">No status data available for {patientName}.</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-dark mb-4">Status for {patientName} (ID: {patientId})</h3>
      <div className="space-y-3">
        <p className="text-gray-700">
          <span className="font-semibold">Current Health Status:</span>{' '}
          <span className={`font-bold ${
            statusData.healthStatus === 'Stable' ? 'text-green-600' :
            statusData.healthStatus === 'Critical' ? 'text-red-600' :
            'text-yellow-600'
          }`}>
            {statusData.healthStatus}
          </span>
        </p>
        <p className="text-gray-700 text-sm">
          Last Updated: {format(new Date(statusData.lastUpdate), 'MMM dd, yyyy hh:mm a')}
        </p>

        {statusData.currentMedications && statusData.currentMedications.length > 0 && (
          <div>
            <p className="font-semibold text-dark">Current Medications:</p>
            <ul className="list-disc list-inside ml-4 text-gray-600 text-sm">
              {statusData.currentMedications.map((med, idx) => (
                <li key={idx}>
                  {med.name} - {med.dosage} ({med.frequency}){' '}
                  {med.takenToday ? <span className="text-green-500">(Taken today)</span> : <span className="text-yellow-500">(Not taken yet today)</span>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {statusData.recentActivities && statusData.recentActivities.length > 0 && (
          <div>
            <p className="font-semibold text-dark">Recent Activities:</p>
            <ul className="list-disc list-inside ml-4 text-gray-600 text-sm">
              {statusData.recentActivities.map((activity, idx) => (
                <li key={idx}>
                  {activity.description} ({format(new Date(activity.timestamp), 'MMM dd, hh:mm a')})
                </li>
              ))}
            </ul>
          </div>
        )}

        {statusData.nextAppointment && (
          <p className="text-gray-700">
            <span className="font-semibold">Next Appointment:</span>{' '}
            {format(new Date(statusData.nextAppointment), 'MMM dd, yyyy')}
          </p>
        )}

        {statusData.alerts && statusData.alerts.length > 0 && (
          <div>
            <p className="font-semibold text-red-600">Health Alerts:</p>
            <ul className="list-disc list-inside ml-4 text-red-500 text-sm">
              {statusData.alerts.map((alert, idx) => (
                <li key={idx}>{alert}</li>
              ))}
            </ul>
          </div>
        )}

        {/* You could add a button to request full medical history if authorized */}
        <Link to={`/family/patient/${patientId}/full-history`} className="text-primary hover:underline mt-4 inline-block text-sm">
          View Detailed History (if allowed)
        </Link>
      </div>
    </div>
  );
};

export default PatientStatus;


