import React, { useState } from 'react';
import { 
  Send,
  Paperclip,
  AlertCircle,
  CheckCircle,
  User,
  Building,
  Mail,
  Phone,
  Tag,
  Flag,
  FileText,
  Image,
  Upload
} from 'lucide-react';
import Card from '../../components/Card';

const NewTicket = () => {
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    priority: 'medium',
    description: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    company: '',
    attachments: []
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    'Technical Issue',
    'Account Access',
    'Billing Question',
    'Feature Request',
    'Bug Report',
    'Compliance Query',
    'Integration Support',
    'Training Request',
    'Data Export',
    'System Configuration'
  ];

  const priorities = [
    { value: 'low', label: 'Low', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300' },
    { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300' },
    { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileAttachment = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }));
  };

  const removeAttachment = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock ticket creation
      const ticketId = `TICK-${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`;
      
      setSubmitted(true);
      setFormData({
        subject: '',
        category: '',
        priority: 'medium',
        description: '',
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        company: '',
        attachments: []
      });
    } catch (error) {
      console.error('Failed to submit ticket:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'bmp'].includes(extension)) {
      return <Image className="w-4 h-4" />;
    }
    return <FileText className="w-4 h-4" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (submitted) {
    return (
      <div className="space-y-6">
        <Card className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            Ticket Submitted Successfully!
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Your support request has been received and assigned a ticket ID. Our team will respond within 4 hours during business hours.
          </p>
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-6">
            <p className="text-green-800 dark:text-green-200">
              Ticket ID: <span className="font-mono font-bold">TICK-1234</span>
            </p>
            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
              Please save this ID for future reference
            </p>
          </div>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={() => setSubmitted(false)}
              className="btn-primary"
            >
              Submit Another Ticket
            </button>
            <button className="btn-secondary">
              View My Tickets
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Create New Support Ticket
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Submit a new issue or request for technical support
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Customer Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleInputChange}
                className="input-primary"
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="customerEmail"
                value={formData.customerEmail}
                onChange={handleInputChange}
                className="input-primary"
                placeholder="your.email@company.com"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleInputChange}
                className="input-primary"
                placeholder="+234 xxx xxx xxxx"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                Company/Organization
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                className="input-primary"
                placeholder="Your company name"
              />
            </div>
          </div>
        </Card>

        {/* Ticket Details */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Ticket Details
          </h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="input-primary"
                placeholder="Brief description of your issue"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="input-primary"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  Priority *
                </label>
                <div className="flex gap-2">
                  {priorities.map((priority) => (
                    <label
                      key={priority.value}
                      className={`flex-1 cursor-pointer rounded-lg border-2 p-3 text-center transition-all ${
                        formData.priority === priority.value
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                      }`}
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={priority.value}
                        checked={formData.priority === priority.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priority.color}`}>
                        {priority.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={6}
                className="input-primary"
                placeholder="Please provide detailed information about your issue, including:
• Steps to reproduce the problem
• What you expected to happen
• What actually happened
• Any error messages you received
• When the issue started occurring"
                required
              />
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                The more details you provide, the faster we can resolve your issue.
              </p>
            </div>
          </div>
        </Card>

        {/* File Attachments */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
            <Paperclip className="w-5 h-5" />
            Attachments
          </h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
              <p className="text-neutral-600 dark:text-neutral-400 mb-2">
                Drag and drop files here, or click to select
              </p>
              <input
                type="file"
                multiple
                onChange={handleFileAttachment}
                className="hidden"
                id="file-upload"
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
              />
              <label
                htmlFor="file-upload"
                className="btn-secondary cursor-pointer"
              >
                Choose Files
              </label>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-2">
                Supported formats: PDF, DOC, DOCX, TXT, JPG, PNG, GIF (Max 10MB each)
              </p>
            </div>
            
            {formData.attachments.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                  Attached Files ({formData.attachments.length})
                </h4>
                {formData.attachments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      {getFileIcon(file.name)}
                      <div>
                        <div className="font-medium text-neutral-900 dark:text-neutral-100">
                          {file.name}
                        </div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">
                          {formatFileSize(file.size)}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Submit Button */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-neutral-900 dark:text-neutral-100">
                  Response Time Expectations
                </p>
                <ul className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 space-y-1">
                  <li>• Critical: 1 hour</li>
                  <li>• High: 4 hours</li>
                  <li>• Medium: 24 hours</li>
                  <li>• Low: 48 hours</li>
                </ul>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={submitting || !formData.subject || !formData.category || !formData.description || !formData.customerName || !formData.customerEmail}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Ticket
                </>
              )}
            </button>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default NewTicket;