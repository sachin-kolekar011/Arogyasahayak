// src/MedicalHistoryPage.js
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import PatientDashboardPage from './PatientDashboardPage';
import DashboardLayout from '../../layouts/DashboardLayout';
const MedicalHistoryPage = () => {
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [editedEntry, setEditedEntry] = useState({});
  const [userRole, setUserRole] = useState('patient'); // 'doctor' or 'patient'
  const [newReport, setNewReport] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample initial data
  useEffect(() => {
    const sampleData = [
      {
        id: 1,
        date: '2023-10-15',
        disease: 'Influenza',
        medicine: 'Oseltamivir 75mg',
        duration: '7 days',
        notes: 'High fever (102°F), body aches, and fatigue. Responded well to medication.',
        precautions: 'Rest, hydration, avoid contact with others',
        reportPdf: 'influenza_report.pdf',
        status: 'resolved'
      },
      {
        id: 2,
        date: '2023-08-22',
        disease: 'Hypertension',
        medicine: 'Lisinopril 10mg, Amlodipine 5mg',
        duration: 'Ongoing',
        notes: 'BP 150/95 mmHg at initial visit. Lifestyle modifications recommended.',
        precautions: 'Low sodium diet, regular exercise, monitor BP daily',
        reportPdf: 'bp_report.pdf',
        status: 'chronic'
      },
      {
        id: 3,
        date: '2024-01-10',
        disease: 'Type 2 Diabetes',
        medicine: 'Metformin 1000mg',
        duration: 'Ongoing',
        notes: 'HbA1c 7.2%. Started on medication and dietary counseling.',
        precautions: 'Monitor blood sugar, regular foot checks, annual eye exam',
        reportPdf: 'diabetes_report.pdf',
        status: 'chronic'
      },
      {
        id: 4,
        date: '2024-03-15',
        disease: 'Acute Bronchitis',
        medicine: 'Dextromethorphan, Albuterol inhaler',
        duration: '10 days',
        notes: 'Productive cough, no fever. Chest X-ray clear.',
        precautions: 'Avoid irritants, use humidifier, no smoking',
        reportPdf: 'bronchitis_report.pdf',
        status: 'resolved'
      }
    ];
    setMedicalHistory(sampleData);
  }, []);

  // Handle edit button click
  const handleEdit = (entry) => {
    if (userRole === 'doctor') {
      setIsEditing(entry.id);
      setEditedEntry({ ...entry });
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedEntry({
      ...editedEntry,
      [name]: value
    });
  };

  // Handle file input
  const handleFileChange = (e) => {
    setNewReport(e.target.files[0]);
  };

  // Save edited entry
  const handleSave = () => {
    const updatedHistory = medicalHistory.map(entry => 
      entry.id === editedEntry.id ? editedEntry : entry
    );
    
    setMedicalHistory(updatedHistory);
    setIsEditing(null);
    setNewReport(null);
  };

  // Cancel editing
  const handleCancel = () => {
    setIsEditing(null);
    setNewReport(null);
  };

  // Filter entries by status
  const filteredEntries = medicalHistory.filter(entry => {
    const matchesSearch = entry.disease.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          entry.medicine.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    return matchesSearch && entry.status === activeTab;
  });

  // Toggle user role
  const toggleRole = () => {
    setUserRole(userRole === 'patient' ? 'doctor' : 'patient');
  };

  return (
    <DashboardLayout>
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Medical History</h1>
          <p className="text-gray-600 mt-1">Comprehensive record of your health journey</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search conditions or medications..."
              className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-gray-700">View as:</span>
            <button 
              onClick={toggleRole}
              className={`px-4 py-2 rounded-lg font-medium ${
                userRole === 'patient' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-purple-100 text-purple-700'
              }`}
            >
              {userRole === 'patient' ? 'Patient' : 'Doctor'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button 
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            activeTab === 'all' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All Records
        </button>
        <button 
          onClick={() => setActiveTab('chronic')}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            activeTab === 'chronic' 
              ? 'bg-amber-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Chronic Conditions
        </button>
        <button 
          onClick={() => setActiveTab('resolved')}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            activeTab === 'resolved' 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Resolved Issues
        </button>
      </div>
      
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-800">{medicalHistory.length}</h3>
              <p className="text-gray-600">Total Records</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-amber-100 text-amber-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-800">
                {medicalHistory.filter(e => e.status === 'chronic').length}
              </h3>
              <p className="text-gray-600">Ongoing Conditions</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100 text-green-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-800">
                {medicalHistory.filter(e => e.status === 'resolved').length}
              </h3>
              <p className="text-gray-600">Resolved Issues</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* History List */}
      <div className="space-y-6">
        {filteredEntries.length > 0 ? (
          filteredEntries.map(entry => (
            <div key={entry.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              {isEditing === entry.id ? (
                // EDIT MODE (DOCTOR ONLY)
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Medical Record</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input
                        type="date"
                        name="date"
                        value={editedEntry.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Condition Status</label>
                      <select
                        name="status"
                        value={editedEntry.status}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="chronic">Chronic/Ongoing</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Disease/Condition</label>
                      <input
                        type="text"
                        name="disease"
                        value={editedEntry.disease}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Medication</label>
                      <input
                        type="text"
                        name="medicine"
                        value={editedEntry.medicine}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                      <input
                        type="text"
                        name="duration"
                        value={editedEntry.duration}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Report PDF</label>
                      <div className="flex items-center">
                        <input 
                          type="file" 
                          accept=".pdf" 
                          onChange={handleFileChange}
                          className="w-full"
                        />
                      </div>
                      {entry.reportPdf && (
                        <div className="mt-1 text-sm text-blue-600">
                          Current: <a href={`/reports/${entry.reportPdf}`} target="_blank" className="underline">{entry.reportPdf}</a>
                        </div>
                      )}
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Notes</label>
                      <textarea
                        name="notes"
                        value={editedEntry.notes}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Precautions & Recommendations</label>
                      <textarea
                        name="precautions"
                        value={editedEntry.precautions}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 mt-6">
                    <button 
                      onClick={handleCancel}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleSave}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                // VIEW MODE (BOTH PATIENT AND DOCTOR)
                <div>
                  <div className={`p-4 ${
                    entry.status === 'chronic' ? 'bg-amber-50 border-l-4 border-amber-500' : 
                    entry.status === 'resolved' ? 'bg-green-50 border-l-4 border-green-500' : 
                    'bg-blue-50 border-l-4 border-blue-500'
                  }`}>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <div>
                        <h2 className="text-xl font-bold text-gray-800">{entry.disease}</h2>
                        <div className="flex items-center mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            entry.status === 'chronic' ? 'bg-amber-100 text-amber-800' : 
                            entry.status === 'resolved' ? 'bg-green-100 text-green-800' : 
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {entry.status === 'chronic' ? 'Chronic Condition' : 'Resolved'}
                          </span>
                          <span className="ml-2 text-gray-500">
                            {format(new Date(entry.date), 'MMM dd, yyyy')}
                          </span>
                        </div>
                      </div>
                      
                      {userRole === 'doctor' && (
                        <button 
                          onClick={() => handleEdit(entry)}
                          className="mt-2 sm:mt-0 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                          </svg>
                          Edit
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Treatment Details</h3>
                        <div className="space-y-3">
                          <div>
                            <span className="text-sm text-gray-600">Medication:</span>
                            <p className="font-medium">{entry.medicine}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Duration:</span>
                            <p className="font-medium">{entry.duration}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Report:</span>
                            <div className="mt-1">
                              <a 
                                href={`/reports/${entry.reportPdf}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-blue-600 hover:text-blue-800"
                              >
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                </svg>
                                View PDF Report
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Clinical Notes</h3>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <p className="text-gray-700">{entry.notes}</p>
                        </div>
                      </div>
                      
                      <div className="md:col-span-2">
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Precautions & Recommendations</h3>
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <p className="text-gray-700">{entry.precautions}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 className="mt-4 text-xl font-medium text-gray-800">No medical records found</h3>
            <p className="mt-2 text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
        <p>© 2023 MediTrack Health Records. All patient data is confidential and protected.</p>
      </div>
    </div>
    </DashboardLayout>
  );
};

export default MedicalHistoryPage;