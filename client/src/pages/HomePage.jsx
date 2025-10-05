// import React from 'react';
// import { Link } from 'react-router-dom';
// import doctorIcon from '../assets/images/doctor-icon.avif';
// import patientIcon from '../assets/images/patient-icon.png';
// import familyIcon from '../assets/images/family-icon.png';

// const HomePage = () => {
//   return (
//     <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col justify-between">
//       {/* Hero Section */}
//       <section className="w-full flex flex-col md:flex-row items-center justify-between px-8 py-16 gap-10">
//         <div className="flex-1 flex flex-col items-start justify-center max-w-2xl">
//           <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-blue-900 leading-tight animate-fade-in">
//             Welcome to <span className="text-blue-600">Medicare Connect</span>
//           </h1>
//           <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed animate-fade-in delay-100">
//             Your comprehensive platform for seamless healthcare management. Connect patients, doctors, and family members for better health outcomes. Secure, smart, and always accessible.
//           </p>
//           <div className="flex gap-4">
//             <Link to="/register" className="btn bg-blue-600 text-white text-lg px-8 py-3 rounded-lg shadow hover:bg-blue-700 transition">
//               Join Today
//             </Link>
//             <Link to="/about" className="btn bg-white border border-blue-600 text-blue-700 text-lg px-8 py-3 rounded-lg shadow hover:bg-blue-50 transition">
//               Learn More
//             </Link>
//           </div>
//         </div>
//         <div className="flex-1 flex items-center justify-center">
//           <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Healthcare" className="rounded-2xl shadow-2xl w-full max-w-md object-cover animate-fade-in" />
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="w-full py-12 px-4 bg-white/80 backdrop-blur-md">
//         <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-800 mb-12 animate-fade-in">Who is Medicare Connect for?</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
//           {/* Doctor Card */}
//           <div className="card flex flex-col items-center text-center animate-slide-in-left">
//             <img src={doctorIcon} alt="Doctor" className="h-24 w-24 mb-4 rounded-full shadow-lg border-4 border-blue-100 bg-white" />
//             <h3 className="text-2xl font-bold text-blue-900 mb-2">For Doctors</h3>
//             <p className="text-gray-700 mb-4">Manage patient records, track treatments, and utilize AI for informed decisions. Collaborate with families and patients for holistic care.</p>
//             <Link to="/login" className="btn bg-blue-100 text-blue-700 border border-blue-300 hover:bg-blue-200 transition">Doctor Login</Link>
//           </div>
//           {/* Patient Card */}
//           <div className="card flex flex-col items-center text-center animate-fade-in delay-200">
//             <img src={patientIcon} alt="Patient" className="h-24 w-24 mb-4 rounded-full shadow-lg border-4 border-blue-100 bg-white" />
//             <h3 className="text-2xl font-bold text-blue-900 mb-2">For Patients</h3>
//             <p className="text-gray-700 mb-4">Access your medical history, set reminders, and connect with your care team. Stay on top of your health, anytime, anywhere.</p>
//             <Link to="/login" className="btn bg-blue-100 text-blue-700 border border-blue-300 hover:bg-blue-200 transition">Patient Login</Link>
//           </div>
//           {/* Family Card */}
//           <div className="card flex flex-col items-center text-center animate-slide-in-right delay-300">
//             <img src={familyIcon} alt="Family Member" className="h-24 w-24 mb-4 rounded-full shadow-lg border-4 border-blue-100 bg-white" />
//             <h3 className="text-2xl font-bold text-blue-900 mb-2">For Family</h3>
//             <p className="text-gray-700 mb-4">Stay informed about your loved ones' health and well-being. Get notifications, reminders, and support their care journey.</p>
//             <Link to="/login" className="btn bg-blue-100 text-blue-700 border border-blue-300 hover:bg-blue-200 transition">Family Login</Link>
//           </div>
//         </div>
//       </section>

//       {/* Call to Action Section */}
//       <section className="w-full py-12 px-4 flex flex-col items-center bg-gradient-to-r from-blue-100 via-white to-blue-200 animate-fade-in delay-400">
//         <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">Ready to experience smarter healthcare?</h2>
//         <p className="text-lg text-gray-700 mb-6 max-w-2xl text-center">Sign up now and join a growing community dedicated to better health, connection, and peace of mind.</p>
//         <Link to="/register" className="btn bg-blue-600 text-white text-xl px-10 py-4 rounded-lg shadow-lg hover:bg-blue-700 transition">
//           Get Started
//         </Link>
//       </section>

//       {/* Footer */}
//       <footer className="w-full py-6 text-center text-gray-500 text-sm bg-white/70 mt-8 border-t border-blue-100 animate-fade-in delay-500">
//         &copy; {new Date().getFullYear()} Medicare Connect. All rights reserved.
//       </footer>
//     </div>
//   );
// };

// export default HomePage;


import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar'; // Import your navbar component
import Footer from '../components/common/Footer';
 // Import your footer component

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Navbar />
      
      
      {/* Hero Section */}
      <section className="w-full flex flex-col md:flex-row items-center justify-between px-4 sm:px-8 py-16 md:py-24 gap-10 max-w-7xl mx-auto">
        <div className="flex-1 flex flex-col items-start justify-center max-w-2xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-blue-900 leading-tight animate-fade-in">
            Welcome to <span className="text-blue-600">Medicare Connect</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed animate-fade-in delay-100">
            Your comprehensive platform for seamless healthcare management. Connect patients, doctors, and family members for better health outcomes. Secure, smart, and always accessible.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/register" className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-700 text-lg font-medium rounded-lg shadow-md hover:bg-blue-50 transition-all transform hover:-translate-y-0.5 hover:shadow-lg">
              Join Today
            </Link>
            <Link to="/about" className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-700 text-lg font-medium rounded-lg shadow-md hover:bg-blue-50 transition-all transform hover:-translate-y-0.5 hover:shadow-lg">
              Learn More
            </Link>
          </div>
          
          {/* Stats Section */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-md">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
              <div className="text-2xl font-bold text-blue-600">10K+</div>
              <div className="text-sm text-gray-600">Patients</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
              <div className="text-2xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-600">Doctors</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
              <div className="text-2xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
              <div className="text-2xl font-bold text-blue-600">99%</div>
              <div className="text-sm text-gray-600">Satisfaction</div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-0 right-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="relative bg-white p-1 rounded-2xl shadow-2xl transform rotate-1">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl w-full h-80 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4 text-blue-600">🏥</div>
                <p className="text-blue-800 font-medium text-lg">Medicare Connect Platform</p>
                <div className="mt-4 flex justify-center">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">Secure</div>
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm ml-2">HIPAA Compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 px-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4 animate-fade-in">
              Who is Medicare Connect for?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform connects all stakeholders in the healthcare journey for better outcomes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Doctor Card */}
            <div className="card flex flex-col items-center text-center p-8 bg-gradient-to-b from-white to-blue-50 rounded-2xl border border-blue-100 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 animate-slide-in-left">
              <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mb-4">
                <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">For Doctors</h3>
              <p className="text-gray-700 mb-6">
                Manage patient records, track treatments, and utilize AI for informed decisions. Collaborate with families and patients for holistic care.
              </p>
              <div className="mt-auto">
                <Link to="/login" className="px-6 py-2 bg-blue-100 text-blue-700 border border-blue-300 rounded-lg hover:bg-blue-200 transition-all">
                  Doctor Login
                </Link>
              </div>
            </div>
            
            {/* Patient Card */}
            <div className="card flex flex-col items-center text-center p-8 bg-gradient-to-b from-white to-blue-50 rounded-2xl border border-blue-100 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 animate-fade-in delay-200">
              <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mb-4">
                <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">For Patients</h3>
              <p className="text-gray-700 mb-6">
                Access your medical history, set reminders, and connect with your care team. Stay on top of your health, anytime, anywhere.
              </p>
              <div className="mt-auto">
                <Link to="/login" className="px-6 py-2 bg-blue-100 text-blue-700 border border-blue-300 rounded-lg hover:bg-blue-200 transition-all">
                  Patient Login
                </Link>
              </div>
            </div>
            
            {/* Family Card */}
            <div className="card flex flex-col items-center text-center p-8 bg-gradient-to-b from-white to-blue-50 rounded-2xl border border-blue-100 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 animate-slide-in-right delay-300">
              <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mb-4">
                <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">For Family</h3>
              <p className="text-gray-700 mb-6">
                Stay informed about your loved ones' health and well-being. Get notifications, reminders, and support their care journey.
              </p>
              <div className="mt-auto">
                <Link to="/login" className="px-6 py-2 bg-blue-100 text-blue-700 border border-blue-300 rounded-lg hover:bg-blue-200 transition-all">
                  Family Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="w-full py-16 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
              Our Key Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Designed to transform healthcare management for everyone
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Secure Records</h3>
              <p className="text-gray-700">HIPAA-compliant storage for all medical data</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Medication Reminders</h3>
              <p className="text-gray-700">Never miss a dose with smart notifications</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">24/7 Support</h3>
              <p className="text-gray-700">Always available for your healthcare needs</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">AI Assistant</h3>
              <p className="text-gray-700">Get insights and answers to health questions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
              What Our Users Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real experiences from our healthcare community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 relative">
              <div className="absolute top-0 left-6 -mt-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">Patient</div>
              <div className="text-lg italic text-gray-700 mb-4">
                "Medicare Connect has transformed how I manage my health. The medication reminders are a lifesaver!"
              </div>
              <div className="flex items-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                <div className="ml-4">
                  <div className="font-bold text-blue-900">Sarah Johnson</div>
                  <div className="text-sm text-gray-600">Diabetes Patient</div>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 relative">
              <div className="absolute top-0 left-6 -mt-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">Doctor</div>
              <div className="text-lg italic text-gray-700 mb-4">
                "The platform saves me hours each week. Having all patient information in one place is invaluable."
              </div>
              <div className="flex items-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                <div className="ml-4">
                  <div className="font-bold text-blue-900">Dr. Michael Chen</div>
                  <div className="text-sm text-gray-600">Cardiologist</div>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 relative">
              <div className="absolute top-0 left-6 -mt-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">Family</div>
              <div className="text-lg italic text-gray-700 mb-4">
                "As a caregiver for my elderly parents, this platform has given me peace of mind and better coordination."
              </div>
              <div className="flex items-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                <div className="ml-4">
                  <div className="font-bold text-blue-900">David Rodriguez</div>
                  <div className="text-sm text-gray-600">Family Caregiver</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to experience smarter healthcare?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Sign up now and join a growing community dedicated to better health, connection, and peace of mind.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="px-8 py-4 bg-white text-blue-700 text-xl font-bold rounded-lg shadow-lg hover:bg-blue-50 transition-all transform hover:-translate-y-0.5">
              Get Started
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-transparent border-2 border-white text-white text-xl font-bold rounded-lg shadow-lg hover:bg-white hover:text-blue-700 transition-all transform hover:-translate-y-0.5">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />

      
    </div>

    
  );
};

export default HomePage;