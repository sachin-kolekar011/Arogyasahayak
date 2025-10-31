// import React, { useState, useEffect } from 'react';
// // import QRCode from 'qrcode.react'; // You'd install this: npm install qrcode.react
// import Loader from './common/Loader';

// const QRGenerator = ({ patientId }) => {
//   const [qrValue, setQrValue] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const generateQRData = async () => {
//       if (!patientId) {
//         setError("Patient ID is required to generate QR code.");
//         setLoading(false);
//         return;
//       }
//       try {
//         setLoading(true);
//         // In a real app, this might involve a backend call to hash the patientId
//         // or embed other secure info (e.g., a short-lived token)
//         console.log(`Generating QR for patient ID: ${patientId}`);
//         const response = await new Promise(resolve => setTimeout(() => {
//           // Simulate a hashed/encoded patient ID
//           resolve({ data: { qrCodeData: `MEDCARE_PATIENT_HASH_${btoa(patientId)}` } });
//         }, 500));
//         setQrValue(response.data.qrCodeData);
//       } catch (err) {
//         setError("Failed to generate QR code data.");
//         console.error("QR generation error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     generateQRData();
//   }, [patientId]);

//   if (loading) {
//     return <Loader message="Generating QR code..." />;
//   }

//   if (error) {
//     return <div className="text-red-500 p-4">{error}</div>;
//   }

//   if (!qrValue) {
//     return <div className="text-gray-500 p-4">QR code could not be generated.</div>;
//   }

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center max-w-sm mx-auto my-8">
//       <h2 className="text-2xl font-semibold text-dark mb-4">Your Unique Patient QR Code</h2>
//       <p className="text-gray-600 mb-6 text-center">
//         This QR code allows doctors to quickly access your medical history (with your consent/login).
//       </p>

//       <div className="p-4 border-2 border-primary rounded-lg bg-white">
//         {/* Replace with actual QRCode component if you install 'qrcode.react' */}
//         {/* <QRCode value={qrValue} size={256} level="H" includeMargin={false} /> */}
//         <div className="w-64 h-64 bg-gray-100 flex items-center justify-center">
//             <p className="text-gray-500 text-sm break-all text-center p-2">
//                 QR Code Placeholder:<br/> {qrValue.substring(0, 30)}...
//                 <br/>(Install 'qrcode.react' for actual rendering)
//             </p>
//         </div>
//       </div>
//       <p className="text-sm text-gray-500 mt-4 text-center">
//         Scan this code with a compatible scanner.
//       </p>
//       <button
//         onClick={() => alert('Download QR Code functionality not implemented in demo.')}
//         className="btn-primary mt-6"
//       >
//         <i className="fas fa-download mr-2"></i> Download QR Code
//       </button>
//     </div>
//   );
// };

// export default QRGenerator;


import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react'; // Import the QRCodeSVG component
import Loader from './common/Loader';

const QRGenerator = ({ patientId }) => {
  const [qrValue, setQrValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const generateQRData = async () => {
      if (!patientId) {
        setError("Patient ID is required to generate QR code.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        // Simulate data preparation for the QR code
        console.log(`Generating QR for patient ID: ${patientId}`);
        const response = await new Promise(resolve => setTimeout(() => {
          // For a real app, you might get this string from a backend service
          resolve({ data: { qrCodeData: `MEDCARE_PATIENT_HASH_${btoa(patientId)}` } });
        }, 500));
        setQrValue(response.data.qrCodeData);
      } catch (err) {
        setError("Failed to generate QR code data.");
        console.error("QR generation error:", err);
      } finally {
        setLoading(false);
      }
    };

    generateQRData();
  }, [patientId]);

  if (loading) {
    return <Loader message="Generating QR code..." />;
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  if (!qrValue) {
    return <div className="text-gray-500 p-4">QR code could not be generated.</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center max-w-sm mx-auto my-8">
      <h2 className="text-2xl font-semibold text-dark mb-4">Your Unique Patient QR Code</h2>
      <p className="text-gray-600 mb-6 text-center">
        This QR code allows doctors to quickly access your medical history (with your consent/login).
      </p>

      <div className="p-4 border-2 border-primary rounded-lg bg-white">
        {/* Actual QR Code Component */}
        <QRCodeSVG 
          value={qrValue} 
          size={256}
          level="H" // High error correction for medical use case
          bgColor="#FFFFFF" 
          fgColor="#000000"
          includeMargin={false}
        />
      </div>
      <p className="text-sm text-gray-500 mt-4 text-center">
        Scan this code with a compatible scanner.
      </p>
      <button
        onClick={() => alert('Download QR Code functionality not implemented in demo.')}
        className="btn-primary mt-6"
      >
        <i className="fas fa-download mr-2"></i> Download QR Code
      </button>
    </div>
  );
};

export default QRGenerator;