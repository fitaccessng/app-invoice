import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building, 
  Mail, 
  Phone, 
  MapPin, 
  User, 
  Shield, 
  FileText,
  AlertTriangle,
  CheckCircle,
  Eye,
  EyeOff,
  Globe,
  Lock
} from 'lucide-react';
import Card from '../../components/Card';

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Company Info, 2: DPO Details, 3: Compliance, 4: Account Setup
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    // Company Information
    companyName: '',
    cacNumber: '',
    tinNumber: '',
    businessType: '',
    industryType: '',
    registrationDate: '',
    
    // Company Address
    address: '',
    city: '',
    state: '',
    country: 'Nigeria',
    postalCode: '',
    
    // Contact Information
    phoneNumber: '',
    website: '',
    
    // DPO Information
    dpoName: '',
    dpoEmail: '',
    dpoPhone: '',
    dpoQualifications: '',
    
    // Account Setup
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    password: '',
    confirmPassword: '',
    
    // Compliance Agreements
    ndpaConsent: false,
    nitdaCompliance: false,
    dataProcessingAgreement: false,
    auditConsent: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const validateStep = (stepNumber) => {
    switch (stepNumber) {
      case 1:
        const requiredCompanyFields = ['companyName', 'cacNumber', 'tinNumber', 'businessType', 'address', 'city', 'state'];
        return requiredCompanyFields.every(field => formData[field].trim());
      
      case 2:
        const requiredDpoFields = ['dpoName', 'dpoEmail', 'dpoPhone', 'dpoQualifications'];
        return requiredDpoFields.every(field => formData[field].trim());
      
      case 3:
        return formData.ndpaConsent && formData.nitdaCompliance && formData.dataProcessingAgreement && formData.auditConsent;
      
      case 4:
        return formData.adminName && formData.adminEmail && formData.password && 
               formData.password === formData.confirmPassword && formData.password.length >= 8;
      
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      setError('');
    } else {
      setError('Please fill in all required fields correctly.');
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      setError('Please complete all required fields.');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to success page or verification
      navigate('/auth/verify-email', { 
        state: { email: formData.adminEmail, type: 'registration' }
      });
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderCompanyInfoStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Company Information
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Company Name *
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="Enter your registered company name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            CAC Registration Number *
          </label>
          <input
            type="text"
            name="cacNumber"
            value={formData.cacNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="RC123456"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Tax Identification Number (TIN) *
          </label>
          <input
            type="text"
            name="tinNumber"
            value={formData.tinNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="12345678-0001"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Business Type *
          </label>
          <select
            name="businessType"
            value={formData.businessType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            required
          >
            <option value="">Select business type</option>
            <option value="limited_liability">Limited Liability Company</option>
            <option value="public_limited">Public Limited Company</option>
            <option value="partnership">Partnership</option>
            <option value="sole_proprietorship">Sole Proprietorship</option>
            <option value="cooperative">Cooperative Society</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Industry Type *
          </label>
          <select
            name="industryType"
            value={formData.industryType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            required
          >
            <option value="">Select industry</option>
            <option value="financial_services">Financial Services</option>
            <option value="technology">Technology</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="retail">Retail & Trade</option>
            <option value="healthcare">Healthcare</option>
            <option value="telecommunications">Telecommunications</option>
            <option value="oil_gas">Oil & Gas</option>
            <option value="agriculture">Agriculture</option>
            <option value="education">Education</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-neutral-900 dark:text-neutral-100 mb-3">
          Registered Address
        </h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Street Address *
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
              placeholder="Enter full address"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                placeholder="Lagos"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                State *
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                required
              >
                <option value="">Select state</option>
                <option value="Lagos">Lagos</option>
                <option value="Abuja">FCT - Abuja</option>
                <option value="Kano">Kano</option>
                <option value="Rivers">Rivers</option>
                <option value="Oyo">Oyo</option>
                <option value="Kaduna">Kaduna</option>
                {/* Add more states */}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Postal Code
              </label>
              <input
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                placeholder="100001"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="+234 xxx xxx xxxx"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Website
          </label>
          <input
            type="url"
            name="website"
            value={formData.website}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="https://example.com"
          />
        </div>
      </div>
    </div>
  );

  const renderDpoStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          Data Protection Officer (DPO) Information
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
          As required by the Nigeria Data Protection Act (NDPA), please provide details of your designated DPO.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            DPO Full Name *
          </label>
          <input
            type="text"
            name="dpoName"
            value={formData.dpoName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="Enter DPO full name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            DPO Email Address *
          </label>
          <input
            type="email"
            name="dpoEmail"
            value={formData.dpoEmail}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="dpo@company.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            DPO Phone Number *
          </label>
          <input
            type="tel"
            name="dpoPhone"
            value={formData.dpoPhone}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="+234 xxx xxx xxxx"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            DPO Qualifications & Certifications *
          </label>
          <textarea
            name="dpoQualifications"
            value={formData.dpoQualifications}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="Please list relevant qualifications, certifications, and experience in data protection..."
            required
          />
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
              NDPA Compliance Notice
            </h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Your DPO must be registered with the Nigeria Data Protection Commission (NDPC) and have the necessary qualifications to ensure compliance with the Nigeria Data Protection Act.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderComplianceStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          Compliance Agreements
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6">
          Please review and accept the following compliance requirements to proceed.
        </p>
      </div>

      <div className="space-y-4">
        <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="ndpaConsent"
              checked={formData.ndpaConsent}
              onChange={handleInputChange}
              className="w-5 h-5 text-primary-600 border-neutral-300 rounded focus:ring-primary-500 mt-0.5"
              required
            />
            <div>
              <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Nigeria Data Protection Act (NDPA) Compliance
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                I acknowledge that my organization will comply with all provisions of the Nigeria Data Protection Act 2023, including but not limited to lawful basis for processing, data subject rights, and breach notification requirements.
              </div>
            </div>
          </label>
        </div>

        <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="nitdaCompliance"
              checked={formData.nitdaCompliance}
              onChange={handleInputChange}
              className="w-5 h-5 text-primary-600 border-neutral-300 rounded focus:ring-primary-500 mt-0.5"
              required
            />
            <div>
              <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                NITDA Guidelines Compliance
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                I confirm that my organization will adhere to all NITDA guidelines and regulations for digital platforms and e-invoice processing in Nigeria.
              </div>
            </div>
          </label>
        </div>

        <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="dataProcessingAgreement"
              checked={formData.dataProcessingAgreement}
              onChange={handleInputChange}
              className="w-5 h-5 text-primary-600 border-neutral-300 rounded focus:ring-primary-500 mt-0.5"
              required
            />
            <div>
              <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Data Processing Agreement
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                I agree to the Data Processing Agreement which governs how personal data will be processed through this platform in accordance with NDPA requirements.
              </div>
            </div>
          </label>
        </div>

        <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="auditConsent"
              checked={formData.auditConsent}
              onChange={handleInputChange}
              className="w-5 h-5 text-primary-600 border-neutral-300 rounded focus:ring-primary-500 mt-0.5"
              required
            />
            <div>
              <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Audit and Monitoring Consent
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                I consent to periodic audits and monitoring by relevant regulatory bodies (NDPC, NITDA, FIRS) to ensure compliance with applicable regulations.
              </div>
            </div>
          </label>
        </div>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-yellow-900 dark:text-yellow-100 mb-1">
              Important Notice
            </h4>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              By accepting these agreements, you acknowledge that non-compliance may result in legal penalties, platform suspension, or termination of services. Ensure your organization has the necessary policies and procedures in place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAccountSetupStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          Administrator Account Setup
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
          Create the primary administrator account for your organization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Administrator Full Name *
          </label>
          <input
            type="text"
            name="adminName"
            value={formData.adminName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="Enter administrator full name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Administrator Email *
          </label>
          <input
            type="email"
            name="adminEmail"
            value={formData.adminEmail}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="admin@company.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Administrator Phone
          </label>
          <input
            type="tel"
            name="adminPhone"
            value={formData.adminPhone}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            placeholder="+234 xxx xxx xxxx"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Password *
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-3 pr-12 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
              placeholder="Enter secure password"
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

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Confirm Password *
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="w-full px-4 py-3 pr-12 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
              placeholder="Confirm password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
          Password Requirements
        </h4>
        <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
          <li className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${formData.password.length >= 8 ? 'bg-green-500' : 'bg-neutral-300'}`} />
            At least 8 characters long
          </li>
          <li className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${/[A-Z]/.test(formData.password) ? 'bg-green-500' : 'bg-neutral-300'}`} />
            Contains uppercase letter
          </li>
          <li className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${/[a-z]/.test(formData.password) ? 'bg-green-500' : 'bg-neutral-300'}`} />
            Contains lowercase letter
          </li>
          <li className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${/\d/.test(formData.password) ? 'bg-green-500' : 'bg-neutral-300'}`} />
            Contains number
          </li>
          <li className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${/[!@#$%^&*]/.test(formData.password) ? 'bg-green-500' : 'bg-neutral-300'}`} />
            Contains special character
          </li>
        </ul>
      </div>
    </div>
  );

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center space-x-4">
        {[1, 2, 3, 4].map((stepNumber) => (
          <div key={stepNumber} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
              ${stepNumber <= step 
                ? 'bg-primary-600 text-white' 
                : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
              }
            `}>
              {stepNumber < step ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                stepNumber
              )}
            </div>
            {stepNumber < 4 && (
              <div className={`
                w-12 h-0.5 mx-2
                ${stepNumber < step 
                  ? 'bg-primary-600' 
                  : 'bg-neutral-200 dark:bg-neutral-700'
                }
              `} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  Nigeria APP
                </h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Enterprise Registration
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            Register Your Enterprise
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            Join the NITDA & NDPC compliant e-invoicing platform
          </p>
        </div>

        {renderStepIndicator()}

        <Card className="px-8 py-8">
          {step === 1 && renderCompanyInfoStep()}
          {step === 2 && renderDpoStep()}
          {step === 3 && renderComplianceStep()}
          {step === 4 && renderAccountSetupStep()}

          {error && (
            <div className="mt-6 flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
            </div>
          )}

          <div className="mt-8 flex gap-4">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 btn-secondary py-3 text-base font-medium"
              >
                Previous
              </button>
            )}
            
            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!validateStep(step)}
                className="flex-1 btn-primary py-3 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || !validateStep(4)}
                className="flex-1 btn-primary py-3 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Creating Account...
                  </div>
                ) : (
                  'Complete Registration'
                )}
              </button>
            )}
          </div>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Already have an account?{' '}
            <Link
              to="/auth/login"
              className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400"
            >
              Sign in here
            </Link>
          </p>
        </div>

        <div className="mt-8 text-center">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              <Shield className="w-4 h-4" />
              <span>NDPA Compliant</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              <Globe className="w-4 h-4" />
              <span>NITDA Approved</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              <Lock className="w-4 h-4" />
              <span>ISO 27001 Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;