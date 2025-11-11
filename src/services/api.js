// ============================================================================
// BACKEND API SERVICE - DISABLED FOR FRONTEND-ONLY MODE
// ============================================================================
// This file has been disabled to support frontend-only operation.
// All API calls have been replaced with mock data in individual components.
// To re-enable backend integration, uncomment the code below and configure
// the REACT_APP_API_URL environment variable.
// ============================================================================

/*
// API base configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.appplatform.ng';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('auth_token');
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async refreshToken() {
    return this.request('/auth/refresh', {
      method: 'POST',
    });
  }

  // Invoice endpoints
  async uploadInvoice(file) {
    const formData = new FormData();
    formData.append('invoice', file);
    
    return this.request('/invoices/upload', {
      method: 'POST',
      body: formData,
      headers: {}, // Remove Content-Type to let browser set boundary
    });
  }

  async validateInvoice(invoiceId) {
    return this.request(`/invoices/${invoiceId}/validate`, {
      method: 'POST',
    });
  }

  async generateIRN(invoiceId) {
    return this.request(`/invoices/${invoiceId}/irn`, {
      method: 'POST',
    });
  }

  async getInvoices(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/invoices?${params}`);
  }

  // Compliance endpoints
  async getComplianceStatus() {
    return this.request('/compliance/status');
  }

  async uploadComplianceDocument(type, file) {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('type', type);
    
    return this.request('/compliance/documents', {
      method: 'POST',
      body: formData,
      headers: {},
    });
  }

  async getAuditTrail(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/compliance/audit-trail?${params}`);
  }

  // Security endpoints
  async reportIncident(incidentData) {
    return this.request('/security/incidents', {
      method: 'POST',
      body: JSON.stringify(incidentData),
    });
  }

  async getIncidents(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/security/incidents?${params}`);
  }

  async uploadVAPT(file) {
    const formData = new FormData();
    formData.append('vapt_report', file);
    
    return this.request('/security/vapt', {
      method: 'POST',
      body: formData,
      headers: {},
    });
  }

  // API Gateway endpoints
  async createApiKey(keyData) {
    return this.request('/api/keys', {
      method: 'POST',
      body: JSON.stringify(keyData),
    });
  }

  async getApiKeys() {
    return this.request('/api/keys');
  }

  async revokeApiKey(keyId) {
    return this.request(`/api/keys/${keyId}`, {
      method: 'DELETE',
    });
  }

  async getApiDocs() {
    return this.request('/api/docs');
  }

  // Admin endpoints
  async getUsers(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/admin/users?${params}`);
  }

  async createUser(userData) {
    return this.request('/admin/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(userId, userData) {
    return this.request(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(userId) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE',
    });
  }

  async getSystemSettings() {
    return this.request('/admin/settings');
  }

  async updateSystemSettings(settings) {
    return this.request('/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }
}

export default new ApiService();
*/

// Stub export for compatibility (no-op implementation)
const DisabledApiService = {
  request: () => {
    console.warn('⚠️ API Service is disabled. Using frontend-only mode with mock data.');
    return Promise.reject(new Error('API Service disabled - frontend-only mode'));
  },
  login: () => Promise.reject(new Error('API Service disabled')),
  register: () => Promise.reject(new Error('API Service disabled')),
  logout: () => Promise.reject(new Error('API Service disabled')),
  refreshToken: () => Promise.reject(new Error('API Service disabled')),
  uploadInvoice: () => Promise.reject(new Error('API Service disabled')),
  validateInvoice: () => Promise.reject(new Error('API Service disabled')),
  generateIRN: () => Promise.reject(new Error('API Service disabled')),
  getInvoices: () => Promise.reject(new Error('API Service disabled')),
  getComplianceStatus: () => Promise.reject(new Error('API Service disabled')),
  uploadComplianceDocument: () => Promise.reject(new Error('API Service disabled')),
  getAuditTrail: () => Promise.reject(new Error('API Service disabled')),
  reportIncident: () => Promise.reject(new Error('API Service disabled')),
  getIncidents: () => Promise.reject(new Error('API Service disabled')),
  uploadVAPT: () => Promise.reject(new Error('API Service disabled')),
  createApiKey: () => Promise.reject(new Error('API Service disabled')),
  getApiKeys: () => Promise.reject(new Error('API Service disabled')),
  revokeApiKey: () => Promise.reject(new Error('API Service disabled')),
  getApiDocs: () => Promise.reject(new Error('API Service disabled')),
  getUsers: () => Promise.reject(new Error('API Service disabled')),
  createUser: () => Promise.reject(new Error('API Service disabled')),
  updateUser: () => Promise.reject(new Error('API Service disabled')),
  deleteUser: () => Promise.reject(new Error('API Service disabled')),
  getSystemSettings: () => Promise.reject(new Error('API Service disabled')),
  updateSystemSettings: () => Promise.reject(new Error('API Service disabled'))
};

export default DisabledApiService;