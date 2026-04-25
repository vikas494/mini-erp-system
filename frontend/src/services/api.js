import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  // This is CRITICAL for SaaS security! It tells Axios to send and receive 
  // the HTTP-Only JWT cookies we set up in our backend.
  withCredentials: true, 
});

export default api;