// Authentication utilities
export const AUTH_STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'user_data',
  REFRESH_TOKEN: 'refresh_token',
};

export const getStoredToken = () => {
  return localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
};

export const getStoredUser = () => {
  const userData = localStorage.getItem(AUTH_STORAGE_KEYS.USER);
  return userData ? JSON.parse(userData) : null;
};

export const setAuthData = (token, user, refreshToken) => {
  localStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(user));
  if (refreshToken) {
    localStorage.setItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  }
};

export const clearAuthData = () => {
  localStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
  localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
  localStorage.removeItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
};

export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

// Role-based access control
export const ROLES = {
  ADMIN: 'admin',
  COMPLIANCE_OFFICER: 'compliance-officer',
  TECHNICAL_LEAD: 'technical-lead',
  ENTERPRISE_USER: 'enterprise-user',
  REGULATOR: 'regulator',
};

export const PERMISSIONS = {
  ALL: 'all',
  DASHBOARD: 'dashboard',
  INVOICES: 'invoices',
  COMPLIANCE: 'compliance',
  AUDIT: 'audit',
  INCIDENTS: 'incidents',
  API: 'api',
  LOGS: 'logs',
  DEVELOPMENT: 'development',
  MONITORING: 'monitoring',
  REPORTS: 'reports',
  ADMIN: 'admin',
};

export const getRolePermissions = (role) => {
  const rolePermissions = {
    [ROLES.ADMIN]: [PERMISSIONS.ALL],
    [ROLES.COMPLIANCE_OFFICER]: [
      PERMISSIONS.DASHBOARD,
      PERMISSIONS.COMPLIANCE,
      PERMISSIONS.AUDIT,
      PERMISSIONS.INCIDENTS,
      PERMISSIONS.REPORTS,
    ],
    [ROLES.TECHNICAL_LEAD]: [
      PERMISSIONS.DASHBOARD,
      PERMISSIONS.API,
      PERMISSIONS.LOGS,
      PERMISSIONS.DEVELOPMENT,
      PERMISSIONS.MONITORING,
      PERMISSIONS.REPORTS,
    ],
    [ROLES.ENTERPRISE_USER]: [
      PERMISSIONS.DASHBOARD,
      PERMISSIONS.INVOICES,
      PERMISSIONS.REPORTS,
    ],
    [ROLES.REGULATOR]: [
      PERMISSIONS.DASHBOARD,
      PERMISSIONS.COMPLIANCE,
      PERMISSIONS.AUDIT,
      PERMISSIONS.REPORTS,
    ],
  };

  return rolePermissions[role] || [];
};

export const hasPermission = (userRole, requiredPermission) => {
  const userPermissions = getRolePermissions(userRole);
  return userPermissions.includes(PERMISSIONS.ALL) || 
         userPermissions.includes(requiredPermission);
};

// Session management
export const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export const updateLastActivity = () => {
  localStorage.setItem('last_activity', Date.now().toString());
};

export const getLastActivity = () => {
  const lastActivity = localStorage.getItem('last_activity');
  return lastActivity ? parseInt(lastActivity) : 0;
};

export const isSessionExpired = () => {
  const lastActivity = getLastActivity();
  return Date.now() - lastActivity > SESSION_TIMEOUT;
};

export const startSessionTimer = (onExpiry) => {
  return setInterval(() => {
    if (isSessionExpired()) {
      onExpiry();
    }
  }, 60000); // Check every minute
};