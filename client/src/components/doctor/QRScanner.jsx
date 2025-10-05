import React, { useState, useRef } from 'react';
// import { QrReader } from 'react-qr-reader'; // You'd install this: npm install react-qr-reader
import Loader from '../common/Loader'; // Assuming Loader is in common

const QRScanner = ({ onScanSuccess }) => {
  const [scanResult, setScanResult] = useState('');
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);

  const handleScan = (data) => {
    if (data) {
      setScanResult(data);
      setScanning(false);
      onScanSuccess(data); // Callback to parent with scanned data
    }
  };

  const handleError = (err) => {
    console.error(err);
    setError("Error accessing camera or scanning QR. Make sure camera permissions are granted.");
    setScanning(false);
  };

  const startScanning = () => {
    setError(null);
    setScanResult('');
    setScanning(true);
    // In a real application, you would initialize the QrReader here
    // For demonstration, we'll simulate a scan after a delay
    console.log("Starting QR scan simulation...");
    setTimeout(() => {
        handleScan("PATIENT_ID_XYZ_SIMULATED_SCAN"); // Simulate successful scan
    }, 3000);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold text-dark mb-4">Scan Patient QR Code</h2>
      {scanning ? (
        <div className="flex flex-col items-center justify-center p-4">
          <Loader message="Scanning QR Code..." />
          {/* <QrReader
            onResult={(result, error) => {
              if (!!result) {
                handleScan(result?.text);
              }
              if (!!error) {
                handleError(error);
              }
            }}
            style={{ width: '100%' }}
            constraints={{ facingMode: 'environment' }} // Use back camera
          /> */}
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-md border-2 border-dashed border-gray-400">
            <p className="text-gray-500">Camera Feed (Simulated)</p>
          </div>
          <button
            onClick={() => setScanning(false)}
            className="mt-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
          >
            Cancel Scan
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <button
            onClick={startScanning}
            className="btn-primary mb-4"
          >
            <i className="fas fa-qrcode mr-2"></i> Start QR Scan
          </button>
          {scanResult && (
            <p className="text-green-600 font-semibold mt-2">
              Scan successful! Detected ID: <span className="text-dark">{scanResult}</span>
            </p>
          )}
          {error && <p className="text-red-500 mt-2">{error}</p>}
          <p className="text-gray-600 text-sm mt-4">
            Click "Start QR Scan" to activate your camera and scan the patient's unique QR code.
            (Note: For a real application, install `react-qr-reader` and enable camera permissions.)
          </p>
        </div>
      )}
    </div>
  );
};

export default QRScanner;