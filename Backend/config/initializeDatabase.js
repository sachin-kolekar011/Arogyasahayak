// const { pool } = require('./db');

// async function initializeDatabase() {
//   try {
//     const connection = await pool.getConnection();
//     console.log('🔄 Initializing ArogyaSahayak Database...');

//     // Create Users Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS users (
//         user_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_type ENUM('patient', 'doctor', 'samajsevika', 'pharmacy', 'ambulance', 'admin', 'family_member') NOT NULL,
//         mobile_number VARCHAR(15) UNIQUE NOT NULL,
//         email VARCHAR(255),
//         password_hash VARCHAR(255),
//         full_name VARCHAR(255) NOT NULL,
//         date_of_birth DATE,
//         gender ENUM('male', 'female', 'other'),
//         address TEXT,
//         village VARCHAR(100),
//         district VARCHAR(100),
//         state VARCHAR(100) DEFAULT 'Punjab',
//         pincode VARCHAR(10),
//         profile_picture_url VARCHAR(500),
//         qr_code_data TEXT,
//         is_active BOOLEAN DEFAULT TRUE,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//         INDEX idx_mobile (mobile_number),
//         INDEX idx_user_type (user_type),
//         INDEX idx_village (village)
//       )
//     `);
//     console.log('✅ Users table created');

//     // Create Doctors Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS doctors (
//         doctor_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT UNIQUE NOT NULL,
//         specialization VARCHAR(255) NOT NULL,
//         qualification TEXT,
//         license_number VARCHAR(100) UNIQUE,
//         years_of_experience INT,
//         consultation_fee DECIMAL(10,2) DEFAULT 0,
//         is_available BOOLEAN DEFAULT TRUE,
//         available_slots JSON,
//         rating DECIMAL(3,2) DEFAULT 0,
//         total_consultations INT DEFAULT 0,
//         FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//         INDEX idx_specialization (specialization),
//         INDEX idx_availability (is_available)
//       )
//     `);
//     console.log('✅ Doctors table created');

//     // Create Patients Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS patients (
//         patient_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT UNIQUE NOT NULL,
//         blood_group ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
//         emergency_contact_name VARCHAR(255),
//         emergency_contact_number VARCHAR(15),
//         known_allergies TEXT,
//         chronic_conditions TEXT,
//         height_cm DECIMAL(5,2),
//         weight_kg DECIMAL(5,2),
//         registered_by_samajsevika_id INT,
//         registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//         FOREIGN KEY (registered_by_samajsevika_id) REFERENCES users(user_id),
//         INDEX idx_blood_group (blood_group)
//       )
//     `);
//     console.log('✅ Patients table created');

//     // Create Medical Records Table
// await connection.query(`
//   CREATE TABLE IF NOT EXISTS medical_records (
//     record_id INT AUTO_INCREMENT PRIMARY KEY,
//     patient_id INT NOT NULL,
//     doctor_id INT NOT NULL,
//     record_date DATE NOT NULL,
//     diagnosis TEXT NOT NULL,
//     treatment TEXT NOT NULL,
//     medications JSON,
//     notes TEXT,
//     treatment_duration VARCHAR(255),
//     follow_up_date DATE,
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//     FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//     FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
//     INDEX idx_patient_date (patient_id, record_date),
//     INDEX idx_doctor_date (doctor_id, record_date)
//   )
// `);
// console.log('✅ Medical Records table created');

//     // Create Samaj Sevika Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS samaj_sevikas (
//         samaj_sevika_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT UNIQUE NOT NULL,
//         assigned_villages JSON,
//         total_patients_registered INT DEFAULT 0,
//         is_active BOOLEAN DEFAULT TRUE,
//         joining_date DATE,
//         FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
//       )
//     `);
//     console.log('✅ Samaj Sevika table created');

//     // Create Doctor-Patient Relationships Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS doctor_patient_relationships (
//         relationship_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         patient_id INT NOT NULL,
//         first_consultation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         last_consultation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         total_consultations INT DEFAULT 1,
//         is_active BOOLEAN DEFAULT TRUE,
//         FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         UNIQUE KEY unique_doctor_patient (doctor_id, patient_id),
//         INDEX idx_doctor_patient (doctor_id, patient_id)
//       )
//     `);
//     console.log('✅ Doctor-Patient Relationships table created');

//     // Create Appointments Table (with reason and notes)
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS appointments (
//         appointment_id INT AUTO_INCREMENT PRIMARY KEY,
//         patient_id INT NOT NULL,
//         doctor_id INT NOT NULL,
//         samaj_sevika_id INT,
//         appointment_date DATE NOT NULL,
//         appointment_time TIME NOT NULL,
//         appointment_type ENUM('video', 'audio', 'in_person', 'chat') NOT NULL,
//         status ENUM('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show') DEFAULT 'scheduled',
//         symptoms TEXT,
//         reason TEXT, -- Added reason field
//         notes TEXT, -- Added notes field
//         priority ENUM('low', 'medium', 'high', 'emergency') DEFAULT 'medium',
//         meeting_link VARCHAR(500),
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
//         FOREIGN KEY (samaj_sevika_id) REFERENCES samaj_sevikas(samaj_sevika_id),
//         INDEX idx_appointment_datetime (appointment_date, appointment_time),
//         INDEX idx_status (status)
//       )
//     `);
//     console.log('✅ Appointments table created');

//     // Create Consultations Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS consultations (
//         consultation_id INT AUTO_INCREMENT PRIMARY KEY,
//         appointment_id INT UNIQUE NOT NULL,
//         doctor_id INT NOT NULL,
//         patient_id INT NOT NULL,
//         consultation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         symptoms_described TEXT,
//         doctor_observations TEXT,
//         diagnosis TEXT,
//         follow_up_required BOOLEAN DEFAULT FALSE,
//         follow_up_date DATE,
//         consultation_notes TEXT,
//         FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE CASCADE,
//         FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         INDEX idx_consultation_date (consultation_date)
//       )
//     `);
//     console.log('✅ Consultations table created');

//     // Create Patient Precautions Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS patient_precautions (
//         precaution_id INT AUTO_INCREMENT PRIMARY KEY,
//         consultation_id INT NOT NULL,
//         doctor_id INT NOT NULL,
//         patient_id INT NOT NULL,
//         precaution_text TEXT NOT NULL,
//         priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
//         start_date DATE,
//         end_date DATE,
//         is_completed BOOLEAN DEFAULT FALSE,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (consultation_id) REFERENCES consultations(consultation_id) ON DELETE CASCADE,
//         FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         INDEX idx_patient_doctor (patient_id, doctor_id)
//       )
//     `);
//     console.log('✅ Patient Precautions table created');

//     // Create Medical Documents Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS medical_documents (
//         document_id INT AUTO_INCREMENT PRIMARY KEY,
//         patient_id INT NOT NULL,
//         uploaded_by_user_id INT NOT NULL,
//         document_type ENUM('prescription', 'lab_report', 'scan', 'xray', 'medical_certificate', 'other') NOT NULL,
//         document_name VARCHAR(255) NOT NULL,
//         document_url VARCHAR(500) NOT NULL,
//         upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         description TEXT,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         FOREIGN KEY (uploaded_by_user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//         INDEX idx_patient_documents (patient_id, document_type)
//       )
//     `);
//     console.log('✅ Medical Documents table created');

//     // Create Samajsevika Visits Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS samajsevika_visits (
//         visit_id INT AUTO_INCREMENT PRIMARY KEY,
//         samaj_sevika_id INT NOT NULL,
//         patient_id INT NOT NULL,
//         visit_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         vitals_bp VARCHAR(20),
//         vitals_heart_rate INT,
//         vitals_temperature DECIMAL(4,2),
//         vitals_blood_sugar DECIMAL(5,2),
//         symptoms_observed TEXT,
//         notes TEXT,
//         follow_up_required BOOLEAN DEFAULT FALSE,
//         sync_status ENUM('synced', 'pending') DEFAULT 'pending',
//         FOREIGN KEY (samaj_sevika_id) REFERENCES samaj_sevikas(samaj_sevika_id) ON DELETE CASCADE,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         INDEX idx_visit_date (visit_date),
//         INDEX idx_sync_status (sync_status)
//       )
//     `);
//     console.log('✅ Samajsevika Visits table created');

//     // Create Family Relationships Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS patient_family_relationships (
//         relationship_id INT AUTO_INCREMENT PRIMARY KEY,
//         patient_id INT NOT NULL,
//         family_member_user_id INT NOT NULL,
//         relationship_type ENUM('spouse', 'parent', 'child', 'sibling', 'guardian', 'other') NOT NULL,
//         can_view_medical_history BOOLEAN DEFAULT FALSE,
//         can_book_appointments BOOLEAN DEFAULT FALSE,
//         can_manage_profile BOOLEAN DEFAULT FALSE,
//         is_verified BOOLEAN DEFAULT FALSE,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         FOREIGN KEY (family_member_user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//         UNIQUE KEY unique_family_relationship (patient_id, family_member_user_id),
//         INDEX idx_family_access (family_member_user_id)
//       )
//     `);
//     console.log('✅ Family Relationships table created');

//     // Create Pharmacies Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS pharmacies (
//         pharmacy_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT UNIQUE NOT NULL,
//         pharmacy_name VARCHAR(255) NOT NULL,
//         license_number VARCHAR(100) UNIQUE,
//         owner_name VARCHAR(255),
//         is_verified BOOLEAN DEFAULT FALSE,
//         is_24x7 BOOLEAN DEFAULT FALSE,
//         delivery_available BOOLEAN DEFAULT FALSE,
//         delivery_radius_km INT DEFAULT 5,
//         rating DECIMAL(3,2) DEFAULT 0,
//         total_orders INT DEFAULT 0,
//         FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//         INDEX idx_pharmacy_verified (is_verified)
//       )
//     `);
//     console.log('✅ Pharmacies table created');

//     // Create Medicine Stock Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS medicine_stock (
//         stock_id INT AUTO_INCREMENT PRIMARY KEY,
//         pharmacy_id INT NOT NULL,
//         medicine_name VARCHAR(255) NOT NULL,
//         brand VARCHAR(255),
//         generic_name VARCHAR(255),
//         quantity INT NOT NULL,
//         price_per_unit DECIMAL(10,2) NOT NULL,
//         expiry_date DATE,
//         is_available BOOLEAN DEFAULT TRUE,
//         last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//         FOREIGN KEY (pharmacy_id) REFERENCES pharmacies(pharmacy_id) ON DELETE CASCADE,
//         INDEX idx_medicine_name (medicine_name),
//         INDEX idx_availability (is_available),
//         INDEX idx_pharmacy_stock (pharmacy_id, is_available)
//       )
//     `);
//     console.log('✅ Medicine Stock table created');

//     // Create Medicine Orders Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS medicine_orders (
//         order_id INT AUTO_INCREMENT PRIMARY KEY,
//         patient_id INT NOT NULL,
//         pharmacy_id INT NOT NULL,
//         order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         total_amount DECIMAL(10,2) NOT NULL,
//         status ENUM('pending', 'confirmed', 'preparing', 'ready', 'dispatched', 'delivered', 'cancelled') DEFAULT 'pending',
//         delivery_address TEXT,
//         delivery_type ENUM('pickup', 'home_delivery') DEFAULT 'pickup',
//         payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
//         payment_method VARCHAR(100),
//         notes TEXT,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         FOREIGN KEY (pharmacy_id) REFERENCES pharmacies(pharmacy_id) ON DELETE CASCADE,
//         INDEX idx_order_date (order_date),
//         INDEX idx_order_status (status)
//       )
//     `);
//     console.log('✅ Medicine Orders table created');

//     // Create Order Items Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS order_items (
//         order_item_id INT AUTO_INCREMENT PRIMARY KEY,
//         order_id INT NOT NULL,
//         medicine_name VARCHAR(255) NOT NULL,
//         quantity INT NOT NULL,
//         unit_price DECIMAL(10,2) NOT NULL,
//         total_price DECIMAL(10,2) NOT NULL,
//         FOREIGN KEY (order_id) REFERENCES medicine_orders(order_id) ON DELETE CASCADE,
//         INDEX idx_order_items (order_id)
//       )
//     `);
//     console.log('✅ Order Items table created');

//     // Create Ambulance Services Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS ambulance_services (
//         ambulance_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT UNIQUE NOT NULL,
//         driver_name VARCHAR(255) NOT NULL,
//         vehicle_number VARCHAR(50) UNIQUE NOT NULL,
//         vehicle_type ENUM('basic', 'advanced', 'mobile_icu') DEFAULT 'basic',
//         is_available BOOLEAN DEFAULT TRUE,
//         current_location_lat DECIMAL(10,8),
//         current_location_lng DECIMAL(11,8),
//         base_location VARCHAR(255),
//         contact_number VARCHAR(15),
//         is_verified BOOLEAN DEFAULT FALSE,
//         rating DECIMAL(3,2) DEFAULT 0,
//         total_emergencies_handled INT DEFAULT 0,
//         FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
//         INDEX idx_ambulance_availability (is_available),
//         INDEX idx_vehicle_type (vehicle_type)
//       )
//     `);
//     console.log('✅ Ambulance Services table created');

//     // Create Emergency Requests Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS emergency_requests (
//         emergency_id INT AUTO_INCREMENT PRIMARY KEY,
//         patient_id INT NOT NULL,
//         ambulance_id INT,
//         emergency_type ENUM('accident', 'heart_attack', 'stroke', 'pregnancy', 'other') DEFAULT 'other',
//         status ENUM('requested', 'dispatched', 'arrived', 'transporting', 'completed', 'cancelled') DEFAULT 'requested',
//         patient_location_lat DECIMAL(10,8),
//         patient_location_lng DECIMAL(11,8),
//         patient_address TEXT,
//         hospital_location_lat DECIMAL(10,8),
//         hospital_location_lng DECIMAL(11,8),
//         hospital_name VARCHAR(255),
//         requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         dispatched_at TIMESTAMP NULL,
//         arrived_at TIMESTAMP NULL,
//         completed_at TIMESTAMP NULL,
//         estimated_arrival_time INT, -- in minutes
//         notes TEXT,
//         FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
//         FOREIGN KEY (ambulance_id) REFERENCES ambulance_services(ambulance_id) ON DELETE SET NULL,
//         INDEX idx_emergency_status (status),
//         INDEX idx_emergency_date (requested_at)
//       )
//     `);
//     console.log('✅ Emergency Requests table created');

//     // Create Video Sessions Table
//     await connection.query(`
//       CREATE TABLE IF NOT EXISTS video_sessions (
//         session_id INT AUTO_INCREMENT PRIMARY KEY,
//         appointment_id INT NOT NULL,
//         session_token VARCHAR(500) NOT NULL,
//         room_id VARCHAR(100) NOT NULL,
//         doctor_joined BOOLEAN DEFAULT FALSE,
//         patient_joined BOOLEAN DEFAULT FALSE,
//         session_started_at TIMESTAMP NULL,
//         session_ended_at TIMESTAMP NULL,
//         duration_minutes INT DEFAULT 0,
//         recording_url VARCHAR(500),
//         session_status ENUM('scheduled', 'active', 'ended', 'cancelled') DEFAULT 'scheduled',
//         FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE CASCADE,
//         INDEX idx_session_status (session_status),
//         INDEX idx_room_id (room_id)
//       )
//     `);
//     console.log('✅ Video Sessions table created');

//     // Create default admin user
//     await createDefaultAdmin(connection);


//     // For doctor profile flow and its new dbs 
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctorsN (
//         doctor_id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT UNIQUE NOT NULL,
//         name VARCHAR(255) NOT NULL,
//         title VARCHAR(255),
//         photo TEXT,
//         rating DECIMAL(3,2) DEFAULT 0.0,
//         reviews INT DEFAULT 0,
//         experience_years INT DEFAULT 0,
//         languages JSON,
//         license_number VARCHAR(100) UNIQUE,
//         video_fee DECIMAL(10,2) DEFAULT 0,
//         clinic_fee DECIMAL(10,2) DEFAULT 0,
//         verified BOOLEAN DEFAULT FALSE,
//         satisfaction_rate INT DEFAULT 0,
//         about TEXT,
//         clinic_address TEXT,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//         INDEX idx_doctor_user (user_id),
//         INDEX idx_doctor_verified (verified)
//       )
//     `);
//     console.log('✅ Doctors table created');

//     // Create doctor_qualifications table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_qualifications (
//         qualification_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         qualification_text TEXT NOT NULL,
//         display_order INT DEFAULT 0,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_qualifications (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor qualifications table created');

//     // Create doctor_specializations table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_specializations (
//         specialization_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         specialization_name VARCHAR(255) NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_specializations (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor specializations table created');

//     // Create doctor_conditions table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_conditions (
//         condition_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         condition_name VARCHAR(255) NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_conditions (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor conditions table created');

//     // Create doctor_education table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_education (
//         education_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         education_text TEXT NOT NULL,
//         display_order INT DEFAULT 0,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_education (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor education table created');

//     // Create doctor_experience table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_experience (
//         experience_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         experience_text TEXT NOT NULL,
//         display_order INT DEFAULT 0,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_experience (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor experience table created');

//     // Create doctor_awards table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_awards (
//         award_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         award_text TEXT NOT NULL,
//         display_order INT DEFAULT 0,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_awards (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor awards table created');

//     // Create doctor_memberships table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_memberships (
//         membership_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         membership_name VARCHAR(255) NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_memberships (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor memberships table created');

//     // Create doctor_availability table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_availability (
//         availability_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         day_of_week ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday') NOT NULL,
//         time_slots JSON,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         UNIQUE KEY unique_doctor_day (doctor_id, day_of_week),
//         INDEX idx_doctor_availability (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor availability table created');

//     // Create doctor_registrations table
//     await pool.execute(`
//       CREATE TABLE IF NOT EXISTS doctor_registrations (
//         registration_id INT AUTO_INCREMENT PRIMARY KEY,
//         doctor_id INT NOT NULL,
//         registration_text TEXT NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (doctor_id) REFERENCES doctorsN(doctor_id) ON DELETE CASCADE,
//         INDEX idx_doctor_registrations (doctor_id)
//       )
//     `);
//     console.log('✅ Doctor registrations table created');

//     console.log('🎉 All database tables initialized successfully');

//     connection.release();
//     console.log('🎉 Database initialization completed successfully!');
    
//   } catch (error) {
//     console.error('❌ Database initialization failed:', error);
//     throw error;
//   }
// }

// async function createDefaultAdmin(connection) {
//   try {
//     // Check if admin already exists
//     const [existingAdmin] = await connection.query(
//       'SELECT user_id FROM users WHERE user_type = "admin" AND mobile_number = ?',
//       ['9999999999']
//     );

//     if (existingAdmin.length === 0) {
//       // Create default admin
//       const [result] = await connection.query(
//         `INSERT INTO users (user_type, mobile_number, email, password_hash, full_name, is_active) 
//          VALUES ('admin', '9999999999', 'admin@arogyasahayak.com', '$2b$10$defaultpasswordhash', 'System Administrator', TRUE)`
//       );
//       console.log('✅ Default admin user created');
//     } else {
//       console.log('ℹ️  Default admin user already exists');
//     }
//   } catch (error) {
//     console.error('⚠️  Could not create default admin:', error.message);
//   }
// }

// module.exports = { initializeDatabase };












const { pool } = require('./db');

async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    console.log('🔄 Initializing ArogyaSahayak Database...');

    // Create Users Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        user_type ENUM('patient', 'doctor', 'samajsevika', 'pharmacy', 'ambulance', 'admin', 'family_member') NOT NULL,
        mobile_number VARCHAR(15) UNIQUE NOT NULL,
        email VARCHAR(255),
        password_hash VARCHAR(255),
        full_name VARCHAR(255) NOT NULL,
        date_of_birth DATE,
        gender ENUM('male', 'female', 'other'),
        address TEXT,
        village VARCHAR(100),
        district VARCHAR(100),
        state VARCHAR(100) DEFAULT 'Punjab',
        pincode VARCHAR(10),
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Users table created');

    // Create Doctors Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS doctors (
        doctor_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        specialization VARCHAR(255),
        qualification TEXT,
        license_number VARCHAR(100),
        years_of_experience INT,
        consultation_fee DECIMAL(10,2) DEFAULT 0,
        is_available BOOLEAN DEFAULT TRUE,
        rating DECIMAL(3,2) DEFAULT 0
      )
    `);
    console.log('✅ Doctors table created');

    // Create Patients Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS patients (
        patient_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        blood_group ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
        emergency_contact_name VARCHAR(255),
        emergency_contact_number VARCHAR(15),
        known_allergies TEXT,
        chronic_conditions TEXT,
        height_cm DECIMAL(5,2),
        weight_kg DECIMAL(5,2),
        registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Patients table created');

    // Create Medical Records Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS medical_records (
        record_id INT AUTO_INCREMENT PRIMARY KEY,
        patient_id INT NOT NULL,
        doctor_id INT NOT NULL,
        record_date DATE NOT NULL,
        diagnosis TEXT,
        treatment TEXT,
        medications TEXT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Medical Records table created');

    // Create Appointments Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        appointment_id INT AUTO_INCREMENT PRIMARY KEY,
        patient_id INT NOT NULL,
        doctor_id INT NOT NULL,
        appointment_date DATE NOT NULL,
        appointment_time TIME NOT NULL,
        appointment_type ENUM('video', 'audio', 'in_person', 'chat') NOT NULL,
        status ENUM('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show') DEFAULT 'scheduled',
        symptoms TEXT,
        reason TEXT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Appointments table created');

    // Create Pharmacies Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS pharmacies (
        pharmacy_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        pharmacy_name VARCHAR(255) NOT NULL,
        license_number VARCHAR(100),
        owner_name VARCHAR(255),
        is_verified BOOLEAN DEFAULT FALSE,
        delivery_available BOOLEAN DEFAULT FALSE
      )
    `);
    console.log('✅ Pharmacies table created');

    // Create Medicine Orders Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS medicine_orders (
        order_id INT AUTO_INCREMENT PRIMARY KEY,
        patient_id INT NOT NULL,
        pharmacy_id INT NOT NULL,
        order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        total_amount DECIMAL(10,2) NOT NULL,
        status ENUM('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled') DEFAULT 'pending',
        delivery_address TEXT,
        payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending'
      )
    `);
    console.log('✅ Medicine Orders table created');

    // Create Ambulance Services Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS ambulance_services (
        ambulance_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        driver_name VARCHAR(255) NOT NULL,
        vehicle_number VARCHAR(50) NOT NULL,
        vehicle_type ENUM('basic', 'advanced', 'mobile_icu') DEFAULT 'basic',
        is_available BOOLEAN DEFAULT TRUE,
        contact_number VARCHAR(15)
      )
    `);
    console.log('✅ Ambulance Services table created');

    // Create Emergency Requests Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS emergency_requests (
        emergency_id INT AUTO_INCREMENT PRIMARY KEY,
        patient_id INT NOT NULL,
        ambulance_id INT,
        emergency_type ENUM('accident', 'heart_attack', 'stroke', 'pregnancy', 'other') DEFAULT 'other',
        status ENUM('requested', 'dispatched', 'arrived', 'transporting', 'completed', 'cancelled') DEFAULT 'requested',
        patient_address TEXT,
        hospital_name VARCHAR(255),
        requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Emergency Requests table created');

    // Create default admin user
    await createDefaultAdmin(connection);

    console.log('🎉 All database tables initialized successfully');
    connection.release();
    console.log('🎉 Database initialization completed successfully!');
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
}

async function createDefaultAdmin(connection) {
  try {
    // Check if admin already exists
    const [existingAdmin] = await connection.query(
      'SELECT user_id FROM users WHERE user_type = "admin" AND mobile_number = ?',
      ['9999999999']
    );

    if (existingAdmin.length === 0) {
      // Create default admin
      await connection.query(
        `INSERT INTO users (user_type, mobile_number, email, password_hash, full_name, is_active) 
         VALUES ('admin', '9999999999', 'admin@arogyasahayak.com', '$2b$10$defaultpasswordhash', 'System Administrator', TRUE)`
      );
      console.log('✅ Default admin user created');
    } else {
      console.log('ℹ️  Default admin user already exists');
    }
  } catch (error) {
    console.error('⚠️  Could not create default admin:', error.message);
  }
}

module.exports = { initializeDatabase };