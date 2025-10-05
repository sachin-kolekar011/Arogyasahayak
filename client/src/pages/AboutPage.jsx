// import React from 'react';

// const AboutPage = () => {
//   return (
    
//     <div className="container mx-auto p-6 bg-white rounded-lg shadow-md my-8">
//       <h1 className="text-4xl font-bold text-dark mb-6 text-center">About Medicare Connect</h1>

//       <section className="mb-8">
//         <h2 className="text-2xl font-semibold text-primary mb-3">Our Mission</h2>
//         <p className="text-gray-700 leading-relaxed">
//           At Medicare Connect, our mission is to revolutionize healthcare by fostering seamless communication and data exchange between patients, doctors, and their trusted family members. We believe that informed patients, empowered doctors, and connected families lead to better health outcomes and a more efficient healthcare ecosystem.
//         </p>
//       </section>

//       <section className="mb-8">
//         <h2 className="text-2xl font-semibold text-primary mb-3">What We Offer</h2>
//         <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
//           <li>
//             <strong>For Patients:</strong> Secure access to your complete medical history, personalized medicine reminders, and a platform to connect with your doctor and family.
//           </li>
//           <li>
//             <strong>For Doctors:</strong> A streamlined dashboard to manage patient records, add new diagnoses and treatments, and securely scan patient QR codes for instant access to vital information.
//           </li>
//           <li>
//             <strong>For Family Members:</strong> Stay updated on your loved ones' health status (with patient consent), manage their medicine reminders, and access relevant medical information.
//           </li>
//           <li>
//             <strong>AI Assistant:</strong> An integrated AI-powered assistant to help interpret medical jargon, provide general health information, and offer insights (always consult a professional for medical advice).
//           </li>
//           <li>
//             <strong>QR Code System:</strong> A simple, secure way for patients to share their medical profile with doctors, enhancing efficiency during consultations.
//           </li>
//         </ul>
//       </section>

//       <section className="mb-8">
//         <h2 className="text-2xl font-semibold text-primary mb-3">Our Vision</h2>
//         <p className="text-gray-700 leading-relaxed">
//           We envision a future where healthcare is more accessible, transparent, and collaborative. By leveraging technology, Medicare Connect aims to reduce administrative burdens, improve patient engagement, and ultimately contribute to a healthier society.
//         </p>
//       </section>

//       <section className="text-center text-gray-600 italic">
//         <p>"Connecting care, empowering lives."</p>
//       </section>
//     </div>
//   );
// };

// export default AboutPage;


// src/pages/AboutPage.jsx
import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* <div> <h2>Hello world</h2></div> */}
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-700 to-blue-900 text-white pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">About Medicare Connect</h1>
              <p className="text-xl mb-8 max-w-2xl">
                Revolutionizing healthcare communication to empower patients, doctors, and families with seamless data exchange and collaboration.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition duration-300">
                  Get Started
                </button>
                <button className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition duration-300">
                  Contact Us
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-lg">
                <div className="bg-white p-1 rounded-2xl shadow-2xl">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-80 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">🏥</div>
                      <p className="text-gray-500 font-medium">Medicare Connect Platform Interface</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white transform skew-y-1 -mb-8"></div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-8 flex-grow">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <section className="mb-16">
              <div className="flex items-center mb-10">
                <div className="h-1 bg-blue-600 flex-grow"></div>
                <h2 className="text-3xl font-bold text-center px-6">Our Mission</h2>
                <div className="h-1 bg-blue-600 flex-grow"></div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center">
                At Medicare Connect, our mission is to revolutionize healthcare by fostering seamless communication and data exchange between patients, doctors, and their trusted family members. We believe that informed patients, empowered doctors, and connected families lead to better health outcomes and a more efficient healthcare ecosystem.
              </p>
            </section>

            <section className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">For Patients</h3>
                  <p className="text-gray-700">
                    Secure access to your complete medical history, personalized medicine reminders, and a platform to connect with your doctor and family.
                  </p>
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">For Doctors</h3>
                  <p className="text-gray-700">
                    A streamlined dashboard to manage patient records, add new diagnoses and treatments, and securely scan patient QR codes for instant access to vital information.
                  </p>
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">For Family Members</h3>
                  <p className="text-gray-700">
                    Stay updated on your loved ones' health status (with patient consent), manage their medicine reminders, and access relevant medical information.
                  </p>
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">AI Assistant</h3>
                  <p className="text-gray-700">
                    An integrated AI-powered assistant to help interpret medical jargon, provide general health information, and offer insights (always consult a professional for medical advice).
                  </p>
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">QR Code System</h3>
                  <p className="text-gray-700">
                    A simple, secure way for patients to share their medical profile with doctors, enhancing efficiency during consultations.
                  </p>
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-shadow duration-300 md:col-span-2 lg:col-span-1">
                  <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">Security & Privacy</h3>
                  <p className="text-gray-700">
                    We prioritize the security of your health data with end-to-end encryption, HIPAA compliance, and strict access controls to ensure your information remains private and protected.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-16">
              <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl p-8 text-white">
                <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
                <p className="text-lg leading-relaxed max-w-4xl">
                  We envision a future where healthcare is more accessible, transparent, and collaborative. By leveraging technology, Medicare Connect aims to reduce administrative burdens, improve patient engagement, and ultimately contribute to a healthier society.
                </p>
              </div>
            </section>

            <section className="text-center py-10 border-t border-gray-200">
              <blockquote className="max-w-3xl mx-auto">
                <p className="text-2xl font-light italic text-gray-700 mb-6">
                  "Connecting care, empowering lives."
                </p>
                <footer className="text-gray-600 font-medium">— The Medicare Connect Team</footer>
              </blockquote>
            </section>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AboutPage;