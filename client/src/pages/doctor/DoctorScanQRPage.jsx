import React, { useState } from 'react';
import QRScanner from '../../components/doctor/QRScanner';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useNavigate } from 'react-router-dom';

const DoctorScanQRPage = () => {
  const [scannedPatientId, setScannedPatientId] = useState(null);
  const navigate = useNavigate();

  const handleScanSuccess = (data) => {
    setScannedPatientId(data);
    alert(`QR Scanned! Patient ID: ${data}. Redirecting to add record.`);
    // In a real app, you might fetch patient details first, then navigate
    navigate(`/doctor/records/add?patientId=${data}`);
  };

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-full flex justify-center items-center">
        <QRScanner onScanSuccess={handleScanSuccess} />
      </div>
    </DashboardLayout>
  );
};

export default DoctorScanQRPage;