// src/components/patient/BookAppointment.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../common/Loader';
import DoctorProfile from './DoctorProfile';
import AppointmentRequestPage from '../../pages/patient/AppointmentRequestPage';

const BookAppointment = () => {
  const [filters, setFilters] = useState({
    city: '',
    specialty: '',
    doctorName: ''
  });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Simulated doctor data (in a real app, this would come from an API)
  const allDoctors = [
    {
      id: 'DOC001',
      name: 'Dr. Rajeev Ardey',
      photo: 'https://www.docgenie.in/assets/images/doctorspic/rajeevArdey.jpg',
      qualifications: [
        'MBBS Armed Forces Medical College, Poona University',
        'Advanced Certificate Course in Prevention and Management of Diabetes and Cardiovascular Disease World Heart Federation'
      ],
      experience: 34,
      languages: ['English', 'Hindi', 'Marathi', 'Urdu', 'Punjabi'],
      specialty: 'General Physician',
      consultationFee: 1000,
      city: 'Mumbai',
      about: 'Dr. Rajeev Ardey is a highly experienced General Physician with over 34 years of practice...',
      availability: ['Mon, Wed, Fri: 10 AM - 5 PM', 'Tue, Thu: 2 PM - 7 PM']
    },
    {
      id: 'DOC002',
      name: 'Dr. Vishwas Madhav Thakur',
      photo: 'https://www.docgenie.in/assets/images/doctorspic/rajeevArdey.jpg',
      qualifications: [
        'MBBS Poona University',
        'Master Diploma in HRM & HRD IIMM, Pune',
        'AFIH DG Factory Advise service and Labour Institute'
      ],
      experience: 31,
      languages: ['English', 'Hindi', 'Marathi'],
      specialty: 'General Physician',
      consultationFee: 1200,
      city: 'Pune',
      about: 'Dr. Vishwas Madhav Thakur has been practicing medicine for over 31 years...',
      availability: ['Mon-Fri: 9 AM - 4 PM', 'Sat: 10 AM - 2 PM']
    },
    {
      id: 'DOC003',
      name: 'Dr. Yogesh Jain',
      photo: 'https://via.placeholder.com/150',
      qualifications: [
        'MBBS AIIMS New Delhi',
        'MD AIIMS'
      ],
      experience: 30,
      languages: ['Hindi', 'English'],
      specialty: 'General Physician',
      consultationFee: 800,
      city: 'Delhi',
      about: 'Dr. Yogesh Jain is a renowned physician with extensive experience in internal medicine...',
      availability: ['Mon, Wed, Fri: 11 AM - 7 PM', 'Tue, Thu: 9 AM - 3 PM']
    }
  ];

  useEffect(() => {
    // Simulate API call to fetch doctors
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        // In a real app: const response = await api.getDoctors(filters);
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Filter doctors based on selected filters
        const filteredDoctors = allDoctors.filter(doctor => {
          return (
            (!filters.city || doctor.city.toLowerCase().includes(filters.city.toLowerCase())) &&
            (!filters.specialty || doctor.specialty.toLowerCase().includes(filters.specialty.toLowerCase())) &&
            (!filters.doctorName || doctor.name.toLowerCase().includes(filters.doctorName.toLowerCase()))
          );
        });
        
        setDoctors(filteredDoctors);
      } catch (err) {
        setError('Failed to load doctors. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleBookAppointment = (doctorId) => {
    navigate(`/patient/book-appointment-request/${doctorId}`);
  };

  const handleViewProfile = (doctorId) => {
    navigate(`/patient/doctor-profile/${doctorId}`);
    // navigate(`/patient/doctor-profile`);
    
  };

  if (loading) {
    return <Loader message="Finding doctors..." />;
  }

  if (error) {
    return <div className="text-red-500 p-4 text-center">{error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-dark mb-6">Book Appointment with a Doctor</h1>
      
      {/* Search Filters */}
      <div className="mb-8 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold text-primary mb-4">Find the Right Doctor</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              name="city"
              value={filters.city}
              onChange={handleFilterChange}
              placeholder="e.g. Mumbai"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
            <select
              name="specialty"
              value={filters.specialty}
              onChange={handleFilterChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select Specialty</option>
              <option value="General Physician">General Physician</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Pediatrician">Pediatrician</option>
              <option value="Orthopedist">Orthopedist</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Name</label>
            <input
              type="text"
              name="doctorName"
              value={filters.doctorName}
              onChange={handleFilterChange}
              placeholder="Search by name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div className="flex items-end">
            <button 
              onClick={() => setFilters({ city: '', specialty: '', doctorName: '' })}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-md transition duration-300"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>
      
      {/* Doctors List */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-dark mb-4">
          Available Doctors {filters.city ? `in ${filters.city}` : ''}
          <span className="text-gray-500 text-lg font-normal ml-2">({doctors.length} found)</span>
        </h2>
        
        {doctors.length === 0 ? (
          <div className="text-center py-10">
            <div className="text-gray-500 text-xl mb-2">No doctors found matching your criteria</div>
            <button 
              onClick={() => setFilters({ city: '', specialty: '', doctorName: '' })}
              className="text-primary hover:underline font-medium"
            >
              Clear filters to see all doctors
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {doctors.map(doctor => (
              <div key={doctor.id} className="border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-300">
                <div className="flex flex-col md:flex-row">
                  {/* Doctor Photo */}
                  <div className="md:w-1/5 flex justify-center p-6 bg-gray-50">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 flex items-center justify-center text-gray-500">
                      Doctor Photo
                    </div>
                  </div>
                  
                  {/* Doctor Details */}
                  <div className="md:w-3/5 p-6 border-t md:border-t-0 md:border-l border-gray-200">
                    <h3 className="text-xl font-bold text-dark">{doctor.name}</h3>
                    
                    <div className="mt-3 space-y-2">
                      {doctor.qualifications.map((qualification, index) => (
                        <p key={index} className="text-gray-700 text-sm">{qualification}</p>
                      ))}
                    </div>
                    
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {doctor.experience}+ years of experience
                      </span>
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        Speaks: {doctor.languages.join(', ')}
                      </span>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-900">Availability:</h4>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {doctor.availability.map((slot, index) => (
                          <span key={index} className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Section */}
                  <div className="md:w-1/5 p-6 bg-gray-50 flex flex-col justify-between">
                    <div>
                      <p className="text-2xl font-bold text-primary mb-2">₹{doctor.consultationFee}</p>
                      <p className="text-gray-600 text-sm mb-4">per consultation</p>
                    </div>
                    
                    <div className="space-y-3">
                      <button
                        onClick={() => handleViewProfile(doctor.id)}
                        className="w-full bg-white border border-primary text-primary hover:bg-primary hover:text-green py-2 px-4 rounded-md transition duration-300 font-medium"
                      >
                        View Profile
                      </button>
                      <button
                        onClick={() => handleBookAppointment(doctor.id)}
                        className="w-full bg-white border border-primary text-primary hover:bg-primary hover:text-green py-2 px-4 rounded-md transition duration-300 font-medium"
                      >
                        Book Online Appointment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;