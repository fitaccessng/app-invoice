import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  X,
  Download,
  Eye
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

const InvoiceUpload = () => {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [validationResults, setValidationResults] = useState([]);
  const [isValidating, setIsValidating] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files.filter(file => {
      const validTypes = ['application/json', 'application/xml', 'text/xml', 'application/pdf'];
      return validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024; // 10MB limit
    });

    const newFiles = validFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploaded',
      uploadTime: new Date(),
      validationErrors: [],
      validationWarnings: []
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== id));
    setValidationResults(prev => prev.filter(result => result.fileId !== id));
  };

  const validateFiles = async () => {
    if (uploadedFiles.length === 0) return;

    setIsValidating(true);
    
    // Simulate validation process
    const results = await Promise.all(
      uploadedFiles.map(async (file) => {
        // Simulate validation delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        
        // Mock validation results
        const hasErrors = Math.random() < 0.3;
        const hasWarnings = Math.random() < 0.5;
        
        const errors = hasErrors ? [
          'Missing required field: Supplier TIN',
          'Invalid VAT calculation'
        ] : [];
        
        const warnings = hasWarnings ? [
          'Buyer TIN format should be verified',
          'Invoice date is in the future'
        ] : [];

        return {
          fileId: file.id,
          status: hasErrors ? 'invalid' : 'valid',
          errors,
          warnings,
          validatedAt: new Date(),
          irn: hasErrors ? null : `IRN${Date.now()}${Math.floor(Math.random() * 1000)}`
        };
      })
    );

    setValidationResults(results);
    setIsValidating(false);

    // Update file statuses
    setUploadedFiles(prev => prev.map(file => {
      const result = results.find(r => r.fileId === file.id);
      return {
        ...file,
        status: result?.status || 'uploaded',
        validationErrors: result?.errors || [],
        validationWarnings: result?.warnings || [],
        irn: result?.irn
      };
    }));
  };

  const getFileStatusIcon = (file) => {
    switch (file.status) {
      case 'valid':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'invalid':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <FileText className="w-5 h-5 text-neutral-600" />;
    }
  };

  const getFileStatusColor = (file) => {
    switch (file.status) {
      case 'valid':
        return 'border-green-300 bg-green-50 dark:bg-green-900/10';
      case 'invalid':
        return 'border-red-300 bg-red-50 dark:bg-red-900/10';
      default:
        return 'border-neutral-300 bg-neutral-50 dark:bg-neutral-800';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Upload Invoices
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Upload and validate e-invoices for processing
        </p>
      </div>

      {/* Upload Guidelines */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Upload Guidelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
              Supported Formats
            </h4>
            <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
              <li>• JSON (.json)</li>
              <li>• XML (.xml)</li>
              <li>• PDF (.pdf)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
              Requirements
            </h4>
            <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
              <li>• Maximum file size: 10MB</li>
              <li>• Valid supplier and buyer information</li>
              <li>• Correct VAT calculations</li>
              <li>• Proper invoice formatting</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* File Upload Area */}
      <Card className="p-6">
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
              : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-12 w-12 text-neutral-400 mb-4" />
          <div className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            Drop files here or click to upload
          </div>
          <div className="text-neutral-600 dark:text-neutral-400 mb-4">
            Supports JSON, XML, and PDF files up to 10MB
          </div>
          <input
            type="file"
            multiple
            accept=".json,.xml,.pdf"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <button className="btn-primary">
            Choose Files
          </button>
        </div>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Uploaded Files ({uploadedFiles.length})
            </h3>
            <div className="flex gap-3">
              <button
                onClick={validateFiles}
                disabled={isValidating || uploadedFiles.every(f => f.status !== 'uploaded')}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isValidating ? 'Validating...' : 'Validate All'}
              </button>
              <button
                onClick={() => navigate('/invoices')}
                className="btn-secondary"
              >
                View All Invoices
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className={`border rounded-lg p-4 ${getFileStatusColor(file)}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getFileStatusIcon(file)}
                    <div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {file.name}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        {formatFileSize(file.size)} • Uploaded {file.uploadTime.toLocaleTimeString()}
                        {file.irn && (
                          <span className="ml-2 font-mono">IRN: {file.irn}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {file.status === 'valid' && (
                      <>
                        <button
                          className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-red-600 transition-colors"
                      title="Remove File"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Validation Messages */}
                {(file.validationErrors.length > 0 || file.validationWarnings.length > 0) && (
                  <div className="mt-3 space-y-2">
                    {file.validationErrors.length > 0 && (
                      <div className="text-sm">
                        <div className="font-medium text-red-700 dark:text-red-400 mb-1">
                          Validation Errors:
                        </div>
                        <ul className="list-disc list-inside text-red-600 dark:text-red-400 space-y-1">
                          {file.validationErrors.map((error, index) => (
                            <li key={index}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {file.validationWarnings.length > 0 && (
                      <div className="text-sm">
                        <div className="font-medium text-yellow-700 dark:text-yellow-400 mb-1">
                          Warnings:
                        </div>
                        <ul className="list-disc list-inside text-yellow-600 dark:text-yellow-400 space-y-1">
                          {file.validationWarnings.map((warning, index) => (
                            <li key={index}>{warning}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Upload Statistics */}
      {uploadedFiles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {uploadedFiles.filter(f => f.status === 'valid').length}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Valid</div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {uploadedFiles.filter(f => f.status === 'invalid').length}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Invalid</div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {uploadedFiles.filter(f => f.status === 'uploaded').length}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Pending</div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InvoiceUpload;