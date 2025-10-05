// // Backend/server.js
// require('dotenv').config(); // Load environment variables from .env file
// const express = require('express');
// const cors = require('cors'); // For handling Cross-Origin Resource Sharing
// const { connectDB } = require('./config/db'); // Import connectDB function
// const app = express();
// const PORT = process.env.PORT || 5000;





// // Function to get a connection from the pool



// // Connect to Database
// connectDB(); // Call the async function to establish connection pool

// // Middleware
// app.use(express.json()); // Body parser for JSON requests
// app.use(cors()); // Enable CORS for all origins (adjust in production)

// // Import routes
// const authRoutes = require('./routes/authRoutes');
// const medicalRecordRoutes = require('./routes/medicalRecordRoutes');
// const appointmentRoutes = require('./routes/appointmentRoutes');

// // const medicalRecordController = require('../controllers/medicalRecordController');
// // Basic test route
// app.get('/', (req, res) => {
//   res.send('Medicare Connect Backend API is running!');
// });

// // Use API routes
// app.use('/api/auth', authRoutes);
// app.use('/api/medical-records', medicalRecordRoutes);



// app.use('/api/appointments', appointmentRoutes);

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
//   console.log(`Access at: http://localhost:${PORT}`);
// });





const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initializeDatabase } = require('./config/initializeDatabase');
const { testConnection } = require('./config/db')

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));



// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const consultationRoutes = require('./routes/consultationRoutes');
const pharmacyRoutes = require('./routes/pharmacyRoutes');
const ambulanceRoutes = require('./routes/ambulanceRoutes');
const samajSevikaRoutes = require('./routes/samajSevikaRoutes');
const adminRoutes = require('./routes/adminRoutes');
const medicalRecordRoutes = require('./routes/medicalRecordRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/consultations', consultationRoutes);
app.use('/api/pharmacy', pharmacyRoutes);
app.use('/api/ambulance', ambulanceRoutes);
app.use('/api/samaj-sevika', samajSevikaRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/medical-records', medicalRecordRoutes);



const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
const doctors = require('./routes/doctor')
app.use('/api/doctorsN', doctors);
// Routes will be added here
app.get('/', (req, res) => {
  res.json({ 
    message: 'ArogyaSahayak API Server',
    status: 'Running',
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/health', async (req, res) => {
  const dbStatus = await testConnection();
  res.json({
    status: 'OK',
    database: dbStatus ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// Initialize database and start server
async function startServer() {
  try {
    // Test database connection first
    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.error('❌ Cannot start server without database connection');
      process.exit(1);
    }

    // Initialize database tables
    await initializeDatabase();

    // Start server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 ArogyaSahayak server running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}





startServer();


module.exports = app;
