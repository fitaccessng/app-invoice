import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, XCircle, AlertTriangle, Download, Eye } from 'lucide-react';
import Card from '../components/Card';
import Modal from '../components/Modal';
import NotificationBanner from '../components/NotificationBanner';

const InvoiceValidation = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [validationResult, setValidationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = [
        'application/xml',
        'text/xml',
        'application/ubl+xml'
      ];
      
      if (!allowedTypes.some(type => file.type === type || file.name.toLowerCase().endsWith('.xml'))) {
        alert('Please upload a valid XML/UBL file');
        return;
      }

      setUploadedFile(file);
      setValidationResult(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const event = { target: { files: [file] } };
      handleFileUpload(event);
    }
  };

  const validateInvoice = async () => {
    if (!uploadedFile) return;

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock validation result
      const isValid = Math.random() > 0.3; // 70% chance of being valid
      
      setValidationResult({
        isValid,
        invoice: {
          invoiceNumber: 'INV-2024-001234',
          supplierName: 'Tech Solutions Ltd',
          supplierTIN: '12345678-0001',
          buyerName: 'Enterprise Corp',
          buyerTIN: '87654321-0001',
          invoiceDate: '2024-11-05',
          totalAmount: 2500000.00,
          vatAmount: 375000.00,
          currency: 'NGN',
          irn: isValid ? 'IRN' + Math.random().toString(36).substr(2, 9).toUpperCase() : null
        },
        validation: {
          schemaValid: isValid,
          mandatoryFields: isValid ? 'All present' : 'Missing fields: Buyer TIN, VAT Amount',
          digitalSignature: isValid ? 'Valid' : 'Invalid or missing',
          taxCalculation: isValid ? 'Correct' : 'VAT calculation error',
          errors: isValid ? [] : [
            'Buyer TIN is required',
            'VAT amount calculation is incorrect',
            'Digital signature verification failed'
          ]
        },
        timestamps: {
          uploaded: new Date().toISOString(),
          validated: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateIRN = async () => {
    if (!validationResult?.isValid) return;

    try {
      // Simulate IRN generation
      const irn = 'IRN' + Math.random().toString(36).substr(2, 9).toUpperCase();
      setValidationResult(prev => ({
        ...prev,
        invoice: {
          ...prev.invoice,
          irn
        }
      }));
    } catch (error) {
      console.error('IRN generation failed:', error);
    }
  };

  const downloadResult = () => {
    const data = {
      file: uploadedFile?.name,
      ...validationResult
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `validation-result-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          Invoice Validation Engine
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Upload and validate XML/UBL 2.1 invoice files for compliance
        </p>
      </div>

      {/* Upload Section */}
      <Card className="p-8">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Upload Invoice File
        </h2>
        
        {!uploadedFile ? (
          <div
            className="border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-xl p-12 text-center hover:border-primary-400 dark:hover:border-primary-500 transition-colors cursor-pointer"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-12 h-12 text-neutral-400 dark:text-neutral-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
              Drop your invoice file here
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Or click to browse files
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Supported formats: XML, UBL 2.1
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xml,.ubl"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        ) : (
          <div className="border border-neutral-200 dark:border-neutral-700 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-neutral-100">
                    {uploadedFile.name}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {(uploadedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPreview(true)}
                  className="btn-secondary flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <button
                  onClick={() => {
                    setUploadedFile(null);
                    setValidationResult(null);
                  }}
                  className="btn-secondary"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        )}

        {uploadedFile && !validationResult && (
          <div className="mt-6">
            <button
              onClick={validateInvoice}
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Validating...' : 'Validate Invoice'}
            </button>
          </div>
        )}
      </Card>

      {/* Validation Results */}
      {validationResult && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Validation Results
            </h2>
            <div className="flex gap-2">
              <button
                onClick={downloadResult}
                className="btn-secondary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Report
              </button>
              {validationResult.isValid && !validationResult.invoice.irn && (
                <button
                  onClick={generateIRN}
                  className="btn-primary"
                >
                  Generate IRN
                </button>
              )}
            </div>
          </div>

          {/* Status Banner */}
          <div className="mb-6">
            {validationResult.isValid ? (
              <NotificationBanner
                type="success"
                title="Invoice Valid"
                message="Your invoice has passed all validation checks and is compliant."
                closeable={false}
              />
            ) : (
              <NotificationBanner
                type="error"
                title="Validation Failed"
                message="Your invoice has validation errors that need to be addressed."
                closeable={false}
              />
            )}
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
                Invoice Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Invoice Number:</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {validationResult.invoice.invoiceNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Date:</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {validationResult.invoice.invoiceDate}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Total Amount:</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    ₦{validationResult.invoice.totalAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">VAT Amount:</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    ₦{validationResult.invoice.vatAmount.toLocaleString()}
                  </span>
                </div>
                {validationResult.invoice.irn && (
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">IRN:</span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      {validationResult.invoice.irn}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
                Parties Information
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Supplier</p>
                  <p className="font-medium text-neutral-900 dark:text-neutral-100">
                    {validationResult.invoice.supplierName}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    TIN: {validationResult.invoice.supplierTIN}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Buyer</p>
                  <p className="font-medium text-neutral-900 dark:text-neutral-100">
                    {validationResult.invoice.buyerName}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    TIN: {validationResult.invoice.buyerTIN}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Validation Checks */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Validation Checks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Schema Validation', value: validationResult.validation.schemaValid },
                { label: 'Mandatory Fields', value: validationResult.validation.mandatoryFields },
                { label: 'Digital Signature', value: validationResult.validation.digitalSignature },
                { label: 'Tax Calculation', value: validationResult.validation.taxCalculation }
              ].map((check, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  {typeof check.value === 'boolean' ? (
                    check.value ? (
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                    )
                  ) : check.value.includes('Correct') || check.value.includes('Valid') || check.value.includes('All present') ? (
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  )}
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-neutral-100">
                      {check.label}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {typeof check.value === 'boolean' ? (check.value ? 'Valid' : 'Invalid') : check.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Errors */}
          {validationResult.validation.errors.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-red-600 dark:text-red-400 mb-4">
                Validation Errors
              </h3>
              <div className="space-y-2">
                {validationResult.validation.errors.map((error, index) => (
                  <div key={index} className="flex items-center gap-2 text-red-600 dark:text-red-400">
                    <XCircle className="w-4 h-4" />
                    <span className="text-sm">{error}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}

      {/* File Preview Modal */}
      <Modal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title="File Preview"
        size="lg"
      >
        <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 max-h-96 overflow-auto">
          <pre className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
            {uploadedFile ? 'XML content preview would be shown here...' : ''}
          </pre>
        </div>
      </Modal>
    </div>
  );
};

export default InvoiceValidation;