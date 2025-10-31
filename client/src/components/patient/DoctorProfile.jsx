// // src/components/patient/DoctorProfile.js
// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaVideo, FaClinicMedical, FaCheckCircle } from 'react-icons/fa';

// const DoctorProfile = () => {
//   const [activeTab, setActiveTab] = useState('about');
//   const navigate = useNavigate();
//   const { state } = useLocation();
  
//   // Doctor data - in real app this would come from API or state
//   const doctor = state?.doctor || {
//     id: 'DOC001',
//     name: 'Dr. Rachna Kucheria',
//     photo: 'https://via.placeholder.com/300',
//     title: 'General Physician',
//     qualifications: [
//       'MD (Community Medicine) AIIMS New Delhi',
//       'MD (Family Medicine) USC California',
//       'Obesity Medicine Certification The American Board of Obesity Medicine'
//     ],
//     rating: 5.0,
//     reviews: 40,
//     experience: 30,
//     languages: ['Hindi', 'English'],
//     licenseNumber: 'DMC 46402',
//     videoFee: 1200,
//     clinicFee: 1500,
//     verified: true,
//     satisfactionRate: 95,
//     about: `Dr. Rachna Kucheria is a distinguished AIIMS and US-trained Family Physician, embodying the values of the traditional family doctor. She holds an MD in Community Medicine from AIIMS, an MD in Family Medicine from the University of Southern California and an MPH in Epidemiology from UCLA. She further honed her expertise with a Board Certification in Obesity Medicine from The American Board of Obesity Medicine and a Fellowship in Healthcare Leadership from UCSF. Her multidisciplinary education has equipped her with a deep understanding of both clinical care and healthcare systems.

// Licensed to practice in both India and California, she brings over 30 years of experience across hospital, clinic, home-based and telemedicine settings. Her approach emphasizes early and accurate diagnosis, minimal yet effective medication and clear patient communication, making her one of the most trusted physicians in Delhi. She has held leadership roles at various healthcare institutions, including serving as Medical Director at South Bay Family Healthcare Center and Clinical Head for Max Healthcare’s Homecare program. Her expertise extends to healthcare quality, operations and change management, having played a pivotal role in improving clinical processes and patient outcomes in both outpatient and community healthcare settings.

// Raised in a family of doctors, Dr. Kucheria continues her legacy of compassionate healthcare, ensuring accessible, high-quality treatment for patients, including home-based care and video consultations. She is a strong advocate for telemedicine, believing that early intervention via virtual consultations can improve outcomes while reducing patient costs. With a focus on family medicine, she specializes in chronic disease management, geriatrics and mental health, recognizing the vital role primary care physicians play in addressing conditions like depression, anxiety and family stress.

// Currently, Dr. Kucheria leads Kucheria Clinic, now integrated with DocGenie Telemedicine, expanding access to high-quality digital healthcare. Her commitment to innovation in patient care extends beyond clinical practice, as she continuously works to refine healthcare delivery through evidence-based medicine, technology-driven solutions and a patient-first approach. By combining her extensive experience with a deep understanding of healthcare systems, she remains dedicated to providing personalized, accessible and effective medical care to individuals and families.`,
//     conditions: [
//       'Obesity Management',
//       'Chronic Lifestyle Diseases - Blood Pressure, Diabetes',
//       'Covid Symptoms & Treatment',
//       'Respiratory Infections & Asthma',
//       'Geriatric/Elderly-Related Problems',
//       'Mental Health Conditions like Depression, Anxiety, Panic Attacks',
//       'Diarrhea, Vomiting, Stomach Infection',
//       'Fever – Dengue, Malaria etc',
//       'Urinary Infections & Urinary Problems',
//       'Gynecological Problems like Itching, Discharge from Vagina',
//       'Joint Pains, General Aches & Pains',
//       'Skin Problems like Rashes, Itching',
//       'Cold, Upper Respiratory Infection (URI), Sinus Problems',
//       'Constipation, Bloating, Acidity, Reflux',
//       'Upper respiratory Allergies'
//     ],
//     specializations: [
//       'Family Physician',
//       'General Physician',
//       'General Practitioner',
//       'Obesity Management',
//       'Geriatric Care (or Geriatric Medicine)',
//       'Continuity of Care Specialist'
//     ],
//     awards: ['Distinction in Physiology - 1988'],
//     education: [
//       'MBBS - G B Pant Hospital / Moulana Azad Medical College, New Delhi, 1992',
//       'MD - Community Medicine - All India Institute of Medical Sciences, New Delhi, 1997',
//       'Diplomate - American Board of Family Medicine, 1998',
//       'Obesity Medicine Certification- The American Board of Obesity Medicine'
//     ],
//     memberships: [
//       'Indian Academy of Geriatrics',
//       'Indian Medical Association (IMA)',
//       'American Board of Family Medicine'
//     ],
//     experience: [
//       '2014  2016: Medical Director at Diabetacare',
//       '2012  2014: Senior Consultant at Max Hospital',
//       '2008  2016: Family Physician at Kucheria Clinic',
//       '2003  2008: Family Physician at South Bay Family Healthcare Center, Los Angeles'
//     ],
//     registrations: ['46402 Delhi Medical Council, 2010'],
//     clinicLocation: {
//       address: 'Kucheria Clinic, A-45, Gulmohar Park, New Delhi - 110049',
//       mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.837333038004!2d77.20926731508142!3d28.567521982440426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce25f0c6c0e0d%3A0x5c1b0b6c8e8b0b8c!2sGulmohar%20Park%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1629999999999!5m2!1sen!2sin',
//       availableSlots: [
//         '06:00 PM', '06:20 PM', '06:40 PM', '07:00 PM', '07:20 PM', '07:40 PM'
//       ]
//     }
//   };

//   const handleBookAppointment = (type) => {
//     navigate(`/patient/book-appointment/${doctor.id}`, { 
//       state: { 
//         doctor, 
//         appointmentType: type 
//       } 
//     });
//   };

//   const renderStars = () => {
//     return Array(5).fill(0).map((_, i) => (
//       <FaStar key={i} className={`text-${i < Math.floor(doctor.rating) ? 'yellow' : 'gray'}-400`} />
//     ));
//   };

//   const renderTabContent = () => {
//     switch(activeTab) {
//       case 'about':
//         return (
//           <div className="space-y-6">
//             <div className="prose max-w-none">
//               <p className="whitespace-pre-line text-gray-700">{doctor.about}</p>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Conditions Treated</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                 {doctor.conditions.map((condition, i) => (
//                   <div key={i} className="flex items-start">
//                     <FaCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
//                     <span className="text-gray-700">{condition}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Specializations</h3>
//               <div className="flex flex-wrap gap-2">
//                 {doctor.specializations.map((spec, i) => (
//                   <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
//                     {spec}
//                   </span>
//                 ))}
//               </div>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Awards and Recognitions</h3>
//               <ul className="list-disc list-inside text-gray-700 space-y-1">
//                 {doctor.awards.map((award, i) => (
//                   <li key={i}>{award}</li>
//                 ))}
//               </ul>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Education</h3>
//               <ul className="list-disc list-inside text-gray-700 space-y-1">
//                 {doctor.education.map((edu, i) => (
//                   <li key={i}>{edu}</li>
//                 ))}
//               </ul>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Memberships</h3>
//               <ul className="list-disc list-inside text-gray-700 space-y-1">
//                 {doctor.memberships.map((membership, i) => (
//                   <li key={i}>{membership}</li>
//                 ))}
//               </ul>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Experience</h3>
//               <ul className="list-disc list-inside text-gray-700 space-y-1">
//                 {doctor.experience.map((exp, i) => (
//                   <li key={i}>{exp}</li>
//                 ))}
//               </ul>
//             </div>
            
//             <div>
//               <h3 className="text-xl font-semibold text-dark mb-3">Registrations</h3>
//               <ul className="list-disc list-inside text-gray-700 space-y-1">
//                 {doctor.registrations.map((reg, i) => (
//                   <li key={i}>{reg}</li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         );
//       case 'clinic':
//         return (
//           <div className="space-y-6">
//             <div className="bg-white p-4 rounded-lg shadow-sm">
//               <h3 className="text-xl font-semibold text-dark mb-2">Clinic Location</h3>
//               <p className="flex items-center text-gray-700 mb-3">
//                 <FaMapMarkerAlt className="text-primary mr-2" />
//                 {doctor.clinicLocation.address}
//               </p>
              
//               <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
//                 <iframe 
//                   title="Clinic Location"
//                   src={doctor.clinicLocation.mapUrl}
//                   width="100%" 
//                   height="100%" 
//                   style={{ border: 0 }}
//                   allowFullScreen
//                   loading="lazy"
//                 ></iframe>
//               </div>
//             </div>
            
//             <div className="bg-white p-4 rounded-lg shadow-sm">
//               <h3 className="text-xl font-semibold text-dark mb-3">Available Slots</h3>
//               <div className="flex flex-wrap gap-3">
//                 {doctor.clinicLocation.availableSlots.map((slot, i) => (
//                   <button 
//                     key={i}
//                     className="px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md text-blue-800 font-medium"
//                   >
//                     {slot}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         );
//       case 'reviews':
//         return (
//           <div>
//             <h3 className="text-xl font-semibold text-dark mb-4">Patient Reviews</h3>
//             <div className="bg-white p-4 rounded-lg shadow-sm">
//               <p>Reviews will be displayed here</p>
//             </div>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       {/* Doctor Header Section */}
//       <div className="md:flex border-b border-gray-200">
//         {/* Doctor Photo */}
//         <div className="md:w-1/3 lg:w-1/4 p-6 flex justify-center items-start bg-gray-50">
//           <div className="bg-gray-200 border-2 border-dashed rounded-xl w-48 h-48 flex items-center justify-center text-gray-500">
//             Doctor Photo
//           </div>
//         </div>
        
//         {/* Doctor Info */}
//         <div className="md:w-2/3 lg:w-3/4 p-6">
//           <h1 className="text-3xl font-bold text-dark">{doctor.name}</h1>
//           <p className="text-xl text-primary font-medium mt-1">{doctor.title}</p>
          
//           <div className="mt-4 space-y-2">
//             {doctor.qualifications.map((qualification, i) => (
//               <p key={i} className="text-gray-700">{qualification}</p>
//             ))}
//           </div>
          
//           <div className="mt-4 flex flex-wrap items-center gap-4">
//             <div className="flex items-center">
//               <div className="flex text-lg">
//                 {renderStars()}
//               </div>
//               <span className="ml-2 text-gray-700 font-medium">{doctor.rating}</span>
//             </div>
            
//             <div className="flex items-center text-gray-700">
//               <span className="font-medium">{doctor.experience}+ years of experience</span>
//               <span className="mx-2">•</span>
//               <span>Speaks: {doctor.languages.join(', ')}</span>
//             </div>
//           </div>
          
//           <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="bg-gray-50 p-3 rounded-lg">
//               <p className="text-gray-600">License Number</p>
//               <p className="font-medium">{doctor.licenseNumber}</p>
//             </div>
            
//             <div className="bg-gray-50 p-3 rounded-lg">
//               <div className="flex justify-between">
//                 <div>
//                   <p className="text-gray-600">Video Consultation</p>
//                   <p className="text-xl font-bold text-primary">₹{doctor.videoFee}</p>
//                 </div>
//                 <div>
//                   <p className="text-gray-600">In-Clinic Visit</p>
//                   <p className="text-xl font-bold text-primary">₹{doctor.clinicFee}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="mt-4 flex flex-wrap items-center gap-3">
//             {doctor.verified && (
//               <span className="flex items-center text-green-600">
//                 <FaCheckCircle className="mr-1" />
//                 Medical Registration Verified
//               </span>
//             )}
//             <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
//               {doctor.satisfienceRate}% ({doctor.reviews} patients)
//             </span>
//           </div>
          
//           <div className="mt-6 flex flex-wrap gap-3">
//             <button
//               onClick={() => handleBookAppointment('video')}
//               className="flex items-center bg-primary hover:bg-primary-dark text-white py-2 px-6 rounded-md transition duration-300 font-medium"
//             >
//               <FaVideo className="mr-2" />
//               Book Video Appointment
//             </button>
//             <button
//               onClick={() => handleBookAppointment('clinic')}
//               className="flex items-center bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-md transition duration-300 font-medium"
//             >
//               <FaClinicMedical className="mr-2" />
//               Book In-Clinic Appointment
//             </button>
//           </div>
//         </div>
//       </div>
      
//       {/* Tab Navigation */}
//       <div className="border-b border-gray-200">
//         <nav className="flex space-x-8 px-6">
//           {['about', 'clinic', 'reviews', 'blog', 'videos', 'news'].map((tab) => (
//             <button
//               key={tab}
//               className={`py-4 px-1 font-medium text-sm ${
//                 activeTab === tab
//                   ? 'border-b-2 border-primary text-primary'
//                   : 'text-gray-500 hover:text-gray-700'
//               }`}
//               onClick={() => setActiveTab(tab)}
//             >
//               {tab.charAt(0).toUpperCase() + tab.slice(1)}
//             </button>
//           ))}
//         </nav>
//       </div>
      
//       {/* Tab Content */}
//       <div className="p-6">
//         {renderTabContent()}
//       </div>
//     </div>
//   );
// };

// export default DoctorProfile;




// src/components/patient/DoctorProfile.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaVideo, FaClinicMedical, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';

const DoctorProfile = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { doctorId } = useParams();

  useEffect(() => {
    fetchDoctorProfile();
  }, [doctorId]);
  //  useEffect(() => {
  //   fetchDoctorProfile();
  // }, [9]);

  const fetchDoctorProfile = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/doctorsN/${doctorId}`);
      console.log(response.data.data);
      if (response.data.success) {
        setDoctor(response.data.data);
      } else {
        console.log("Calls here");
        setError('Doctor profile not found');
      }
    } catch (error) {
      console.error('Error fetching doctor profile:', error);
      setError('Failed to load doctor profile');
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = (type) => {
    navigate(`/patient/book-appointment/${doctorId}`, { 
      state: { 
        doctor, 
        appointmentType: type 
      } 
    });
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FaStar 
        key={i} 
        className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"} 
      />
    ));
  };

  const renderTabContent = () => {
    if (!doctor) return null;

    switch(activeTab) {
      case 'about':
        return (
          <div className="space-y-6">
            <div className="prose max-w-none">
              <p className="whitespace-pre-line text-gray-700">{doctor.about}</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Conditions Treated</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {doctor.conditions && doctor.conditions.map((condition, i) => (
                  <div key={i} className="flex items-start">
                    <FaCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{condition}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                {doctor.specializations && doctor.specializations.map((spec, i) => (
                  <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Awards and Recognitions</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {doctor.awards && doctor.awards.map((award, i) => (
                  <li key={i}>{award}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Education</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {doctor.education && doctor.education.map((edu, i) => (
                  <li key={i}>{edu}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Memberships</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {doctor.memberships && doctor.memberships.map((membership, i) => (
                  <li key={i}>{membership}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Experience</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {doctor.experienceList && doctor.experienceList.map((exp, i) => (
                  <li key={i}>{exp}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Registrations</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {doctor.registrations && doctor.registrations.map((reg, i) => (
                  <li key={i}>{reg}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      case 'clinic':
        return (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Clinic Location</h3>
              <p className="flex items-center text-gray-700 mb-3">
                <FaMapMarkerAlt className="text-blue-500 mr-2" />
                {doctor.clinicLocation?.address}
              </p>
              
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                {doctor.clinicLocation?.mapUrl ? (
                  <iframe 
                    title="Clinic Location"
                    src={doctor.clinicLocation.mapUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    Map not available
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Available Slots</h3>
              <div className="flex flex-wrap gap-3">
                {doctor.clinicLocation?.availableSlots && doctor.clinicLocation.availableSlots.map((slot, i) => (
                  <button 
                    key={i}
                    className="px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md text-blue-800 font-medium"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 'reviews':
        return (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Patient Reviews</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <p>Reviews will be displayed here</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-500 text-lg">{error}</div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500 text-lg">Doctor not found</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Doctor Header Section */}
      <div className="md:flex border-b border-gray-200">
        {/* Doctor Photo */}
        <div className="md:w-1/3 lg:w-1/4 p-6 flex justify-center items-start bg-gray-50">
          <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            {doctor.photo ? (
              <img 
                src={doctor.photo} 
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-gray-500 text-center">
                <FaClinicMedical className="text-4xl mx-auto mb-2" />
                <span>Doctor Photo</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Doctor Info */}
        <div className="md:w-2/3 lg:w-3/4 p-6">
          <h1 className="text-3xl font-bold text-gray-800">{doctor.name}</h1>
          <p className="text-xl text-blue-600 font-medium mt-1">{doctor.title}</p>
          
          <div className="mt-4 space-y-2">
            {doctor.qualifications && doctor.qualifications.map((qualification, i) => (
              <p key={i} className="text-gray-700">{qualification}</p>
            ))}
          </div>
          
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center">
              <div className="flex text-lg">
                {renderStars(doctor.rating)}
              </div>
              <span className="ml-2 text-gray-700 font-medium">{doctor.rating}</span>
            </div>
            
            <div className="flex items-center text-gray-700">
              <span className="font-medium">{doctor.experience}+ years of experience</span>
              <span className="mx-2">•</span>
              <span>Speaks: {doctor.languages?.join(', ') || 'English'}</span>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-gray-600">License Number</p>
              <p className="font-medium">{doctor.licenseNumber}</p>
            </div>
            
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-600">Video Consultation</p>
                  <p className="text-xl font-bold text-blue-600">₹{doctor.videoFee}</p>
                </div>
                <div>
                  <p className="text-gray-600">In-Clinic Visit</p>
                  <p className="text-xl font-bold text-blue-600">₹{doctor.clinicFee}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {doctor.verified && (
              <span className="flex items-center text-green-600">
                <FaCheckCircle className="mr-1" />
                Medical Registration Verified
              </span>
            )}
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {doctor.satisfactionRate}% Patient Satisfaction
            </span>
          </div>
          
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => handleBookAppointment('video')}
              className="flex items-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md transition duration-300 font-medium"
            >
              <FaVideo className="mr-2" />
              Book Video Appointment
            </button>
            <button
              onClick={() => handleBookAppointment('clinic')}
              className="flex items-center bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-md transition duration-300 font-medium"
            >
              <FaClinicMedical className="mr-2" />
              Book In-Clinic Appointment
            </button>
          </div>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {['about', 'clinic', 'reviews'].map((tab) => (
            <button
              key={tab}
              className={`py-4 px-1 font-medium text-sm ${
                activeTab === tab
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Tab Content */}
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default DoctorProfile;