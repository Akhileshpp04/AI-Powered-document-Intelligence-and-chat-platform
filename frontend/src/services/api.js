import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchServiceOverview() {
  const response = await apiClient.get('/');
  return response.data;
}

export async function fetchBackendHealth() {
  const response = await apiClient.get('/health');
  return response.data;
}

export async function fetchDocuments() {
  const response = await apiClient.get('/api/documents');
  return response.data.documents || [];
}

export async function uploadDocumentFile(file, onProgress) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient.post('/api/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        const percent = Math.round((event.loaded * 100) / event.total);
        onProgress(percent);
      }
    },
  });
  return response.data.document;
}

export async function deleteDocumentFile(documentId) {
  const response = await apiClient.delete(`/api/documents/${documentId}`);
  return response.data;
}

export async function askDocumentQuestion({ documentId, question }) {
  const response = await apiClient.post('/api/chat', {
    document_id: documentId || null,
    question,
  });
  return response.data;
}

export { API_BASE_URL };
