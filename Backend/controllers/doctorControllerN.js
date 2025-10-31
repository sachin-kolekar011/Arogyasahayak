const DoctorModel = require('../models/doctorModelN');

const doctorControllerN = {
  // Create doctor profile
  createDoctor: async (req, res) => {
    try {
      const {
        user_id,
        name,
        title,
        photo,
        rating,
        reviews,
        experience_years,
        languages,
        license_number,
        video_fee,
        clinic_fee,
        verified,
        satisfaction_rate,
        about,
        clinic_address,
        qualifications,
        specializations,
        conditions,
        education,
        experience,
        awards,
        memberships,
        availability,
        registrations
      } = req.body;

      // Validate required fields
      if (!user_id || !name || !license_number) {
        return res.status(400).json({
          success: false,
          message: 'User ID, name, and license number are required'
        });
      }

      // Check if doctor profile already exists for this user
      const existingDoctor = await DoctorModel.findByUserId(user_id);
      if (existingDoctor) {
        return res.status(409).json({
          success: false,
          message: 'Doctor profile already exists for this user'
        });
      }

      // Create doctor profile
      const result = await DoctorModel.create({
        user_id,
        name,
        title,
        photo,
        rating,
        reviews,
        experience_years,
        languages,
        license_number,
        video_fee,
        clinic_fee,
        verified,
        satisfaction_rate,
        about,
        clinic_address
      });

      const doctorId = result.insertId;

      // Insert all related data
      await Promise.all([
        DoctorModel.updateQualifications(doctorId, qualifications || []),
        DoctorModel.updateSpecializations(doctorId, specializations || []),
        DoctorModel.updateConditions(doctorId, conditions || []),
        DoctorModel.updateEducation(doctorId, education || []),
        DoctorModel.updateExperience(doctorId, experience || []),
        DoctorModel.updateAwards(doctorId, awards || []),
        DoctorModel.updateMemberships(doctorId, memberships || []),
        DoctorModel.updateAvailability(doctorId, availability || {}),
        DoctorModel.updateRegistrations(doctorId, registrations || [])
      ]);

      res.status(201).json({
        success: true,
        message: 'Doctor profile created successfully',
        doctorId: doctorId
      });
    } catch (error) {
      console.error('Doctor creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get doctor profile by user ID (for doctor's own view)
  getDoctorProfile: async (req, res) => {
    console.log("Inside the getting doctor profile page");
    try {
      const { userId } = req.params;
      console.log(userId);
      console.log("Getting doctor profile");
      const doctor = await DoctorModel.getFullProfileByUserId(3);
      console.log(doctor);
      
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor profile not found'
        });
      }
      
      res.json({
        success: true,
        data: doctor
      });
    } catch (error) {
      console.error('Get doctor profile error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get doctor profile by ID (for patient view)
  getDoctorProfileForPatient: async (req, res) => {
    try {
      const { doctorId } = req.params;
      
      const doctor = await DoctorModel.getProfileForPatient(doctorId);
      
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor profile not found'
        });
      }
      
      res.json({
        success: true,
        data: doctor
      });
    } catch (error) {
      console.error('Get doctor profile for patient error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update doctor profile
  updateDoctor: async (req, res) => {
    try {
      const { doctorId } = req.params;
      const updateData = req.body;
      console.log(updateData);
      console.log(doctorId);
      
      // Validate required fields for update
      if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No update data provided'
        });
      }

      // Check if doctor exists
      const existingDoctor = await DoctorModel.findById(doctorId);
      if (!existingDoctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found'
        });
      }

      // Update basic doctor info
      const basicFields = [
        'name', 'title', 'photo', 'rating', 'reviews', 'experience_years',
        'languages', 'license_number', 'video_fee', 'clinic_fee', 'verified',
        'satisfaction_rate', 'about', 'clinic_address'
      ];

      const basicUpdateData = {};
      Object.keys(updateData).forEach(key => {
        if (basicFields.includes(key)) {
          basicUpdateData[key] = updateData[key];
        }
      });

      if (Object.keys(basicUpdateData).length > 0) {
        await DoctorModel.update(doctorId, basicUpdateData);
      }

      // Update related data if provided
      const updatePromises = [];
      
      if (updateData.qualifications) {
        updatePromises.push(DoctorModel.updateQualifications(doctorId, updateData.qualifications));
      }
      if (updateData.specializations) {
        updatePromises.push(DoctorModel.updateSpecializations(doctorId, updateData.specializations));
      }
      if (updateData.conditions) {
        updatePromises.push(DoctorModel.updateConditions(doctorId, updateData.conditions));
      }
      if (updateData.education) {
        updatePromises.push(DoctorModel.updateEducation(doctorId, updateData.education));
      }
      if (updateData.experience) {
        updatePromises.push(DoctorModel.updateExperience(doctorId, updateData.experience));
      }
      if (updateData.awards) {
        updatePromises.push(DoctorModel.updateAwards(doctorId, updateData.awards));
      }
      if (updateData.memberships) {
        updatePromises.push(DoctorModel.updateMemberships(doctorId, updateData.memberships));
      }
      if (updateData.availability) {
        updatePromises.push(DoctorModel.updateAvailability(doctorId, updateData.availability));
      }
      if (updateData.registrations) {
        updatePromises.push(DoctorModel.updateRegistrations(doctorId, updateData.registrations));
      }

      await Promise.all(updatePromises);

      const updatedDoctor = await DoctorModel.getFullProfileByUserId(existingDoctor.user_id);

      res.json({
        success: true,
        message: 'Doctor profile updated successfully',
        data: updatedDoctor
      });
    } catch (error) {
      console.error('Update doctor error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all doctors (for patient search/browsing)
  getAllDoctors: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.specialization) filters.specialization = req.query.specialization;
      if (req.query.experience_min) filters.experience_min = parseInt(req.query.experience_min);
      if (req.query.verified !== undefined) filters.verified = req.query.verified === 'true';
      
      const doctors = await DoctorModel.findAll(filters);
      
      res.json({
        success: true,
        count: doctors.length,
        data: doctors
      });
    } catch (error) {
      console.error('Get all doctors error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Search doctors
  searchDoctors: async (req, res) => {
    try {
      const { name, specialization, location } = req.query;

      let query = `
        SELECT d.doctor_id, d.name, d.title, d.photo, d.rating, d.reviews, 
               d.experience_years, d.languages, d.video_fee, d.clinic_fee,
               d.verified, d.satisfaction_rate, d.clinic_address
        FROM doctors d
        WHERE 1=1
      `;
      const values = [];

      if (name) {
        query += ' AND d.name LIKE ?';
        values.push(`%${name}%`);
      }

      if (specialization) {
        query += ` AND d.doctor_id IN (
          SELECT doctor_id FROM doctor_specializations 
          WHERE specialization_name LIKE ?
        )`;
        values.push(`%${specialization}%`);
      }

      if (location) {
        query += ' AND d.clinic_address LIKE ?';
        values.push(`%${location}%`);
      }

      query += ' ORDER BY d.rating DESC, d.reviews DESC';

      const [doctors] = await pool.execute(query, values);

      const formattedDoctors = doctors.map(doctor => ({
        ...doctor,
        languages: JSON.parse(doctor.languages || '[]')
      }));

      res.json({
        success: true,
        count: formattedDoctors.length,
        data: formattedDoctors
      });
    } catch (error) {
      console.error('Search doctors error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Upload doctor photo
  uploadPhoto: async (req, res) => {
    try {
      const { doctorId } = req.params;
      
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });
      }

      const photoPath = `/uploads/doctors/${req.file.filename}`;
      
      await DoctorModel.update(doctorId, { photo: photoPath });

      res.json({
        success: true,
        message: 'Photo uploaded successfully',
        data: { photo: photoPath }
      });
    } catch (error) {
      console.error('Upload photo error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

module.exports = doctorControllerN;