// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import doctorIcon from '../../assets/images/doctor-icon.avif';
// import patientIcon from '../../assets/images/patient-icon.png';
// import familyIcon from '../../assets/images/family-icon1.png';

// const roleOptions = [
//   { value: 'patient', label: 'Patient', icon: patientIcon },
//   { value: 'doctor', label: 'Doctor', icon: doctorIcon },
//   { value: 'family', label: 'Family Member', icon: familyIcon },
// ];

// const RegisterForm = ({ onSubmit, isLoading, error }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     role: 'patient',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleRoleSelect = (role) => {
//     setFormData((prev) => ({ ...prev, role }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
//       <div className="bg-white/90 p-10 rounded-2xl shadow-2xl w-full max-w-lg border border-blue-100 animate-fade-in">
//         <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-2 tracking-tight">Create Your Account</h2>
//         <p className="text-center text-gray-600 mb-8 text-lg">Join Medicare Connect and experience seamless healthcare management.</p>
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label htmlFor="username" className="block text-blue-900 text-sm font-semibold mb-2">Username</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
//               placeholder="Choose a username"
//               required
//               autoComplete="username"
//             />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-blue-900 text-sm font-semibold mb-2">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
//               placeholder="Enter your email"
//               required
//               autoComplete="email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-blue-900 text-sm font-semibold mb-2">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
//               placeholder="Create a password"
//               required
//               autoComplete="new-password"
//             />
//           </div>
//           <div>
//             <label className="block text-blue-900 text-sm font-semibold mb-2">Register as:</label>
//             <div className="flex gap-4 justify-center">
//               {roleOptions.map((role) => (
//                 <button
//                   type="button"
//                   key={role.value}
//                   onClick={() => handleRoleSelect(role.value)}
//                   className={`flex flex-col items-center px-4 py-2 rounded-xl border-2 transition shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400
//                     ${formData.role === role.value ? 'border-blue-600 bg-blue-50' : 'border-blue-200 bg-white hover:bg-blue-50'}`}
//                 >
//                   <img src={role.icon} alt={role.label} className="h-10 w-10 mb-1" />
//                   <span className={`text-sm font-medium ${formData.role === role.value ? 'text-blue-700' : 'text-gray-700'}`}>{role.label}</span>
//                 </button>
//               ))}
//             </div>
//           </div>
//           {error && <p className="text-red-500 text-xs italic text-center">{error}</p>}
//           <button
//             type="submit"
//             className="w-full py-3 rounded-lg bg-blue-600 text-white font-bold text-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
//             disabled={isLoading}
//           >
//             {isLoading ? 'Registering...' : 'Register'}
//           </button>
//         </form>
//         <p className="text-center text-gray-600 text-sm mt-6">
//           Already have an account?{' '}
//           <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login here</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RegisterForm;







import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import doctorIcon from '../../assets/images/doctor-icon.avif';
import patientIcon from '../../assets/images/patient-icon.png';
import familyIcon from '../../assets/images/family-icon1.png';
// import samajSevikaIcon from '../../assets/images/samaj-sevika-icon.png'; // Add this icon
// import pharmacyIcon from '../../assets/images/pharmacy-icon.png'; // Add this icon
// import ambulanceIcon from '../../assets/images/ambulance-icon.png'; // Add this icon

import samajSevikaIcon from '../../assets/images/patient-icon.png'; // Add this icon
import pharmacyIcon from '../../assets/images/patient-icon.png'; // Add this icon
import ambulanceIcon from '../../assets/images/patient-icon.png'; // Add this icon

const roleOptions = [
  { value: 'patient', label: 'Patient', icon: patientIcon },
  { value: 'doctor', label: 'Doctor', icon: doctorIcon },
  { value: 'family_member', label: 'Family Member', icon: familyIcon },
  { value: 'samajsevika', label: 'Samaj Sevika', icon: samajSevikaIcon },
  { value: 'pharmacy', label: 'Pharmacy', icon: pharmacyIcon },
  { value: 'ambulance', label: 'Ambulance Service', icon: ambulanceIcon },
];

const RegisterForm = ({ onSubmit, isLoading, error }) => {
  const [formData, setFormData] = useState({
    user_type: 'patient',
    mobile_number: '',
    email: '',
    password: '',
    full_name: '',
    date_of_birth: '',
    gender: '',
    address: '',
    village: '',
    district: '',
    state: 'Punjab',
    pincode: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({ ...prev, user_type: role }));
  };

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep === totalSteps) {
      onSubmit(formData);
    } else {
      nextStep();
    }
  };

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-6">
      <div className="flex items-center space-x-2">
        {[...Array(totalSteps)].map((_, index) => (
          <div key={index} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                currentStep > index + 1
                  ? 'bg-green-500 text-white'
                  : currentStep === index + 1
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}
            >
              {currentStep > index + 1 ? '✓' : index + 1}
            </div>
            {index < totalSteps - 1 && (
              <div
                className={`w-12 h-1 ${
                  currentStep > index + 1 ? 'bg-green-500' : 'bg-gray-300'
                }`}
              ></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-blue-900 text-sm font-semibold mb-4 text-center">
          Select Your Role:
        </label>
        <div className="grid grid-cols-2 gap-4">
          {roleOptions.map((role) => (
            <button
              type="button"
              key={role.value}
              onClick={() => handleRoleSelect(role.value)}
              className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400
                ${
                  formData.user_type === role.value
                    ? 'border-blue-600 bg-blue-50 scale-105'
                    : 'border-blue-200 bg-white hover:bg-blue-50 hover:scale-102'
                }`}
            >
              <img src={role.icon} alt={role.label} className="h-12 w-12 mb-2 object-contain" />
              <span
                className={`text-sm font-medium text-center ${
                  formData.user_type === role.value ? 'text-blue-700' : 'text-gray-700'
                }`}
              >
                {role.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="full_name" className="block text-blue-900 text-sm font-semibold mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="full_name"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <label htmlFor="mobile_number" className="block text-blue-900 text-sm font-semibold mb-2">
            Mobile Number *
          </label>
          <input
            type="tel"
            id="mobile_number"
            name="mobile_number"
            value={formData.mobile_number}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            placeholder="Enter your mobile number"
            required
            pattern="[0-9]{10}"
            maxLength="10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-blue-900 text-sm font-semibold mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            placeholder="Enter your email (optional)"
          />
        </div>

        <div>
          <label htmlFor="date_of_birth" className="block text-blue-900 text-sm font-semibold mb-2">
            Date of Birth
          </label>
          <input
            type="date"
            id="date_of_birth"
            name="date_of_birth"
            value={formData.date_of_birth}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
          />
        </div>
      </div>

      <div>
        <label htmlFor="gender" className="block text-blue-900 text-sm font-semibold mb-2">
          Gender
        </label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <label htmlFor="address" className="block text-blue-900 text-sm font-semibold mb-2">
          Full Address *
        </label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition resize-none"
          placeholder="Enter your complete address"
          required
        ></textarea>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="village" className="block text-blue-900 text-sm font-semibold mb-2">
            Village/Town *
          </label>
          <input
            type="text"
            id="village"
            name="village"
            value={formData.village}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            placeholder="Enter your village/town"
            required
          />
        </div>

        <div>
          <label htmlFor="district" className="block text-blue-900 text-sm font-semibold mb-2">
            District *
          </label>
          <input
            type="text"
            id="district"
            name="district"
            value={formData.district}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            placeholder="Enter your district"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="state" className="block text-blue-900 text-sm font-semibold mb-2">
            State *
          </label>
          <select
            id="state"
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            required
          >
            <option value="Punjab">Punjab</option>
            <option value="Haryana">Haryana</option>
            <option value="Delhi">Delhi</option>
            <option value="Himachal Pradesh">Himachal Pradesh</option>
            <option value="Uttarakhand">Uttarakhand</option>
            <option value="Jammu and Kashmir">Jammu and Kashmir</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="pincode" className="block text-blue-900 text-sm font-semibold mb-2">
            PIN Code *
          </label>
          <input
            type="text"
            id="pincode"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
            placeholder="Enter PIN code"
            required
            pattern="[0-9]{6}"
            maxLength="6"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <label htmlFor="password" className="block text-blue-900 text-sm font-semibold mb-2">
          Create Password *
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
          placeholder="Create a strong password"
          required
          minLength="6"
        />
        <p className="text-xs text-gray-600 mt-1">
          Password must be at least 6 characters long
        </p>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-blue-800 mb-2">Registration Summary</h4>
        <div className="text-sm text-gray-700 space-y-1">
          <p><strong>Role:</strong> {roleOptions.find(r => r.value === formData.user_type)?.label}</p>
          <p><strong>Name:</strong> {formData.full_name}</p>
          <p><strong>Mobile:</strong> {formData.mobile_number}</p>
          <p><strong>Location:</strong> {formData.village}, {formData.district}, {formData.state}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
      <div className="bg-white/90 p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-blue-100 animate-fade-in">
        <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-2 tracking-tight">
          Join ArogyaSahayak
        </h2>
        <p className="text-center text-gray-600 mb-6 text-lg">
          Complete your registration in {totalSteps} simple steps
        </p>
        
        {renderStepIndicator()}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={prevStep}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                currentStep === 1
                  ? 'invisible'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              disabled={currentStep === 1}
            >
              Back
            </button>

            <button
              type="submit"
              className="px-8 py-3 rounded-lg bg-blue-600 text-white font-bold text-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading
                ? 'Registering...'
                : currentStep === totalSteps
                ? 'Complete Registration'
                : 'Continue'}
            </button>
          </div>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;