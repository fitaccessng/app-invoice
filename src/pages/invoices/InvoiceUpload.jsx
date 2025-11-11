import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Download,
  Eye,
  Settings,
  Shield,
  Hash,
  FileX,
  RefreshCw
} from 'lucide-react';
import Card from '../../components/Card';

const InvoiceUpload = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [validationResults, setValidationResults] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = (selectedFiles) => {
    const newFiles = Array.from(selectedFiles).map(file => ({
      id: Date.now() + Math.random(),
      file,
      status: 'pending', // pending, validating, valid, invalid, processing, signed
      validationResult: null,
      irn: null,
      errors: [],
      warnings: []
    }));
    
    setFiles(prev => [...prev, ...newFiles]);
    
    // Auto-validate files
    newFiles.forEach(validateFile);
  };

  const validateFile = async (fileItem) => {
    setFiles(prev => prev.map(f => 
      f.id === fileItem.id 
        ? { ...f, status: 'validating' }
        : f
    ));

    try {
      // Simulate file reading and validation
      const fileContent = await readFileContent(fileItem.file);
      const validator = new InvoiceValidator();
      const validationResult = await validator.validateInvoice(fileContent);

      setFiles(prev => prev.map(f => 
        f.id === fileItem.id 
          ? { 
              ...f, 
              status: validationResult.isValid ? 'valid' : 'invalid',
              validationResult,
              errors: validationResult.errors || [],
              warnings: validationResult.warnings || []
            }
          : f
      ));
    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id 
          ? { 
              ...f, 
              status: 'invalid',
              errors: [{ message: 'Failed to validate file: ' + error.message }]
            }
          : f
      ));
    }
  };

  const readFileContent = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const generateIRN = async (fileItem) => {
    setFiles(prev => prev.map(f => 
      f.id === fileItem.id 
        ? { ...f, status: 'processing' }
        : f
    ));

    try {
      const processor = new InvoiceProcessor();
      const irn = await processor.generateIRN(fileItem.validationResult.parsedData);
      
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id 
          ? { ...f, irn, status: 'valid' }
          : f
      ));
    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id 
          ? { 
              ...f, 
              status: 'invalid',
              errors: [...f.errors, { message: 'Failed to generate IRN: ' + error.message }]
            }
          : f
      ));
    }
  };

  const signInvoice = async (fileItem) => {
    setFiles(prev => prev.map(f => 
      f.id === fileItem.id 
        ? { ...f, status: 'processing' }
        : f
    ));

    try {
      const processor = new InvoiceProcessor();
      const signedData = await processor.signInvoice(fileItem.validationResult.parsedData, fileItem.irn);
      
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id 
          ? { ...f, status: 'signed', signedData }
          : f
      ));
    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id 
          ? { 
              ...f, 
              status: 'invalid',
              errors: [...f.errors, { message: 'Failed to sign invoice: ' + error.message }]
            }
          : f
      ));
    }
  };

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'validating':
      case 'processing':
        return <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'valid':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'invalid':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'signed':
        return <Shield className="w-5 h-5 text-green-600" />;
      default:
        return <FileText className="w-5 h-5 text-neutral-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pending Validation';
      case 'validating':
        return 'Validating...';
      case 'processing':
        return 'Processing...';
      case 'valid':
        return 'Valid Invoice';
      case 'invalid':
        return 'Invalid Invoice';
      case 'signed':
        return 'Digitally Signed';
      default:
        return 'Unknown Status';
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Invoice Upload & Validation
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Upload XML/UBL invoices for validation, IRN generation, and digital signing
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Validation Settings
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Templates
          </button>
        </div>
      </div>

      {/* Upload Area */}
      <Card className="p-8">
        <div
          className={`
            border-2 border-dashed rounded-lg p-8 text-center transition-colors
            ${dragOver 
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10' 
              : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-400'
            }
          `}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Upload Invoice Files
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Drag and drop your XML or UBL files here, or click to browse
              </p>
              
              <input
                type="file"
                multiple
                accept=".xml,.ubl"
                onChange={(e) => handleFileSelect(e.target.files)}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="btn-primary cursor-pointer inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Choose Files
              </label>
            </div>
            
            <div className="text-sm text-neutral-500 dark:text-neutral-400">
              <p>Supported formats: XML, UBL 2.1</p>
              <p>Maximum file size: 10MB per file</p>
            </div>
          </div>
        </div>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Uploaded Files ({files.length})
            </h3>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setFiles([])}
                className="btn-secondary text-sm"
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {files.map((fileItem) => (
              <div
                key={fileItem.id}
                className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-4"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(fileItem.status)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                          {fileItem.file.name}
                        </h4>
                        <div className="flex items-center gap-4 mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                          <span>{formatFileSize(fileItem.file.size)}</span>
                          <span>•</span>
                          <span className={`
                            font-medium
                            ${fileItem.status === 'valid' || fileItem.status === 'signed' ? 'text-green-600 dark:text-green-400' : ''}
                            ${fileItem.status === 'invalid' ? 'text-red-600 dark:text-red-400' : ''}
                            ${fileItem.status === 'processing' || fileItem.status === 'validating' ? 'text-blue-600 dark:text-blue-400' : ''}
                          `}>
                            {getStatusText(fileItem.status)}
                          </span>
                          {fileItem.irn && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                                <Hash className="w-3 h-3" />
                                IRN: {fileItem.irn.slice(0, 8)}...
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {fileItem.status === 'valid' && !fileItem.irn && (
                          <button
                            onClick={() => generateIRN(fileItem)}
                            className="btn-primary text-sm px-3 py-1"
                          >
                            Generate IRN
                          </button>
                        )}
                        
                        {fileItem.status === 'valid' && fileItem.irn && fileItem.status !== 'signed' && (
                          <button
                            onClick={() => signInvoice(fileItem)}
                            className="btn-primary text-sm px-3 py-1 flex items-center gap-1"
                          >
                            <Shield className="w-3 h-3" />
                            Sign Invoice
                          </button>
                        )}
                        
                        <button
                          onClick={() => removeFile(fileItem.id)}
                          className="btn-secondary text-sm px-3 py-1 flex items-center gap-1"
                        >
                          <FileX className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Validation Details */}
                    {fileItem.validationResult && (
                      <div className="mt-4 space-y-3">
                        {fileItem.validationResult.parsedData && (
                          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-3">
                            <h5 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                              Invoice Details
                            </h5>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                              <div>
                                <span className="text-neutral-600 dark:text-neutral-400">Invoice ID:</span>
                                <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                  {fileItem.validationResult.parsedData.invoiceId || 'N/A'}
                                </div>
                              </div>
                              <div>
                                <span className="text-neutral-600 dark:text-neutral-400">Amount:</span>
                                <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                  ₦{fileItem.validationResult.parsedData.totalAmount?.toLocaleString() || 'N/A'}
                                </div>
                              </div>
                              <div>
                                <span className="text-neutral-600 dark:text-neutral-400">VAT:</span>
                                <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                  ₦{fileItem.validationResult.parsedData.vatAmount?.toLocaleString() || 'N/A'}
                                </div>
                              </div>
                              <div>
                                <span className="text-neutral-600 dark:text-neutral-400">Supplier:</span>
                                <div className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
                                  {fileItem.validationResult.parsedData.supplierName || 'N/A'}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Errors */}
                        {fileItem.errors.length > 0 && (
                          <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-3">
                            <h5 className="text-sm font-medium text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4" />
                              Validation Errors ({fileItem.errors.length})
                            </h5>
                            <ul className="space-y-1 text-sm text-red-800 dark:text-red-200">
                              {fileItem.errors.map((error, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span className="text-red-500 mt-1">•</span>
                                  <span>{error.message}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Warnings */}
                        {fileItem.warnings.length > 0 && (
                          <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                            <h5 className="text-sm font-medium text-yellow-900 dark:text-yellow-100 mb-2 flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4" />
                              Warnings ({fileItem.warnings.length})
                            </h5>
                            <ul className="space-y-1 text-sm text-yellow-800 dark:text-yellow-200">
                              {fileItem.warnings.map((warning, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span className="text-yellow-500 mt-1">•</span>
                                  <span>{warning.message}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Success for signed invoices */}
                        {fileItem.status === 'signed' && (
                          <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg p-3">
                            <h5 className="text-sm font-medium text-green-900 dark:text-green-100 mb-2 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4" />
                              Invoice Successfully Signed
                            </h5>
                            <p className="text-sm text-green-800 dark:text-green-200">
                              Your invoice has been digitally signed and is ready for submission to the tax authority.
                            </p>
                            <div className="mt-2 flex gap-2">
                              <button className="btn-secondary text-sm px-3 py-1 flex items-center gap-1">
                                <Download className="w-3 h-3" />
                                Download Signed
                              </button>
                              <button className="btn-primary text-sm px-3 py-1">
                                Submit to FIRS
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Validation Guidelines */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Validation Guidelines
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3">
              Required Fields
            </h4>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                Invoice ID and Date
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                Supplier TIN and Name
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                Buyer TIN and Name
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                Line items with descriptions
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                Tax calculations (VAT 7.5%)
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                Total amount and currency
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3">
              Compliance Checks
            </h4>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                UBL 2.1 Schema Validation
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                Nigerian TIN Format
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                VAT Calculation Accuracy
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                Currency Code (NGN)
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                Date Format Validation
              </li>
              <li className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-blue-500 mt-0.5" />
                FIRS Compliance Rules
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default InvoiceUpload;