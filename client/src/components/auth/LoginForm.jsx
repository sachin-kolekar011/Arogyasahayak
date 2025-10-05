// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import doctorIcon from '../../assets/images/doctor-icon.avif';

// const LoginForm = ({ onSubmit, isLoading, error }) => {
//   const [formData, setFormData] = useState({
//     login: '',
//     password: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
//       <div className="bg-white/90 p-10 rounded-2xl shadow-2xl w-full max-w-md border border-blue-100 animate-fade-in">
//         <div className="flex flex-col items-center mb-6">
//           <img src={doctorIcon} alt="Medicare Connect" className="h-14 w-14 rounded-full shadow mb-2" />
//           <h2 className="text-3xl font-extrabold text-center text-blue-800 mb-1 tracking-tight">Welcome Back</h2>
//           <p className="text-center text-gray-600 text-base">Login to your Medicare Connect account</p>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label htmlFor="login" className="block text-blue-900 text-sm font-semibold mb-2">
//               login
//             </label>
//             <input
//               type="text"
//               id="login"
//               name="login"
//               value={formData.login}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
//               placeholder="Enter your email or phone no"
//               required
//               // autoComplete="email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-blue-900 text-sm font-semibold mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
//               placeholder="Enter your password"
//               required
//               autoComplete="current-password"
//             />
//           </div>
//           {error && <p className="text-red-500 text-xs italic text-center">{error}</p>}
//           <button
//             type="submit"
//             className="w-full py-3 rounded-lg bg-blue-600 text-white font-bold text-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
//             disabled={isLoading}
//           >
//             {isLoading ? 'Logging In...' : 'Login'}
//           </button>
//         </form>
//         <p className="text-center text-gray-600 text-sm mt-6">
//           Don't have an account?{' '}
//           <Link to="/register" className="text-blue-600 font-semibold hover:underline">
//             Register here
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;





import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import doctorIcon from '../../assets/images/doctor-icon.avif';

const LoginForm = ({ onSubmit, isLoading, error }) => {
  const [formData, setFormData] = useState({
    login: '', // Can be mobile number or email
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Helper function to determine if login is mobile or email
  const getLoginType = (login) => {
    const mobileRegex = /^[0-9]{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (mobileRegex.test(login)) return 'mobile';
    if (emailRegex.test(login)) return 'email';
    return 'unknown';
  };

  const getPlaceholder = () => {
    const loginType = getLoginType(formData.login);
    switch (loginType) {
      case 'mobile':
        return 'Mobile number entered';
      case 'email':
        return 'Email address entered';
      default:
        return 'Enter your mobile number or email';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
      <div className="bg-white/90 p-10 rounded-2xl shadow-2xl w-full max-w-md border border-blue-100 animate-fade-in">
        <div className="flex flex-col items-center mb-6">
          <img src={doctorIcon} alt="ArogyaSahayak" className="h-14 w-14 rounded-full shadow mb-2" />
          <h2 className="text-3xl font-extrabold text-center text-blue-800 mb-1 tracking-tight">
            Welcome to ArogyaSahayak
          </h2>
          <p className="text-center text-gray-600 text-base">
            Your Integrated Health Platform
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="login" className="block text-blue-900 text-sm font-semibold mb-2">
              Mobile Number or Email
            </label>
            <input
              type="text"
              id="login"
              name="login"
              value={formData.login}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
              placeholder={getPlaceholder()}
              required
            />
            <p className="text-xs text-gray-600 mt-1">
              Enter your registered mobile number (10 digits) or email address
            </p>
          </div>

          <div>
            <label htmlFor="password" className="block text-blue-900 text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-blue-50 text-blue-900 text-base shadow-sm transition"
              placeholder="Enter your password"
              required
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-bold text-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? 'Logging In...' : 'Login to ArogyaSahayak'}
          </button>
        </form>

        <div className="mt-6 space-y-3">
          <p className="text-center text-gray-600 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Register here
            </Link>
          </p>
          
          <div className="text-center">
            <Link 
              to="/forgot-password" 
              className="text-blue-600 text-sm font-semibold hover:underline"
            >
              Forgot your password?
            </Link>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-800 text-sm mb-2">Login Help:</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• Use your 10-digit mobile number (without country code)</li>
            <li>• Or use your registered email address</li>
            <li>• Example: 9876543210 or user@example.com</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;