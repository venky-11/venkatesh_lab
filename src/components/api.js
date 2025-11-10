import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

// Patient Registration
export async function registerPatient(patientData) {
  return axios.post(`${API_URL}/patients/`, patientData);
}

// Book Test
export async function bookTest(bookingData) {
  return axios.post(`${API_URL}/bookings/`, bookingData);
}

// Get Reports
export async function getReports(patientId) {
  return axios.get(`${API_URL}/reports/${patientId}`);
}

// Callback Request
export async function requestCallback(callbackData) {
  return axios.post(`${API_URL}/callback/`, callbackData);
}

// Chatbot (example)
export async function chatBot(query) {
  return axios.post(`${API_URL}/chat/`, { query });
}
