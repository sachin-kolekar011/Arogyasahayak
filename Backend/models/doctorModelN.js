const { pool } = require('../config/db');

const DoctorModelN = {
  // Create doctor profile
  create: async (doctorData) => {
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
      clinic_address
    } = doctorData;

    const [result] = await pool.execute(
      `INSERT INTO doctorsN 
      (user_id, name, title, photo, rating, reviews, experience_years, languages, 
       license_number, video_fee, clinic_fee, verified, satisfaction_rate, about, clinic_address) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        name,
        title,
        photo,
        rating || 0.0,
        reviews || 0,
        experience_years || 0,
        JSON.stringify(languages || []),
        license_number,
        video_fee || 0,
        clinic_fee || 0,
        verified || false,
        satisfaction_rate || 0,
        about,
        clinic_address
      ]
    );
    return result;
  },

  // Find doctor by user ID
  findByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT * FROM doctorsN WHERE user_id = ?`,
      [userId]
    );
    return rows[0];
  },

  // Find doctor by ID
  findById: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT * FROM doctorsN WHERE doctor_id = ?`,
      [doctorId]
    );
    return rows[0];
  },

  // Get doctor profile with all related data
  getFullProfileByUserId: async (userId) => {
    const [doctorRows] = await pool.execute(
      `SELECT * FROM doctorsN WHERE user_id = ?`,
      [userId]
    );

    if (!doctorRows[0]) return null;

    const doctor = doctorRows[0];
    const doctorId = doctor.doctor_id;

    // Get all related data
    const [
      qualifications,
      specializations,
      conditions,
      education,
      experience,
      awards,
      memberships,
      availability,
      registrations
    ] = await Promise.all([
      DoctorModelN.getQualifications(doctorId),
      DoctorModelN.getSpecializations(doctorId),
      DoctorModelN.getConditions(doctorId),
      DoctorModelN.getEducation(doctorId),
      DoctorModelN.getExperience(doctorId),
      DoctorModelN.getAwards(doctorId),
      DoctorModelN.getMemberships(doctorId),
      DoctorModelN.getAvailability(doctorId),
      DoctorModelN.getRegistrations(doctorId)
    ]);

    return {

      ...doctor,
    //   languages: JSON.parse(doctor.languages || '[]'),
    languages: Array.isArray(doctor.languages)
  ? doctor.languages
  : (doctor.languages || '[]').startsWith('[')
    ? JSON.parse(doctor.languages)
    : (doctor.languages || '').split(',').map(lang => lang.trim()),
      qualifications: qualifications.map(q => q.qualification_text),
      specializations: specializations.map(s => s.specialization_name),
      conditions: conditions.map(c => c.condition_name),
      education: education.map(e => e.education_text),
      experience: experience.map(e => e.experience_text),
      awards: awards.map(a => a.award_text),
      memberships: memberships.map(m => m.membership_name),
      availability: availability.reduce((acc, curr) => {
        // acc[curr.day_of_week] = JSON.parse(curr.time_slots || '[]');
        acc[curr.day_of_week] = typeof curr.time_slots === 'string'
  ? (curr.time_slots.trim().startsWith('[')
      ? JSON.parse(curr.time_slots)
      : curr.time_slots.split(',').map(slot => slot.trim()))
  : Array.isArray(curr.time_slots)
    ? curr.time_slots
    : [];

    // console.log('time_slots type:', typeof curr.time_slots, curr.time_slots);
        return acc;
      }, {}),
      registrations: registrations.map(r => r.registration_text),
      clinicLocation: {
        address: doctor.clinic_address,
        availableSlots: [] // This would come from availability table
      }
    };
  },

  // Get doctor profile for patient view
  getProfileForPatient: async (doctorId) => {
    const [doctorRows] = await pool.execute(
      `SELECT * FROM doctorsN WHERE doctor_id = ?`,
      [doctorId]
    );

    if (!doctorRows[0]) return null;

    const doctor = doctorRows[0];
    const [
      qualifications,
      specializations,
      conditions,
      education,
      experience,
      awards,
      memberships,
      availability,
      registrations
    ] = await Promise.all([
      DoctorModelN.getQualifications(doctorId),
      DoctorModelN.getSpecializations(doctorId),
      DoctorModelN.getConditions(doctorId),
      DoctorModelN.getEducation(doctorId),
      DoctorModelN.getExperience(doctorId),
      DoctorModelN.getAwards(doctorId),
      DoctorModelN.getMemberships(doctorId),
      DoctorModelN.getAvailability(doctorId),
      DoctorModelN.getRegistrations(doctorId)
    ]);

    return {
      id: doctor.doctor_id,
      name: doctor.name,
      photo: doctor.photo,
      title: doctor.title,
      qualifications: qualifications.map(q => q.qualification_text),
      rating: parseFloat(doctor.rating),
      reviews: doctor.reviews,
      experience: doctor.experience_years,
      languages: JSON.parse(doctor.languages || '[]'),
      licenseNumber: doctor.license_number,
      videoFee: parseFloat(doctor.video_fee),
      clinicFee: parseFloat(doctor.clinic_fee),
      verified: doctor.verified,
      satisfactionRate: doctor.satisfaction_rate,
      about: doctor.about,
      conditions: conditions.map(c => c.condition_name),
      specializations: specializations.map(s => s.specialization_name),
      awards: awards.map(a => a.award_text),
      education: education.map(e => e.education_text),
      memberships: memberships.map(m => m.membership_name),
      experienceList: experience.map(e => e.experience_text),
      registrations: registrations.map(r => r.registration_text),
      clinicLocation: {
        address: doctor.clinic_address,
        availableSlots: availability.find(a => a.day_of_week === 'monday') ? 
          JSON.parse(availability.find(a => a.day_of_week === 'monday').time_slots || '[]') : [],
        mapUrl: `https://www.google.com/maps?q=${encodeURIComponent(doctor.clinic_address)}`
      }
    };
  },

  // Update doctor profile
  update: async (doctorId, updateData) => {
    const allowedFields = [
      'name', 'title', 'photo', 'rating', 'reviews', 'experience_years', 
      'languages', 'license_number', 'video_fee', 'clinic_fee', 'verified', 
      'satisfaction_rate', 'about', 'clinic_address'
    ];
    
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => {
      if (field === 'languages') {
        return `${field} = ?`;
      }
      return `${field} = ?`;
    }).join(', ');

    const values = fieldsToUpdate.map(field => {
      if (field === 'languages') {
        return JSON.stringify(updateData[field]);
      }
      return updateData[field];
    });
    values.push(doctorId);

    const [result] = await pool.execute(
      `UPDATE doctorsN SET ${setClause} WHERE doctor_id = ?`,
      values
    );
    return result;
  },

  // Get all doctorsN for listing
  findAll: async (filters = {}) => {
    let query = `
      SELECT doctor_id, name, title, photo, rating, reviews, experience_years, 
             languages, video_fee, clinic_fee, verified, satisfaction_rate
      FROM doctorsN 
      WHERE 1=1
    `;
    const values = [];

    if (filters.specialization) {
      query += ` AND doctor_id IN (
        SELECT doctor_id FROM doctor_specializations 
        WHERE specialization_name LIKE ?
      )`;
      values.push(`%${filters.specialization}%`);
    }

    if (filters.experience_min) {
      query += ' AND experience_years >= ?';
      values.push(filters.experience_min);
    }

    if (filters.verified !== undefined) {
      query += ' AND verified = ?';
      values.push(filters.verified);
    }

    query += ' ORDER BY rating DESC, reviews DESC';

    const [rows] = await pool.execute(query, values);
    return rows.map(row => ({
      ...row,
      languages: JSON.parse(row.languages || '[]')
    }));
  },

  // Qualification methods
  getQualifications: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT qualification_text FROM doctor_qualifications 
       WHERE doctor_id = ? ORDER BY display_order`,
      [doctorId]
    );
    return rows;
  },

  updateQualifications: async (doctorId, qualifications) => {
    await pool.execute('DELETE FROM doctor_qualifications WHERE doctor_id = ?', [doctorId]);
    
    if (qualifications.length > 0) {
      const values = qualifications.map((qual, index) => [doctorId, qual, index]);
      await pool.execute(
        `INSERT INTO doctor_qualifications (doctor_id, qualification_text, display_order) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Specialization methods
  getSpecializations: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT specialization_name FROM doctor_specializations 
       WHERE doctor_id = ?`,
      [doctorId]
    );
    return rows;
  },

  updateSpecializations: async (doctorId, specializations) => {
    await pool.execute('DELETE FROM doctor_specializations WHERE doctor_id = ?', [doctorId]);
    
    if (specializations.length > 0) {
      const values = specializations.map(spec => [doctorId, spec]);
      await pool.execute(
        `INSERT INTO doctor_specializations (doctor_id, specialization_name) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Condition methods
  getConditions: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT condition_name FROM doctor_conditions 
       WHERE doctor_id = ?`,
      [doctorId]
    );
    return rows;
  },

  updateConditions: async (doctorId, conditions) => {
    await pool.execute('DELETE FROM doctor_conditions WHERE doctor_id = ?', [doctorId]);
    
    if (conditions.length > 0) {
      const values = conditions.map(condition => [doctorId, condition]);
      await pool.execute(
        `INSERT INTO doctor_conditions (doctor_id, condition_name) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Education methods
  getEducation: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT education_text FROM doctor_education 
       WHERE doctor_id = ? ORDER BY display_order`,
      [doctorId]
    );
    return rows;
  },

  updateEducation: async (doctorId, education) => {
    await pool.execute('DELETE FROM doctor_education WHERE doctor_id = ?', [doctorId]);
    
    if (education.length > 0) {
      const values = education.map((edu, index) => [doctorId, edu, index]);
      await pool.execute(
        `INSERT INTO doctor_education (doctor_id, education_text, display_order) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Experience methods
  getExperience: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT experience_text FROM doctor_experience 
       WHERE doctor_id = ? ORDER BY display_order`,
      [doctorId]
    );
    return rows;
  },

  updateExperience: async (doctorId, experience) => {
    await pool.execute('DELETE FROM doctor_experience WHERE doctor_id = ?', [doctorId]);
    
    if (experience.length > 0) {
      const values = experience.map((exp, index) => [doctorId, exp, index]);
      await pool.execute(
        `INSERT INTO doctor_experience (doctor_id, experience_text, display_order) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Award methods
  getAwards: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT award_text FROM doctor_awards 
       WHERE doctor_id = ? ORDER BY display_order`,
      [doctorId]
    );
    return rows;
  },

  updateAwards: async (doctorId, awards) => {
    await pool.execute('DELETE FROM doctor_awards WHERE doctor_id = ?', [doctorId]);
    
    if (awards.length > 0) {
      const values = awards.map((award, index) => [doctorId, award, index]);
      await pool.execute(
        `INSERT INTO doctor_awards (doctor_id, award_text, display_order) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Membership methods
  getMemberships: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT membership_name FROM doctor_memberships 
       WHERE doctor_id = ?`,
      [doctorId]
    );
    return rows;
  },

  updateMemberships: async (doctorId, memberships) => {
    await pool.execute('DELETE FROM doctor_memberships WHERE doctor_id = ?', [doctorId]);
    
    if (memberships.length > 0) {
      const values = memberships.map(membership => [doctorId, membership]);
      await pool.execute(
        `INSERT INTO doctor_memberships (doctor_id, membership_name) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Availability methods
  getAvailability: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT day_of_week, time_slots FROM doctor_availability 
       WHERE doctor_id = ?`,
      [doctorId]
    );
    return rows;
  },

  updateAvailability: async (doctorId, availability) => {
    await pool.execute('DELETE FROM doctor_availability WHERE doctor_id = ?', [doctorId]);
    
    const days = Object.entries(availability);
    if (days.length > 0) {
      const values = days.map(([day, slots]) => [doctorId, day, JSON.stringify(slots)]);
      await pool.execute(
        `INSERT INTO doctor_availability (doctor_id, day_of_week, time_slots) 
         VALUES ?`,
        [values]
      );
    }
  },

  // Registration methods
  getRegistrations: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT registration_text FROM doctor_registrations 
       WHERE doctor_id = ?`,
      [doctorId]
    );
    return rows;
  },

  updateRegistrations: async (doctorId, registrations) => {
    await pool.execute('DELETE FROM doctor_registrations WHERE doctor_id = ?', [doctorId]);
    
    if (registrations.length > 0) {
      const values = registrations.map(registration => [doctorId, registration]);
      await pool.execute(
        `INSERT INTO doctor_registrations (doctor_id, registration_text) 
         VALUES ?`,
        [values]
      );
    }
  }
};

module.exports = DoctorModelN;