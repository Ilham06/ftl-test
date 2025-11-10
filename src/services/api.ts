import axios from 'axios';

const api = axios.create({
  baseURL: 'https://uat-api.ftlgym.com/api/v1/test',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
