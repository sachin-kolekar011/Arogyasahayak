// // Backend/controllers/authController.js
// const jwt = require('jsonwebtoken');
// const userModel = require('../models/userModel'); // Now imports our custom userModel

// const JWT_SECRET = process.env.JWT_SECRET;

// // Register a new user
// const register = async (req, res) => {
//   const { username, email, password, role } = req.body;
//     console.log(req.body) ;
//   try {
//     // Basic input validation
//     if (!username || !email || !password || !role) {
//       return res.status(400).json({ message: 'Please enter all fields: username, email, password, role.' });
//     }
//     if (!['doctor', 'patient', 'family'].includes(role)) {
//       return res.status(400).json({ message: 'Invalid role specified.' });
//     }

//     // Check if user with this email or username already exists
//     const existingUserByEmail = await userModel.findByEmail(email);
//     if (existingUserByEmail) {
//       return res.status(400).json({ message: 'User with this email already exists.' });
//     }
//     // You might also want to check for username uniqueness explicitly if not handled by DB constraint
//     // const existingUserByUsername = await userModel.findByUsername(username);
//     // if (existingUserByUsername) {
//     //   return res.status(400).json({ message: 'User with this username already exists.' });
//     // }


//     // Create new user using the userModel's create function
//     const newUser = await userModel.create(username, email, password, role);

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: newUser.id, role: newUser.role }, // Use newUser.id (the generated UUID)
//       JWT_SECRET,
//       { expiresIn: '1h' }
//     );

//     res.status(201).json({
//       message: 'User registered successfully!',
//       user: newUser, // newUser already contains id, username, email, role
//       token,
//     });
//   } catch (error) {
//     console.error('Registration error:', error);
//     // More specific error handling for duplicate entries from raw SQL
//     if (error.code === 'ER_DUP_ENTRY' || error.sqlMessage?.includes('Duplicate entry')) {
//         return res.status(400).json({ message: 'A user with this username or email already exists.' });
//     }
//     res.status(500).json({ message: 'Server error during registration.', error: error.message });
//   }
// };

// // Login an existing user
// const login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Check if user exists
//     const user = await userModel.findByEmail(email);
//     if (!user) {
//       return res.status(400).json({ message: 'Invalid credentials.' });
//     }

//     // Compare passwords using the userModel's method
//     const isMatch = await userModel.matchPassword(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: 'Invalid credentials.' });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: user.id, role: user.role }, // Use user.id (the stored UUID)
//       JWT_SECRET,
//       { expiresIn: '1h' }
//     );

//     res.status(200).json({
//       message: 'Logged in successfully!',
//       user: {
//         id: user.id,
//         username: user.username,
//         email: user.email,
//         role: user.role,
//       },
//       token,
//     });
//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ message: 'Server error during login.', error: error.message });
//   }
// };

// module.exports = {
//   register,
//   login,
// };









const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const AuthModel = require('../models/authModel');

const authController = {
  login: async (req, res) => {
    try {
      const { login, password } = req.body;
      console.log("CALLED BACKEND LOGIN") ;


      console.log(login) ;
      console.log(password) ;
      if (!login || !password) {
        return res.status(400).json({
          success: false,
          message: "Mobile number/email and password are required"
        });
      }

     

      const user = await AuthModel.findUserByLogin(login);
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials"
        });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials"
        });
      }


      console.log("Login successfully");
      const token = jwt.sign(
        {
          userId: user.user_id,
          userType: user.user_type
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user.user_id,
          user_type: user.user_type,
          full_name: user.full_name,
          mobile_number: user.mobile_number,
          email: user.email
        }
      });

    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  },

  register: async (req, res) => {
    try {
      const { 
        user_type, 
        mobile_number, 
        email, 
        password, 
        full_name, 
        date_of_birth, 
        gender, 
        address, 
        village, 
        district, 
        state, 
        pincode 
      } = req.body;

      if (!mobile_number || !password || !full_name) {
        return res.status(400).json({
          success: false,
          message: "Mobile number, password, and full name are required"
        });
      }

      // Check if mobile already exists
      const mobileExists = await AuthModel.checkMobileExists(mobile_number);
      if (mobileExists) {
        return res.status(409).json({
          success: false,
          message: "Mobile number already registered"
        });
      }

      // Check if email exists (if provided)
      if (email) {
        const emailExists = await AuthModel.checkEmailExists(email);
        if (emailExists) {
          return res.status(409).json({
            success: false,
            message: "Email already registered"
          });
        }
      }

      // Hash password
      const saltRounds = 10;
      const password_hash = await bcrypt.hash(password, saltRounds);

      // Create user
      const userId = await AuthModel.createUser({
        user_type: user_type || 'patient',
        mobile_number,
        email,
        password_hash,
        full_name,
        date_of_birth,
        gender,
        address,
        village,
        district,
        state,
        pincode
      });

      // Generate token
      const token = jwt.sign(
        {
          userId: userId,
          userType: user_type || 'patient'
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.status(201).json({
        success: true,
        message: "User created successfully",
        token,
        user: {
          id: userId,
          user_type: user_type || 'patient',
          full_name,
          mobile_number,
          email
        }
      });

      

    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  },

  getMe: async (req, res) => {
    try {
      const user = await AuthModel.findUserById(req.user.user_id);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      res.json({
        success: true,
        user: {
          id: user.user_id,
          user_type: user.user_type,
          full_name: user.full_name,
          mobile_number: user.mobile_number,
          email: user.email,
          date_of_birth: user.date_of_birth,
          gender: user.gender,
          address: user.address,
          village: user.village,
          district: user.district,
          state: user.state,
          pincode: user.pincode
        }
      });
    } catch (error) {
      console.error("Get me error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  }
};

module.exports = authController;