import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for existing auth token
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    // Simulate API call
    setLoading(true);
    
    // Mock user data based on role
    const mockUser = {
      id: '1',
      email: credentials.email,
      name: 'John Doe',
      role: credentials.role || 'admin',
      avatar: null,
      permissions: getPermissionsByRole(credentials.role || 'admin')
    };

    localStorage.setItem('auth_token', 'mock_token_123');
    localStorage.setItem('user_data', JSON.stringify(mockUser));
    setUser(mockUser);
    setLoading(false);
    
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
  };

  const hasPermission = (permission) => {
    return user?.permissions?.includes(permission) || false;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      loading, 
      hasPermission,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Helper function to get permissions by role
const getPermissionsByRole = (role) => {
  const permissions = {
    admin: ['all'],
    'compliance-officer': ['compliance', 'audit', 'incidents', 'reports'],
    'technical-lead': ['api', 'logs', 'development', 'monitoring'],
    'enterprise-user': ['invoices', 'reports', 'dashboard'],
    regulator: ['compliance', 'audit', 'reports', 'dashboard']
  };
  
  return permissions[role] || [];
};