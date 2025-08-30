// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:8080/api';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//    withCredentials: true, // <— ADD THIS IF USING COOKIE AUTH
// });

// // Add request interceptor to include auth token if available
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('authToken');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export const authApi = {
//   login: (credentials) => api.post('/auth/login', credentials),
//   register: (userData) => api.post('/auth/register', userData),
//   getMe: () => api.get('/auth/me'),
//   changePassword: (data) => api.put('/auth/change-password', data),
// };

// export const adminApi = {
//   getUsers: () => api.get('/admin/users'),
//   createUser: (userData) => api.post('/admin/users/register', userData),
//   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
//   deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
// };

// export const pollApi = {
//   getPolls: () => api.get('/polls'),
//   createPoll: (pollData) => api.post('/polls', pollData),
//   getPoll: (id) => api.get(`/polls/${id}`),
//   updatePoll: (id, pollData) => api.put(`/polls/${id}`, pollData),
//   deletePoll: (id) => api.delete(`/polls/${id}`),
//   getPollResults: (id) => api.get(`/polls/${id}/results`),
// };

// export const candidateApi = {
//   getCandidates: () => api.get('/candidates'),
//   createCandidate: (candidateData) => api.post('/candidates', candidateData),
//   getCandidate: (id) => api.get(`/candidates/${id}`),
//   updateCandidate: (id, candidateData) => api.put(`/candidates/${id}`, candidateData),
//   deleteCandidate: (id) => api.delete(`/candidates/${id}`),
//   getCandidatesByPoll: (pollId) => api.get(`/candidates/poll/${pollId}`),
// };

// export const voteApi = {
//   getVotes: () => api.get('/votes'),
//   createVote: (voteData) => api.post('/votes', voteData),
//   getVote: (id) => api.get(`/votes/${id}`),
//   deleteVote: (id) => api.delete(`/votes/${id}`),
//   getVotesByPoll: (pollId) => api.get(`/votes/poll/${pollId}`),
// };

// export const userApi = {
//   getUsers: () => api.get('/users'),
//   getUser: (id) => api.get(`/users/${id}`),
//   updateUser: (id, userData) => api.put(`/users/${id}`, userData),
//   requestPasswordReset: (email) => api.post('/users/password/reset-request', { email }),
//   resetPassword: (data) => api.post('/users/password/reset', data),
// };
// update code lagu soo dareye
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:8080/api';

// // Axios instance
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   withCredentials: true, // Needed if using cookie-based auth
// });

// // Request interceptor – Attach Bearer token if found
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('authToken');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Optional: Response interceptor – Handle 401 errors globally
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('authToken');
//       window.location.href = '/login'; // or use React router navigation
//     }
//     return Promise.reject(error);
//   }
// );

// // =================== API Modules =================== //

// // 🔐 Auth APIs
// export const authApi = {
//   login: (credentials) => api.post('/auth/login', credentials),
//   register: (userData) => api.post('/auth/register', userData),
//   getMe: () => api.get('/auth/me'),
//   changePassword: (data) => api.put('/auth/change-password', data),
//   logout: () => api.post('/auth/logout'), // Optional if backend supports it
//   refreshToken: () => api.post('/auth/refresh-token'), // Optional
// };

// // 👮 Admin APIs
// export const adminApi = {
//   getUsers: () => api.get('/admin/users'),
//   createUser: (userData) => api.post('/admin/users/register', userData),
//   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
//   deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
// };

// // 📊 Poll APIs
// export const pollApi = {
//   getPolls: () => api.get('/polls'),
//   createPoll: (pollData) => api.post('/polls', pollData),
//   getPoll: (id) => api.get(`/polls/${id}`),
//   updatePoll: (id, pollData) => api.put(`/polls/${id}`, pollData),
//   deletePoll: (id) => api.delete(`/polls/${id}`),
//   getPollResults: (id) => api.get(`/polls/${id}/results`),
// };

// // 🧑‍💼 Candidate APIs
// export const candidateApi = {
//   getCandidates: () => api.get('/candidates'),
//   createCandidate: (candidateData) => api.post('/candidates', candidateData),
//   getCandidate: (id) => api.get(`/candidates/${id}`),
//   updateCandidate: (id, candidateData) => api.put(`/candidates/${id}`, candidateData),
//   deleteCandidate: (id) => api.delete(`/candidates/${id}`),
//   getCandidatesByPoll: (pollId) => api.get(`/candidates/poll/${pollId}`),
// };

// // 🗳️ Vote APIs
// export const voteApi = {
//   getVotes: () => api.get('/votes'),
//   createVote: (voteData) => api.post('/votes', voteData),
//   getVote: (id) => api.get(`/votes/${id}`),
//   deleteVote: (id) => api.delete(`/votes/${id}`),
//   getVotesByPoll: (pollId) => api.get(`/votes/poll/${pollId}`),
// };

// // 👤 User APIs
// export const userApi = {
//   getUsers: () => api.get('/users'),
//   getUser: (id) => api.get(`/users/${id}`),
//   updateUser: (id, userData) => api.put(`/users/${id}`, userData),
//   requestPasswordReset: (email) => api.post('/users/password/reset-request', { email }),
//   resetPassword: (data) => api.post('/users/password/reset', data),
// };
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:8080/api';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   withCredentials: true,
//   timeout: 5000,
// });

// // Request interceptor
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('authToken');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.code === 'ECONNABORTED') {
//       console.error('Connection timeout');
//       error.message = 'Connection to server timed out';
//     } else if (error.response?.status === 401) {
//       localStorage.removeItem('authToken');
//       if (window.location.pathname !== '/login') {
//         window.location.href = '/login?sessionExpired=true';
//       }
//     } else if (!error.response) {
//       console.error('Network error:', error.message);
//       error.message = 'Cannot connect to server';
//     }
//     return Promise.reject(error);
//   }
// );

// // Auth API
// const authApi = {
//   login: (credentials) => api.post('/auth/login', credentials),
//   register: (userData) => api.post('/auth/register', userData),
//   getMe: () => api.get('/auth/me'),
//   logout: () => api.post('/auth/logout'),
// };

// // Admin API
// const adminApi = {
//   getUsers: () => api.get('/admin/users'),
//   createUser: (userData) => api.post('/admin/users', userData),
//   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
//   deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
// };

// // Poll API
// const pollApi = {
//   getPolls: () => api.get('/polls'),
//   createPoll: (pollData) => api.post('/polls', pollData),
//   getPoll: (id) => api.get(`/polls/${id}`),
//   updatePoll: (id, pollData) => api.put(`/polls/${id}`, pollData),
//   deletePoll: (id) => api.delete(`/polls/${id}`),
//   getPollResults: (id) => api.get(`/polls/${id}/results`),
// };

// // Candidate API
// const candidateApi = {
//   getCandidates: () => api.get('/candidates'),
//   createCandidate: (candidateData) => api.post('/candidates', candidateData),
//   getCandidate: (id) => api.get(`/candidates/${id}`),
//   updateCandidate: (id, candidateData) => api.put(`/candidates/${id}`, candidateData),
//   deleteCandidate: (id) => api.delete(`/candidates/${id}`),
//   getCandidatesByPoll: (pollId) => api.get(`/candidates/poll/${pollId}`),
// };

// // Vote API
// const voteApi = {
//   getVotes: () => api.get('/votes'),
//   createVote: (voteData) => api.post('/votes', voteData),
//   getVote: (id) => api.get(`/votes/${id}`),
//   deleteVote: (id) => api.delete(`/votes/${id}`),
//   getVotesByPoll: (pollId) => api.get(`/votes/poll/${pollId}`),
// };

// // User API
// const userApi = {
//   getUsers: () => api.get('/users'),
//   getUser: (id) => api.get(`/users/${id}`),
//   updateUser: (id, userData) => api.put(`/users/${id}`, userData),
//   requestPasswordReset: (email) => api.post('/users/password/reset-request', { email }),
//   resetPassword: (data) => api.post('/users/password/reset', data),
// };

// // Export all APIs
// export {
//   authApi,
//   adminApi,
//   pollApi,
//   candidateApi,
//   voteApi,
//   userApi,
//   api as default
// };
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 10000,
});

// Enhanced request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.debug('Request to:', config.url);
    }
    return config;
  },
  (error) => {
    console.error('Request setup error:', error);
    return Promise.reject(error);
  }
);

// Enhanced response interceptor
api.interceptors.response.use(
  (response) => {
    console.debug('Response from:', response.config.url, response.status);
    return response;
  },
  (error) => {
    if (error.response) {
      console.error('API Error Response:', {
        url: error.config.url,
        status: error.response.status,
        data: error.response.data,
      });
      
      if (error.response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = '/login?sessionExpired=true';
      }
    } else if (error.request) {
      console.error('No response received:', error.request);
      error.message = 'Server is not responding. Please check your connection.';
    } else {
      console.error('Request error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// API endpoints
export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

// export const adminApi = {
//   getUsers: () => api.get('/admin/users'),
//   createUser: (userData) => api.post('/admin/users', userData),
//   updateUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
//   deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  
// };
export const adminApi = {
  getUsers: () => api.get('/admin/users'),
  createUser: (userData) => api.post('/admin/users', userData),
  updateUser: (userId, userData) => api.put(`/admin/users/${userId}`, userData),  // ✅ Add this
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
};



export const pollApi = {
  getPolls: () => api.get('/polls'),
  createPoll: (pollData) => api.post('/polls', pollData),
  getPoll: (id) => api.get(`/polls/${id}`),
  updatePoll: (id, pollData) => api.put(`/polls/${id}`, pollData),
  deletePoll: (id) => api.delete(`/polls/${id}`),
  getPollResults: (id) => api.get(`/polls/${id}/results`),
};

export const candidateApi = {
  getCandidates: () => api.get('/candidates'),
  createCandidate: (candidateData) => api.post('/candidates', candidateData),
  getCandidate: (id) => api.get(`/candidates/${id}`),
  updateCandidate: (id, candidateData) => api.put(`/candidates/${id}`, candidateData),
  deleteCandidate: (id) => api.delete(`/candidates/${id}`),
  getCandidatesByPoll: (pollId) => api.get(`/candidates/poll/${pollId}`),
};

export const voteApi = {
  getVotes: () => api.get('/votes'),
  createVote: (voteData) => api.post('/votes', voteData),
  getVote: (id) => api.get(`/votes/${id}`),
  deleteVote: (id) => api.delete(`/votes/${id}`),
  getVotesByPoll: (pollId) => api.get(`/votes/poll/${pollId}`),
};