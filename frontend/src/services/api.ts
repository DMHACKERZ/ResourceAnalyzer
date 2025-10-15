import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 600000, 
});


export const processUrl = async (url: string) => {
  const response = await apiClient.post('/process-url', { url });
  return response.data;
};


export const processFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient.post('/process-file', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const processText = async (text: string) => {
  const response = await apiClient.post('/process-text', { text });
  return response.data;
};

export const processVideoFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient.post('/process-video-file', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};