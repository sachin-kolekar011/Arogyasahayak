import API from './index';

export const getFamilyMembers = async (userId) => {
  try {
    const response = await API.get(`/family/members/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const addFamilyMember = async (memberData) => {
  try {
    const response = await API.post('/family/members', memberData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const getPatientStatusForFamily = async (patientId) => {
  try {
    const response = await API.get(`/family/patient-status/${patientId}`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};