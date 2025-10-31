// // src/components/doctor/DoctorProfile.js
// import React, { useState, useEffect } from 'react';
// import { FaUserMd, FaCalendarAlt, FaGraduationCap, FaAward, FaStar, FaMapMarkerAlt, FaEdit, FaSave } from 'react-icons/fa';
// import { MdWork, MdLocalHospital } from 'react-icons/md';
// import { BiTime } from 'react-icons/bi';

// const DoctorProfile = () => {
//   const [profile, setProfile] = useState({
//     name: "Dr. Rachna Kucheria",
//     title: "General Physician",
//     photo: null,
//     qualifications: [
//       "MD (Community Medicine) AIIMS New Delhi",
//       "MD (Family Medicine) USC California",
//       "Obesity Medicine Certification The American Board of Obesity Medicine"
//     ],
//     rating: 5.0,
//     reviews: 40,
//     experience: 30,
//     languages: ["Hindi", "English"],
//     licenseNumber: "DMC 46402",
//     videoFee: 1200,
//     clinicFee: 1500,
//     verified: true,
//     satisfactionRate: 95,
//     about: `Dr. Rachna Kucheria is a distinguished AIIMS and US-trained Family Physician, embodying the values of the traditional family doctor. She holds an MD in Community Medicine from AIIMS, an MD in Family Medicine from the University of Southern California and an MPH in Epidemiology from UCLA. She further honed her expertise with a Board Certification in Obesity Medicine from The American Board of Obesity Medicine and a Fellowship in Healthcare Leadership from UCSF.`,
//     conditions: [
//       "Obesity Management",
//       "Chronic Lifestyle Diseases - Blood Pressure, Diabetes",
//       "Covid Symptoms & Treatment",
//       "Respiratory Infections & Asthma"
//     ],
//     specializations: [
//       "Family Physician",
//       "General Physician",
//       "General Practitioner",
//       "Obesity Management"
//     ],
//     awards: ["Distinction in Physiology - 1988"],
//     education: [
//       "MBBS - G B Pant Hospital / Moulana Azad Medical College, New Delhi, 1992",
//       "MD - Community Medicine - All India Institute of Medical Sciences, New Delhi, 1997"
//     ],
//     memberships: [
//       "Indian Academy of Geriatrics",
//       "Indian Medical Association (IMA)",
//       "American Board of Family Medicine"
//     ],
//     experience: [
//       "2014 – 2016: Medical Director at Diabetacare",
//       "2012 – 2014: Senior Consultant at Max Hospital",
//       "2008 – 2016: Family Physician at Kucheria Clinic"
//     ],
//     registrations: ["46402 Delhi Medical Council, 2010"],
//     clinicLocation: {
//       address: "Kucheria Clinic, A-45, Gulmohar Park, New Delhi - 110049",
//       availableSlots: [
//         "06:00 PM", "06:20 PM", "06:40 PM", "07:00 PM"
//       ]
//     },
//     availability: {
//       monday: ["10:00 AM - 1:00 PM", "4:00 PM - 7:00 PM"],
//       tuesday: ["9:00 AM - 12:00 PM"],
//       wednesday: ["10:00 AM - 1:00 PM", "4:00 PM - 7:00 PM"],
//       thursday: ["9:00 AM - 12:00 PM"],
//       friday: ["10:00 AM - 1:00 PM", "4:00 PM - 7:00 PM"],
//       saturday: ["9:00 AM - 11:00 AM"],
//       sunday: ["Closed"]
//     }
//   });

//   const [editMode, setEditMode] = useState(false);
//   const [tempProfile, setTempProfile] = useState({...profile});

//   useEffect(() => {
//     setTempProfile({...profile});
//   }, [profile]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setTempProfile(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleQualificationChange = (index, value) => {
//     const newQualifications = [...tempProfile.qualifications];
//     newQualifications[index] = value;
//     setTempProfile(prev => ({
//       ...prev,
//       qualifications: newQualifications
//     }));
//   };

//   const addQualification = () => {
//     setTempProfile(prev => ({
//       ...prev,
//       qualifications: [...prev.qualifications, ""]
//     }));
//   };

//   const removeQualification = (index) => {
//     const newQualifications = tempProfile.qualifications.filter((_, i) => i !== index);
//     setTempProfile(prev => ({
//       ...prev,
//       qualifications: newQualifications
//     }));
//   };

//   const handleSave = () => {
//     setProfile({...tempProfile});
//     setEditMode(false);
//     // In a real app, you would make an API call to save the data
//   };

//   const handleCancel = () => {
//     setTempProfile({...profile});
//     setEditMode(false);
//   };

//   const handlePhotoChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setTempProfile(prev => ({
//           ...prev,
//           photo: e.target.result
//         }));
//       };
//       reader.readAsDataURL(e.target.files[0]);
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//         {/* Header */}
//         <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//             <div className="flex items-center mb-4 md:mb-0">
//               <div className="mr-4">
//                 {editMode ? (
//                   <div className="relative">
//                     <div className="w-32 h-32 rounded-full bg-gray-200 border-2 border-dashed flex items-center justify-center overflow-hidden">
//                       {tempProfile.photo ? (
//                         <img 
//                           src={tempProfile.photo} 
//                           alt="Profile" 
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <FaUserMd className="text-gray-400 text-4xl" />
//                       )}
//                     </div>
//                     <label className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md cursor-pointer">
//                       <input 
//                         type="file" 
//                         className="hidden" 
//                         onChange={handlePhotoChange}
//                         accept="image/*"
//                       />
//                       <FaEdit className="text-blue-500" />
//                     </label>
//                   </div>
//                 ) : (
//                   <div className="w-32 h-32 rounded-full bg-gray-200 border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
//                     {profile.photo ? (
//                       <img 
//                         src={profile.photo} 
//                         alt="Profile" 
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <FaUserMd className="text-gray-400 text-4xl" />
//                     )}
//                   </div>
//                 )}
//               </div>
              
//               <div>
//                 {editMode ? (
//                   <div className="space-y-2">
//                     <input
//                       type="text"
//                       name="name"
//                       value={tempProfile.name}
//                       onChange={handleInputChange}
//                       className="text-3xl font-bold text-gray-800 bg-gray-100 rounded px-3 py-1 w-full"
//                     />
//                     <input
//                       type="text"
//                       name="title"
//                       value={tempProfile.title}
//                       onChange={handleInputChange}
//                       className="text-xl text-blue-600 font-medium bg-gray-100 rounded px-3 py-1 w-full"
//                     />
//                   </div>
//                 ) : (
//                   <>
//                     <h1 className="text-3xl font-bold text-gray-800">{profile.name}</h1>
//                     <p className="text-xl text-blue-600 font-medium">{profile.title}</p>
//                   </>
//                 )}
                
//                 <div className="mt-2 flex items-center">
//                   <div className="flex text-yellow-400">
//                     {[...Array(5)].map((_, i) => (
//                       <FaStar key={i} className={i < Math.floor(profile.rating) ? "text-yellow-400" : "text-gray-300"} />
//                     ))}
//                   </div>
//                   <span className="ml-2 font-medium text-gray-700">{profile.rating}</span>
//                   <span className="mx-2 text-gray-400">|</span>
//                   <span className="text-gray-600">{profile.reviews} reviews</span>
//                 </div>
//               </div>
//             </div>
            
//             <div className="flex space-x-3">
//               {editMode ? (
//                 <>
//                   <button 
//                     onClick={handleSave}
//                     className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center transition duration-300"
//                   >
//                     <FaSave className="mr-2" /> Save Changes
//                   </button>
//                   <button 
//                     onClick={handleCancel}
//                     className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition duration-300"
//                   >
//                     Cancel
//                   </button>
//                 </>
//               ) : (
//                 <button 
//                   onClick={() => setEditMode(true)}
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition duration-300"
//                 >
//                   <FaEdit className="mr-2" /> Edit Profile
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
        
//         {/* Main Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
//           {/* Left Column */}
//           <div className="lg:col-span-2 space-y-8">
//             {/* Qualifications */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <div className="flex items-center mb-4">
//                 <FaGraduationCap className="text-blue-500 text-xl mr-2" />
//                 <h2 className="text-xl font-bold text-gray-800">Qualifications</h2>
//               </div>
              
//               {editMode ? (
//                 <div className="space-y-3">
//                   {tempProfile.qualifications.map((qual, index) => (
//                     <div key={index} className="flex items-start">
//                       <input
//                         type="text"
//                         value={qual}
//                         onChange={(e) => handleQualificationChange(index, e.target.value)}
//                         className="flex-grow bg-white border border-gray-300 rounded px-3 py-2"
//                       />
//                       <button 
//                         onClick={() => removeQualification(index)}
//                         className="ml-2 text-red-500 hover:text-red-700"
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   ))}
//                   <button 
//                     onClick={addQualification}
//                     className="mt-2 text-blue-500 hover:text-blue-700 flex items-center"
//                   >
//                     + Add Qualification
//                   </button>
//                 </div>
//               ) : (
//                 <ul className="space-y-2">
//                   {profile.qualifications.map((qual, index) => (
//                     <li key={index} className="flex items-start">
//                       <span className="text-blue-500 mr-2">•</span>
//                       <span className="text-gray-700">{qual}</span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
            
//             {/* About */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <div className="flex items-center mb-4">
//                 <FaUserMd className="text-blue-500 text-xl mr-2" />
//                 <h2 className="text-xl font-bold text-gray-800">About</h2>
//               </div>
              
//               {editMode ? (
//                 <textarea
//                   name="about"
//                   value={tempProfile.about}
//                   onChange={handleInputChange}
//                   rows="6"
//                   className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                 />
//               ) : (
//                 <p className="text-gray-700 whitespace-pre-line">{profile.about}</p>
//               )}
//             </div>
            
//             {/* Specializations */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <div className="flex items-center mb-4">
//                 <MdLocalHospital className="text-blue-500 text-xl mr-2" />
//                 <h2 className="text-xl font-bold text-gray-800">Specializations</h2>
//               </div>
              
//               <div className="flex flex-wrap gap-2">
//                 {editMode ? (
//                   <input
//                     type="text"
//                     name="specializations"
//                     value={tempProfile.specializations.join(", ")}
//                     onChange={(e) => {
//                       const specializations = e.target.value.split(",").map(s => s.trim());
//                       setTempProfile(prev => ({
//                         ...prev,
//                         specializations
//                       }));
//                     }}
//                     className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                   />
//                 ) : (
//                   profile.specializations.map((spec, index) => (
//                     <span 
//                       key={index} 
//                       className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
//                     >
//                       {spec}
//                     </span>
//                   ))
//                 )}
//               </div>
//             </div>
            
//             {/* Experience */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <div className="flex items-center mb-4">
//                 <MdWork className="text-blue-500 text-xl mr-2" />
//                 <h2 className="text-xl font-bold text-gray-800">Experience</h2>
//               </div>
              
//               {editMode ? (
//                 <textarea
//                   name="experience"
//                   value={tempProfile.experience.join("\n")}
//                   onChange={(e) => {
//                     const experience = e.target.value.split("\n").filter(line => line.trim() !== "");
//                     setTempProfile(prev => ({
//                       ...prev,
//                       experience
//                     }));
//                   }}
//                   rows="5"
//                   className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                 />
//               ) : (
//                 <ul className="space-y-3">
//                   {profile.experience.map((exp, index) => (
//                     <li key={index} className="flex">
//                       <span className="text-blue-500 mr-2">•</span>
//                       <span className="text-gray-700">{exp}</span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </div>
          
//           {/* Right Column */}
//           <div className="space-y-8">
//             {/* Contact Info */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <h2 className="text-xl font-bold text-gray-800 mb-4">Profile Information</h2>
              
//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-500">Experience</label>
//                   {editMode ? (
//                     <input
//                       type="number"
//                       name="experience"
//                       value={tempProfile.experienceYears}
//                       onChange={handleInputChange}
//                       className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                     />
//                   ) : (
//                     <p className="text-gray-700">{profile.experience} years</p>
//                   )}
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-500">Languages</label>
//                   {editMode ? (
//                     <input
//                       type="text"
//                       name="languages"
//                       value={tempProfile.languages.join(", ")}
//                       onChange={(e) => {
//                         const languages = e.target.value.split(",").map(lang => lang.trim());
//                         setTempProfile(prev => ({
//                           ...prev,
//                           languages
//                         }));
//                       }}
//                       className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                     />
//                   ) : (
//                     <p className="text-gray-700">{profile.languages.join(", ")}</p>
//                   )}
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-500">License Number</label>
//                   {editMode ? (
//                     <input
//                       type="text"
//                       name="licenseNumber"
//                       value={tempProfile.licenseNumber}
//                       onChange={handleInputChange}
//                       className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                     />
//                   ) : (
//                     <p className="text-gray-700">{profile.licenseNumber}</p>
//                   )}
//                 </div>
                
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-500">Video Consultation</label>
//                     {editMode ? (
//                       <input
//                         type="number"
//                         name="videoFee"
//                         value={tempProfile.videoFee}
//                         onChange={handleInputChange}
//                         className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                       />
//                     ) : (
//                       <p className="text-gray-700 font-bold">₹{profile.videoFee}</p>
//                     )}
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-500">In-Clinic Visit</label>
//                     {editMode ? (
//                       <input
//                         type="number"
//                         name="clinicFee"
//                         value={tempProfile.clinicFee}
//                         onChange={handleInputChange}
//                         className="w-full bg-white border border-gray-300 rounded px-3 py-2"
//                       />
//                     ) : (
//                       <p className="text-gray-700 font-bold">₹{profile.clinicFee}</p>
//                     )}
//                   </div>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-500">Patient Satisfaction</label>
//                   {editMode ? (
//                     <div className="flex items-center space-x-2">
//                       <input
//                         type="number"
//                         name="satisfactionRate"
//                         value={tempProfile.satisfactionRate}
//                         onChange={handleInputChange}
//                         min="0"
//                         max="100"
//                         className="w-24 bg-white border border-gray-300 rounded px-3 py-2"
//                       />
//                       <span>%</span>
//                     </div>
//                   ) : (
//                     <p className="text-gray-700">{profile.satisfactionRate}% ({profile.reviews} patients)</p>
//                   )}
//                 </div>
//               </div>
//             </div>
            
//             {/* Clinic Information */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <div className="flex items-center mb-4">
//                 <FaMapMarkerAlt className="text-blue-500 text-xl mr-2" />
//                 <h2 className="text-xl font-bold text-gray-800">Clinic Information</h2>
//               </div>
              
//               {editMode ? (
//                 <textarea
//                   name="clinicAddress"
//                   value={tempProfile.clinicLocation.address}
//                   onChange={(e) => {
//                     setTempProfile(prev => ({
//                       ...prev,
//                       clinicLocation: {
//                         ...prev.clinicLocation,
//                         address: e.target.value
//                       }
//                     }));
//                   }}
//                   rows="3"
//                   className="w-full bg-white border border-gray-300 rounded px-3 py-2 mb-4"
//                 />
//               ) : (
//                 <p className="text-gray-700 mb-4">{profile.clinicLocation.address}</p>
//               )}
              
//               <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 flex items-center justify-center text-gray-500">
//                 Clinic Location Map
//               </div>
//             </div>
            
//             {/* Availability */}
//             <div className="bg-gray-50 rounded-lg p-6">
//               <div className="flex items-center mb-4">
//                 <BiTime className="text-blue-500 text-xl mr-2" />
//                 <h2 className="text-xl font-bold text-gray-800">Weekly Availability</h2>
//               </div>
              
//               <div className="space-y-3">
//                 {Object.entries(profile.availability).map(([day, slots]) => (
//                   <div key={day} className="flex">
//                     <div className="w-24 font-medium text-gray-700 capitalize">{day}:</div>
//                     <div className="flex-1">
//                       {editMode ? (
//                         <input
//                           type="text"
//                           value={slots.join(", ")}
//                           onChange={(e) => {
//                             const newSlots = e.target.value.split(",").map(s => s.trim());
//                             setTempProfile(prev => ({
//                               ...prev,
//                               availability: {
//                                 ...prev.availability,
//                                 [day]: newSlots
//                               }
//                             }));
//                           }}
//                           className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-sm"
//                         />
//                       ) : (
//                         <span className="text-gray-600">{slots.join(", ")}</span>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoctorProfile;



// src/components/doctor/DoctorProfile.js
import React, { useState, useEffect } from 'react';
import { FaUserMd, FaCalendarAlt, FaGraduationCap, FaAward, FaStar, FaMapMarkerAlt, FaEdit, FaSave } from 'react-icons/fa';
import { MdWork, MdLocalHospital } from 'react-icons/md';
import { BiTime } from 'react-icons/bi';
import axios from 'axios';

const DoctorProfile = () => {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [tempProfile, setTempProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchDoctorProfile();
  }, []);

  const fetchDoctorProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      console.log(user);
      console.log(user.id);
      const response = await axios.get(`http://localhost:5000/api/doctorsN/user/${user.id}`);
      
      console.log(response);
      console.log(response.data.success);
      if (response.data.success) {
        console.log("Success")
        setProfile(response.data.data);
        setTempProfile(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching doctor profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQualificationChange = (index, value) => {
    const newQualifications = [...tempProfile.qualifications];
    newQualifications[index] = value;
    setTempProfile(prev => ({
      ...prev,
      qualifications: newQualifications
    }));
  };

  const addQualification = () => {
    setTempProfile(prev => ({
      ...prev,
      qualifications: [...prev.qualifications, ""]
    }));
  };

  const removeQualification = (index) => {
    const newQualifications = tempProfile.qualifications.filter((_, i) => i !== index);
    setTempProfile(prev => ({
      ...prev,
      qualifications: newQualifications
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.put(`/api/doctorsN/${profile.doctor_id}`, tempProfile, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        console.log("Response sucess msg");
        setProfile(response.data.data);
        setEditMode(false);
      }
      console.log("outside");
    } catch (error) {
      console.error('Error updating doctor profile:', error);
      alert('Error updating profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setTempProfile({...profile});
    setEditMode(false);
  };

  const handlePhotoChange = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append('photo', file);

      try {
        const token = localStorage.getItem('token');
        const response = await axios.post(`/api/doctorsN/${profile.doctor_id}/photo`, formData, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });

        if (response.data.success) {
          setTempProfile(prev => ({
            ...prev,
            photo: response.data.data.photo
          }));
        }
      } catch (error) {
        console.error('Error uploading photo:', error);
        alert('Error uploading photo. Please try again.');
      }
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  if (!profile) {
    console.log("Doctor profile");
    return <div className="flex justify-center items-center h-64">Doctor profile not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="mr-4">
                {editMode ? (
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-gray-200 border-2 border-dashed flex items-center justify-center overflow-hidden">
                      {tempProfile.photo ? (
                        <img 
                          src={tempProfile.photo} 
                          alt="Profile" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FaUserMd className="text-gray-400 text-4xl" />
                      )}
                    </div>
                    <label className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md cursor-pointer">
                      <input 
                        type="file" 
                        className="hidden" 
                        onChange={handlePhotoChange}
                        accept="image/*"
                      />
                      <FaEdit className="text-blue-500" />
                    </label>
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
                    {profile.photo ? (
                      <img 
                        src={profile.photo} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FaUserMd className="text-gray-400 text-4xl" />
                    )}
                  </div>
                )}
              </div>
              
              <div>
                {editMode ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      name="name"
                      value={tempProfile.name}
                      onChange={handleInputChange}
                      className="text-3xl font-bold text-gray-800 bg-gray-100 rounded px-3 py-1 w-full"
                    />
                    <input
                      type="text"
                      name="title"
                      value={tempProfile.title}
                      onChange={handleInputChange}
                      className="text-xl text-blue-600 font-medium bg-gray-100 rounded px-3 py-1 w-full"
                    />
                  </div>
                ) : (
                  <>
                    <h1 className="text-3xl font-bold text-gray-800">{profile.name}</h1>
                    <p className="text-xl text-blue-600 font-medium">{profile.title}</p>
                  </>
                )}
                
                <div className="mt-2 flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(profile.rating) ? "text-yellow-400" : "text-gray-300"} />
                    ))}
                  </div>
                  <span className="ml-2 font-medium text-gray-700">{profile.rating}</span>
                  <span className="mx-2 text-gray-400">|</span>
                  <span className="text-gray-600">{profile.reviews} reviews</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              {editMode ? (
                <>
                  <button 
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center transition duration-300 disabled:opacity-50"
                  >
                    <FaSave className="mr-2" /> 
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button 
                    onClick={handleCancel}
                    disabled={saving}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition duration-300 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => setEditMode(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition duration-300"
                >
                  <FaEdit className="mr-2" /> Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Qualifications */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <FaGraduationCap className="text-blue-500 text-xl mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Qualifications</h2>
              </div>
              
              {editMode ? (
                <div className="space-y-3">
                  {tempProfile.qualifications.map((qual, index) => (
                    <div key={index} className="flex items-start">
                      <input
                        type="text"
                        value={qual}
                        onChange={(e) => handleQualificationChange(index, e.target.value)}
                        className="flex-grow bg-white border border-gray-300 rounded px-3 py-2"
                      />
                      <button 
                        onClick={() => removeQualification(index)}
                        className="ml-2 text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button 
                    onClick={addQualification}
                    className="mt-2 text-blue-500 hover:text-blue-700 flex items-center"
                  >
                    + Add Qualification
                  </button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {profile.qualifications.map((qual, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      <span className="text-gray-700">{qual}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            
            {/* About */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <FaUserMd className="text-blue-500 text-xl mr-2" />
                <h2 className="text-xl font-bold text-gray-800">About</h2>
              </div>
              
              {editMode ? (
                <textarea
                  name="about"
                  value={tempProfile.about}
                  onChange={handleInputChange}
                  rows="6"
                  className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                />
              ) : (
                <p className="text-gray-700 whitespace-pre-line">{profile.about}</p>
              )}
            </div>
            
            {/* Specializations */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <MdLocalHospital className="text-blue-500 text-xl mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Specializations</h2>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {editMode ? (
                  <input
                    type="text"
                    value={tempProfile.specializations.join(", ")}
                    onChange={(e) => {
                      const specializations = e.target.value.split(",").map(s => s.trim());
                      setTempProfile(prev => ({
                        ...prev,
                        specializations
                      }));
                    }}
                    className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                  />
                ) : (
                  profile.specializations.map((spec, index) => (
                    <span 
                      key={index} 
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {spec}
                    </span>
                  ))
                )}
              </div>
            </div>
            
            {/* Experience */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <MdWork className="text-blue-500 text-xl mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Experience</h2>
              </div>
              
              {editMode ? (
                <textarea
                  value={tempProfile.experience.join("\n")}
                  onChange={(e) => {
                    const experience = e.target.value.split("\n").filter(line => line.trim() !== "");
                    setTempProfile(prev => ({
                      ...prev,
                      experience
                    }));
                  }}
                  rows="5"
                  className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                />
              ) : (
                <ul className="space-y-3">
                  {profile.experience.map((exp, index) => (
                    <li key={index} className="flex">
                      <span className="text-blue-500 mr-2">•</span>
                      <span className="text-gray-700">{exp}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Profile Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Experience</label>
                  {editMode ? (
                    <input
                      type="number"
                      name="experience_years"
                      value={tempProfile.experience_years}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                    />
                  ) : (
                    <p className="text-gray-700">{profile.experience_years} years</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Languages</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={tempProfile.languages.join(", ")}
                      onChange={(e) => {
                        const languages = e.target.value.split(",").map(lang => lang.trim());
                        setTempProfile(prev => ({
                          ...prev,
                          languages
                        }));
                      }}
                      className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                    />
                  ) : (
                    <p className="text-gray-700">{profile.languages.join(", ")}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">License Number</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="license_number"
                      value={tempProfile.license_number}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                    />
                  ) : (
                    <p className="text-gray-700">{profile.license_number}</p>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">Video Consultation</label>
                    {editMode ? (
                      <input
                        type="number"
                        name="video_fee"
                        value={tempProfile.video_fee}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                      />
                    ) : (
                      <p className="text-gray-700 font-bold">₹{profile.video_fee}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-500">In-Clinic Visit</label>
                    {editMode ? (
                      <input
                        type="number"
                        name="clinic_fee"
                        value={tempProfile.clinic_fee}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-300 rounded px-3 py-2"
                      />
                    ) : (
                      <p className="text-gray-700 font-bold">₹{profile.clinic_fee}</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Patient Satisfaction</label>
                  {editMode ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        name="satisfaction_rate"
                        value={tempProfile.satisfaction_rate}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        className="w-24 bg-white border border-gray-300 rounded px-3 py-2"
                      />
                      <span>%</span>
                    </div>
                  ) : (
                    <p className="text-gray-700">{profile.satisfaction_rate}% ({profile.reviews} patients)</p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Clinic Information */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <FaMapMarkerAlt className="text-blue-500 text-xl mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Clinic Information</h2>
              </div>
              
              {editMode ? (
                <textarea
                  name="clinic_address"
                  value={tempProfile.clinic_address}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full bg-white border border-gray-300 rounded px-3 py-2 mb-4"
                />
              ) : (
                <p className="text-gray-700 mb-4">{profile.clinic_address}</p>
              )}
              
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 flex items-center justify-center text-gray-500">
                Clinic Location Map
              </div>
            </div>
            
            {/* Availability */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <BiTime className="text-blue-500 text-xl mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Weekly Availability</h2>
              </div>
              
              <div className="space-y-3">
                {Object.entries(profile.availability).map(([day, slots]) => (
                  <div key={day} className="flex">
                    <div className="w-24 font-medium text-gray-700 capitalize">{day}:</div>
                    <div className="flex-1">
                      {editMode ? (
                        <input
                          type="text"
                          value={slots.join(", ")}
                          onChange={(e) => {
                            const newSlots = e.target.value.split(",").map(s => s.trim());
                            setTempProfile(prev => ({
                              ...prev,
                              availability: {
                                ...prev.availability,
                                [day]: newSlots
                              }
                            }));
                          }}
                          className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      ) : (
                        <span className="text-gray-600">{slots.join(", ")}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;