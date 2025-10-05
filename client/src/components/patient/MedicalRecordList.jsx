// src/components/patient/MedicalRecordList.js
import React, { useState, useEffect } from 'react';
import { FaFileMedical, FaCalendarAlt, FaUserMd } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import Loader from '../common/Loader';

const MedicalRecordList = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchRecords = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/medical-records/patient/${user.id}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch records');
        }
        
        setRecords(data.records);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    if (user.id) {
      fetchRecords();
    }
  }, [user.id]);

  if (loading) {
    return <Loader message="Loading medical records..." />;
  }

  if (error) {
    return <div className="text-red-500 p-4 text-center">{error}</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
        <h2 className="text-2xl font-bold">Medical History</h2>
        <p className="text-blue-100 mt-1">
          {records.length} record{records.length !== 1 ? 's' : ''} found
        </p>
      </div>
      
      <div className="p-6">
        {records.length === 0 ? (
          <div className="text-center py-10">
            <FaFileMedical className="mx-auto text-gray-400 text-4xl mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No medical records found</h3>
            <p className="text-gray-500">
              Your medical records will appear here after your doctor adds them.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {records.map(record => (
              <div key={record.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{record.diagnosis}</h3>
                    <p className="text-sm text-gray-500">
                      {record.treatment.substring(0, 100)}{record.treatment.length > 100 ? '...' : ''}
                    </p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">
                    {record.recordDate}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-gray-400 mr-2" />
                    <span className="text-gray-600">
                      {record.followUpDate ? `Follow-up: ${record.followUpDate}` : 'No follow-up scheduled'}
                    </span>
                  </div>
                  
                  <div className="flex items-center">
                    <FaUserMd className="text-gray-400 mr-2" />
                    <span className="text-gray-600">
                      By: {record.doctorName}
                    </span>
                  </div>
                  
                  <div className="text-gray-600">
                    {record.medications.length} medication{record.medications.length !== 1 ? 's' : ''}
                  </div>
                </div>
                
                <div className="mt-4">
                  <button 
                    className="text-blue-600 hover:text-blue-800 font-medium"
                    onClick={() => {/* Open record detail view */}}
                  >
                    View Full Record
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalRecordList;