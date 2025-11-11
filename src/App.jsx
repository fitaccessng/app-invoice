import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/ForgotPassword';
import VerifyOTP from './pages/VerifyOTP';
import Dashboard from './pages/Dashboard';
import InvoiceValidation from './pages/InvoiceValidation';

// New Pages - Invoice Management
import InvoiceUpload from './pages/invoices/InvoiceUpload';
import InvoiceList from './pages/invoices/InvoiceList';
import InvoiceAnalytics from './pages/invoices/InvoiceAnalytics';

// New Pages - Compliance
import ComplianceDashboard from './pages/compliance/ComplianceDashboard';
import AuditTrail from './pages/compliance/AuditTrail';
import ComplianceReports from './pages/compliance/ComplianceReports';

// New Pages - Admin
import UserManagement from './pages/admin/UserManagement';
import SystemSettings from './pages/admin/SystemSettings';
import ClientManagement from './pages/admin/ClientManagement';

// New Pages - Security
import SecurityDashboard from './pages/security/SecurityDashboard';
import VAPTReports from './pages/security/VAPTReports';
import RiskRegister from './pages/security/RiskRegister';
import SecurityMonitoring from './pages/security/SecurityMonitoring';
import IncidentResponse from './pages/security/IncidentResponse';

// New Pages - Tax
import TaxEngine from './pages/tax/TaxEngine';
import TaxRules from './pages/tax/TaxRules';
import TaxSmart from './pages/tax/TaxSmart';
import TaxCalculator from './pages/tax/TaxCalculator';

// New Pages - Analytics
import Analytics from './pages/analytics/Analytics';
import ComplianceAnalytics from './pages/analytics/ComplianceAnalytics';
import TaxAnalytics from './pages/analytics/TaxAnalytics';
import UserAnalytics from './pages/analytics/UserAnalytics';
import InvoiceAnalyticsPage from './pages/analytics/InvoiceAnalytics';

// New Pages - Support
import SupportTickets from './pages/support/SupportTickets';
import NewTicket from './pages/support/NewTicket';
import LiveChat from './pages/support/LiveChat';
import FAQ from './pages/support/FAQ';

// New Pages - Governance & Admin
import RoleManagement from './pages/admin/RoleManagement';
import BoardDecisions from './pages/admin/BoardDecisions';
import AuditReports from './pages/admin/AuditReports';
import SystemConfiguration from './pages/admin/SystemConfiguration';

// New Pages - API Gateway
import APIGateway from './pages/APIGateway';

// Layout Component
const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="lg:pl-64">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Public Route Component (redirect if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Layout>
            <Routes>
              {/* Landing Page */}
              <Route path="/" element={<LandingPage />} />
              
              {/* Public Routes */}
              <Route 
                path="/login" 
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                } 
              />
              <Route 
                path="/register" 
                element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                } 
              />
              <Route 
                path="/forgot-password" 
                element={
                  <PublicRoute>
                    <ForgotPassword />
                  </PublicRoute>
                } 
              />
              <Route 
                path="/verify-otp" 
                element={
                  <PublicRoute>
                    <VerifyOTP />
                  </PublicRoute>
                } 
              />

              {/* Protected Routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Invoice Management Routes */}
              <Route 
                path="/invoices/upload" 
                element={
                  <ProtectedRoute>
                    <InvoiceUpload />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/invoices/list" 
                element={
                  <ProtectedRoute>
                    <InvoiceList />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/invoices/analytics" 
                element={
                  <ProtectedRoute>
                    <InvoiceAnalytics />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/invoices/validation" 
                element={
                  <ProtectedRoute>
                    <InvoiceValidation />
                  </ProtectedRoute>
                } 
              />
              
              {/* Compliance Routes */}
              <Route 
                path="/compliance/dashboard" 
                element={
                  <ProtectedRoute>
                    <ComplianceDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/compliance/audit-trail" 
                element={
                  <ProtectedRoute>
                    <AuditTrail />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/compliance/reports" 
                element={
                  <ProtectedRoute>
                    <ComplianceReports />
                  </ProtectedRoute>
                } 
              />
              
              {/* Admin Routes */}
              <Route 
                path="/admin/users" 
                element={
                  <ProtectedRoute>
                    <UserManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/clients" 
                element={
                  <ProtectedRoute>
                    <ClientManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/settings" 
                element={
                  <ProtectedRoute>
                    <SystemSettings />
                  </ProtectedRoute>
                } 
              />

              {/* Security Routes */}
              <Route 
                path="/security/dashboard" 
                element={
                  <ProtectedRoute>
                    <SecurityDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/security/vapt" 
                element={
                  <ProtectedRoute>
                    <VAPTReports />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/security/risks" 
                element={
                  <ProtectedRoute>
                    <RiskRegister />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/security/monitoring" 
                element={
                  <ProtectedRoute>
                    <SecurityMonitoring />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/security/incidents" 
                element={
                  <ProtectedRoute>
                    <IncidentResponse />
                  </ProtectedRoute>
                } 
              />

              {/* Tax Routes */}
              <Route 
                path="/tax/engine" 
                element={
                  <ProtectedRoute>
                    <TaxEngine />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/tax/rules" 
                element={
                  <ProtectedRoute>
                    <TaxRules />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/tax/smart" 
                element={
                  <ProtectedRoute>
                    <TaxSmart />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/tax/calculator" 
                element={
                  <ProtectedRoute>
                    <TaxCalculator />
                  </ProtectedRoute>
                } 
              />

              {/* Analytics Routes */}
              <Route 
                path="/analytics" 
                element={
                  <ProtectedRoute>
                    <Analytics />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics/compliance" 
                element={
                  <ProtectedRoute>
                    <ComplianceAnalytics />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics/tax" 
                element={
                  <ProtectedRoute>
                    <TaxAnalytics />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics/users" 
                element={
                  <ProtectedRoute>
                    <UserAnalytics />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics/invoices" 
                element={
                  <ProtectedRoute>
                    <InvoiceAnalyticsPage />
                  </ProtectedRoute>
                } 
              />

              {/* Support Routes */}
              <Route 
                path="/support/tickets" 
                element={
                  <ProtectedRoute>
                    <SupportTickets />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/support/new" 
                element={
                  <ProtectedRoute>
                    <NewTicket />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/support/chat" 
                element={
                  <ProtectedRoute>
                    <LiveChat />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/support/faq" 
                element={
                  <ProtectedRoute>
                    <FAQ />
                  </ProtectedRoute>
                } 
              />

              {/* Additional Admin/Governance Routes */}
              <Route 
                path="/admin/roles" 
                element={
                  <ProtectedRoute>
                    <RoleManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/board-decisions" 
                element={
                  <ProtectedRoute>
                    <BoardDecisions />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/audit-reports" 
                element={
                  <ProtectedRoute>
                    <AuditReports />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/configuration" 
                element={
                  <ProtectedRoute>
                    <SystemConfiguration />
                  </ProtectedRoute>
                } 
              />

              {/* API Gateway Route */}
              <Route 
                path="/api-gateway" 
                element={
                  <ProtectedRoute>
                    <APIGateway />
                  </ProtectedRoute>
                } 
              />

              {/* Catch-all route - redirect to landing page */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;