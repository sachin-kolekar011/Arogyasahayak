import API from './index';

export const getAIAssistance = async (query) => {
  try {
    const response = await API.post('/ai/query', { query });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const analyzeMedicalDocument = async (document) => {
  try {
    const response = await API.post('/ai/document-analysis', document, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};