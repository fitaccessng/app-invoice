import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Shield, 
  Lock, 
  Mail, 
  AlertTriangle,
  CheckCircle,
  Building,
  Globe
} from 'lucide-react';
import Card from '../../components/Card';
import { useAuth } from '../../contexts/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState('credentials'); // 'credentials', 'mfa', 'success'
  const [mfaCode, setMfaCode] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleCredentialSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate API call for credential validation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (formData.email === 'demo@example.com' && formData.password === 'password') {
        // Proceed to MFA step
        setStep('mfa');
      } else {
        setError('Invalid email or password. Please check your credentials.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMfaSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate MFA validation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (mfaCode === '123456') {
        // Successful login
        await login({
          id: '1',
          name: 'John Doe',
          email: formData.email,
          role: 'admin',
          company: 'TechCorp Nigeria Ltd',
          permissions: ['dashboard', 'invoices', 'compliance', 'security', 'admin']
        });
        setStep('success');
        setTimeout(() => navigate('/dashboard'), 2000);
      } else {
        setError('Invalid MFA code. Please check and try again.');
      }
    } catch (err) {
      setError('MFA validation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderCredentialsStep = () => (
    <form onSubmit={handleCredentialSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="Enter your corporate email"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full pl-10 pr-12 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="Enter your password"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleInputChange}
            className="w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
          />
          <span className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">
            Keep me signed in
          </span>
        </label>
        <Link
          to="/auth/forgot-password"
          className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400"
        >
          Forgot password?
        </Link>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Verifying credentials...
          </div>
        ) : (
          'Sign In'
        )}
      </button>
    </form>
  );

  const renderMfaStep = () => (
    <form onSubmit={handleMfaSubmit} className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-primary-600 dark:text-primary-400" />
        </div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          Two-Factor Authentication
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
          Enter the 6-digit code from your authenticator app to complete login
        </p>
      </div>

      <div>
        <label htmlFor="mfaCode" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          Authentication Code
        </label>
        <input
          type="text"
          id="mfaCode"
          value={mfaCode}
          onChange={(e) => {
            setMfaCode(e.target.value);
            setError('');
          }}
          className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-center text-lg font-mono tracking-widest"
          placeholder="000000"
          maxLength="6"
          required
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setStep('credentials')}
          className="flex-1 btn-secondary py-3 text-base font-medium"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={loading || mfaCode.length !== 6}
          className="flex-1 btn-primary py-3 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Verifying...
            </div>
          ) : (
            'Verify & Sign In'
          )}
        </button>
      </div>

      <div className="text-center">
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
          Didn't receive a code?
        </p>
        <button
          type="button"
          className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400"
        >
          Resend authentication code
        </button>
      </div>
    </form>
  );

  const renderSuccessStep = () => (
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          Login Successful!
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Redirecting you to the dashboard...
        </p>
      </div>
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                Nigeria APP
              </h1>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Access Point Provider Platform
              </p>
            </div>
          </div>
        </div>

        <h2 className="mt-8 text-center text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          {step === 'credentials' && 'Sign in to your account'}
          {step === 'mfa' && 'Verify your identity'}
          {step === 'success' && 'Welcome back!'}
        </h2>
        
        {step === 'credentials' && (
          <p className="mt-2 text-center text-sm text-neutral-600 dark:text-neutral-400">
            Don't have an account?{' '}
            <Link
              to="/auth/register"
              className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400"
            >
              Register your enterprise
            </Link>
          </p>
        )}
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="px-8 py-8">
          {step === 'credentials' && renderCredentialsStep()}
          {step === 'mfa' && renderMfaStep()}
          {step === 'success' && renderSuccessStep()}
        </Card>

        {step === 'credentials' && (
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-300 dark:border-neutral-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-neutral-50 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400">
                  Compliance Assured
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-center">
              <div className="flex items-center justify-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <Shield className="w-4 h-4" />
                <span>NDPA Compliant</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <Globe className="w-4 h-4" />
                <span>NITDA Approved</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          © 2025 Nigeria Access Point Provider Platform. All rights reserved.
        </p>
        <div className="mt-2 space-x-4">
          <Link to="/legal/privacy" className="text-xs text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-300">
            Privacy Policy
          </Link>
          <Link to="/legal/terms" className="text-xs text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-300">
            Terms of Service
          </Link>
          <Link to="/legal/ndpa" className="text-xs text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-300">
            NDPA Compliance
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;