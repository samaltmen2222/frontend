import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  config => {
    console.log(`[API] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  response => {
    console.log(`[API] Response: ${response.status}`);
    return response;
  },
  error => {
    console.error('[API] Error:', error.message);
    const detail = error.response?.data?.detail;
    const message = Array.isArray(detail)
      ? detail.map(d => d.msg || JSON.stringify(d)).join('; ')
      : (typeof detail === 'string' ? detail : error.message || 'API Error');
    return Promise.reject({
      message,
      status: error.response?.status,
      data: error.response?.data,
    });
  }
);

const APIService = {
  client: apiClient,
  checkHealth: () => apiClient.get('/health'),
  getModelStatus: () => apiClient.get('/models/status'),
  getUpcomingFootballMatches: (league = 'PL') => apiClient.get(`/matches/upcoming/football?league=${league}`),
  getUpcomingCricketMatches: (league = 'ICC') => apiClient.get(`/matches/upcoming/cricket?league=${league}`),
  predictFootball: (features) => apiClient.post('/predict/football', features),
  predictCricket: (features) => apiClient.post('/predict/cricket', features),
  getBaseURL: () => API_BASE_URL,
  getDocsURL: () => `${API_BASE_URL}/docs`,
};

export default APIService;
