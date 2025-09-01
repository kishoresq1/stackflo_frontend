import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

// Upload multiple text files for a company
export const uploadTextFiles = async (companyId, files) => {
  const formData = new FormData();
  formData.append("company_id", companyId);
  files.forEach((file) => formData.append("files", file));

  return axios.post(`${API_BASE}/upload/text-files`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// Ask predefined vendor questions for a company
// Payload now only needs: { company_id }
export const askQuestion = (payload) =>
  axios.post(`${API_BASE}/qa`, payload, {
    headers: { "Content-Type": "application/json" },
  });
