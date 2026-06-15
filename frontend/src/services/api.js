import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const login = (email, password) =>
  api.post('/employees/auth/login', { email, password });

// Employees
export const getEmployees = () => api.get('/employees');
export const getEmployee = (id) => api.get(`/employees/${id}`);
export const createEmployee = (data) => api.post('/employees/auth/register', data);
export const updateEmployee = (id, data) => api.put(`/employees/${id}`, data);
export const deactivateEmployee = (id) => api.delete(`/employees/${id}`);
export const getByDepartment = (dept) => api.get(`/employees/department/${dept}`);

// Leaves
export const getLeaves = () => api.get('/leaves');
export const getLeavesByEmployee = (id) => api.get(`/leaves/employee/${id}`);
export const getPendingLeaves = () => api.get('/leaves/pending');
export const createLeave = (data) => api.post('/leaves', data);
export const processLeave = (id, data) => api.put(`/leaves/${id}/process`, data);

// Payroll
export const getPayrolls = () => api.get('/payrolls');
export const getPayrollsByEmployee = (id) => api.get(`/payrolls/employee/${id}`);
export const getPayrollsByPeriod = (year, month) =>
  api.get(`/payrolls/period?year=${year}&month=${month}`);
export const createPayroll = (data) => api.post('/payrolls', data);
export const approvePayroll = (id) => api.put(`/payrolls/${id}/approve`);
export const payPayroll = (id) => api.put(`/payrolls/${id}/pay`);

export default api;
