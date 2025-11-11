// ============================================================================
// BUSINESS LOGIC SERVICE - FRONTEND-ONLY MODE (NO BACKEND API CONNECTIONS)
// ============================================================================
// This service contains all business logic for validation, processing, and
// data generation. All operations are performed client-side with no external
// API calls or backend connections. Mock data is generated to simulate
// realistic business scenarios.
// ============================================================================

// Invoice validation business logic
export class InvoiceValidator {
  static validateInvoiceStructure(invoice) {
    const errors = [];
    const warnings = [];

    // Required fields validation
    if (!invoice.supplierTIN || !/^\d{8}-\d{4}$/.test(invoice.supplierTIN)) {
      errors.push('Invalid Supplier TIN format. Must be XXXXXXXX-XXXX');
    }

    if (!invoice.buyerTIN || !/^\d{8}-\d{4}$/.test(invoice.buyerTIN)) {
      errors.push('Invalid Buyer TIN format. Must be XXXXXXXX-XXXX');
    }

    if (!invoice.issueDate || new Date(invoice.issueDate) > new Date()) {
      warnings.push('Invoice date is in the future');
    }

    if (!invoice.items || !Array.isArray(invoice.items) || invoice.items.length === 0) {
      errors.push('Invoice must contain at least one line item');
    }

    // VAT validation
    if (invoice.items) {
      const calculatedVAT = this.calculateVAT(invoice.items);
      const declaredVAT = parseFloat(invoice.vatAmount || 0);
      
      if (Math.abs(calculatedVAT - declaredVAT) > 0.01) {
        errors.push(`VAT calculation mismatch. Expected: ${calculatedVAT.toFixed(2)}, Declared: ${declaredVAT.toFixed(2)}`);
      }
    }

    // Line items validation
    if (invoice.items) {
      invoice.items.forEach((item, index) => {
        if (!item.description || item.description.trim().length === 0) {
          errors.push(`Line item ${index + 1}: Description is required`);
        }
        
        if (!item.quantity || item.quantity <= 0) {
          errors.push(`Line item ${index + 1}: Quantity must be greater than 0`);
        }
        
        if (!item.unitPrice || item.unitPrice <= 0) {
          errors.push(`Line item ${index + 1}: Unit price must be greater than 0`);
        }
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  static calculateVAT(items, vatRate = 0.075) { // 7.5% VAT rate for Nigeria
    const subtotal = items.reduce((sum, item) => {
      return sum + (parseFloat(item.quantity || 0) * parseFloat(item.unitPrice || 0));
    }, 0);
    
    return subtotal * vatRate;
  }

  static generateIRN(invoice) {
    // IRN format: IRN + YYYYMMDD + 6-digit sequence
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const sequence = Math.floor(Math.random() * 900000) + 100000; // 6-digit random
    return `IRN${date}${sequence}`;
  }

  static validateComplianceFrameworks(invoice) {
    const compliance = {
      ndpc: { compliant: true, issues: [] },
      nitda: { compliant: true, issues: [] },
      iso27001: { compliant: true, issues: [] }
    };

    // NDPC compliance checks
    if (!invoice.dataProcessingConsent) {
      compliance.ndpc.compliant = false;
      compliance.ndpc.issues.push('Data processing consent not obtained');
    }

    // NITDA compliance checks
    if (!invoice.digitalSignature) {
      compliance.nitda.compliant = false;
      compliance.nitda.issues.push('Digital signature required for NITDA compliance');
    }

    // ISO 27001 compliance checks
    if (!invoice.encryptionLevel || invoice.encryptionLevel < 256) {
      compliance.iso27001.compliant = false;
      compliance.iso27001.issues.push('Minimum 256-bit encryption required');
    }

    return compliance;
  }
}

// TIN validation service
export class TINValidator {
  static async validateTIN(tin) {
    // Simulate API call to FIRS TIN validation service
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = /^\d{8}-\d{4}$/.test(tin);
        const mockCompanies = {
          '12345678-0001': { name: 'Tech Solutions Ltd', status: 'active', sector: 'Technology' },
          '87654321-0001': { name: 'Enterprise Corp', status: 'active', sector: 'Manufacturing' },
          '23456789-0001': { name: 'Digital Services Inc', status: 'active', sector: 'Services' }
        };

        if (isValid && mockCompanies[tin]) {
          resolve({
            valid: true,
            company: mockCompanies[tin]
          });
        } else {
          resolve({
            valid: false,
            error: 'TIN not found in FIRS database'
          });
        }
      }, 500);
    });
  }
}

// Invoice processing service
export class InvoiceProcessor {
  static async processInvoice(invoiceData) {
    try {
      // Step 1: Validate structure
      const structureValidation = InvoiceValidator.validateInvoiceStructure(invoiceData);
      if (!structureValidation.isValid) {
        return {
          success: false,
          status: 'invalid',
          errors: structureValidation.errors,
          warnings: structureValidation.warnings
        };
      }

      // Step 2: Validate TINs
      const supplierValidation = await TINValidator.validateTIN(invoiceData.supplierTIN);
      const buyerValidation = await TINValidator.validateTIN(invoiceData.buyerTIN);

      if (!supplierValidation.valid || !buyerValidation.valid) {
        return {
          success: false,
          status: 'invalid',
          errors: [
            ...(supplierValidation.valid ? [] : [`Supplier TIN invalid: ${supplierValidation.error}`]),
            ...(buyerValidation.valid ? [] : [`Buyer TIN invalid: ${buyerValidation.error}`])
          ]
        };
      }

      // Step 3: Check compliance
      const complianceCheck = InvoiceValidator.validateComplianceFrameworks(invoiceData);
      const hasComplianceIssues = Object.values(complianceCheck).some(framework => !framework.compliant);

      // Step 4: Generate IRN if valid
      const irn = InvoiceValidator.generateIRN(invoiceData);

      // Step 5: Calculate final amounts
      const vatAmount = InvoiceValidator.calculateVAT(invoiceData.items);
      const subtotal = invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
      const totalAmount = subtotal + vatAmount;

      return {
        success: true,
        status: hasComplianceIssues ? 'validated_with_warnings' : 'validated',
        irn,
        calculatedAmounts: {
          subtotal,
          vatAmount,
          totalAmount
        },
        complianceCheck,
        warnings: structureValidation.warnings,
        supplierInfo: supplierValidation.company,
        buyerInfo: buyerValidation.company
      };

    } catch (error) {
      return {
        success: false,
        status: 'error',
        errors: [`Processing failed: ${error.message}`]
      };
    }
  }
}

// Compliance scoring engine
export class ComplianceEngine {
  static calculateFrameworkScore(framework, assessmentData) {
    const weights = {
      ndpc: {
        dataProtection: 0.3,
        consentManagement: 0.25,
        auditTrail: 0.2,
        incidentResponse: 0.25
      },
      nitda: {
        digitalIdentity: 0.3,
        dataLocalization: 0.25,
        cyberSecurity: 0.25,
        technicalStandards: 0.2
      },
      iso27001: {
        informationSecurity: 0.35,
        riskManagement: 0.25,
        businessContinuity: 0.2,
        complianceMonitoring: 0.2
      }
    };

    const frameworkWeights = weights[framework];
    if (!frameworkWeights || !assessmentData) return 0;

    let totalScore = 0;
    for (const [criterion, weight] of Object.entries(frameworkWeights)) {
      const criterionScore = assessmentData[criterion] || 0;
      totalScore += criterionScore * weight;
    }

    return Math.round(totalScore);
  }

  static getComplianceGaps(currentScores, targetScores = { ndpc: 95, nitda: 90, iso27001: 85 }) {
    const gaps = [];
    
    for (const [framework, targetScore] of Object.entries(targetScores)) {
      const currentScore = currentScores[framework] || 0;
      if (currentScore < targetScore) {
        gaps.push({
          framework,
          currentScore,
          targetScore,
          gap: targetScore - currentScore,
          priority: this.calculateGapPriority(framework, targetScore - currentScore)
        });
      }
    }

    return gaps.sort((a, b) => b.priority - a.priority);
  }

  static calculateGapPriority(framework, gap) {
    const frameworkPriority = { ndpc: 1.0, nitda: 0.9, iso27001: 0.8 };
    const gapWeight = gap / 100;
    return (frameworkPriority[framework] || 0.5) * gapWeight * 100;
  }
}

// Risk assessment engine
export class RiskEngine {
  static assessSecurityRisk(threatData) {
    const riskFactors = {
      loginFailures: this.normalizeMetric(threatData.failedLogins, 0, 100, true),
      vulnerabilities: this.normalizeMetric(threatData.openVulnerabilities, 0, 20, true),
      patchLevel: this.normalizeMetric(threatData.patchCoverage, 0, 100, false),
      mfaAdoption: this.normalizeMetric(threatData.mfaAdoption, 0, 100, false),
      accessControls: this.normalizeMetric(threatData.accessControlScore, 0, 100, false)
    };

    const weights = {
      loginFailures: 0.2,
      vulnerabilities: 0.3,
      patchLevel: 0.2,
      mfaAdoption: 0.15,
      accessControls: 0.15
    };

    let riskScore = 0;
    for (const [factor, weight] of Object.entries(weights)) {
      riskScore += (riskFactors[factor] || 0) * weight;
    }

    return {
      score: Math.round(riskScore),
      level: this.getRiskLevel(riskScore),
      recommendations: this.generateSecurityRecommendations(riskFactors)
    };
  }

  static normalizeMetric(value, min, max, higherIsBad = false) {
    const normalized = (value - min) / (max - min);
    return higherIsBad ? (1 - normalized) * 100 : normalized * 100;
  }

  static getRiskLevel(score) {
    if (score >= 80) return 'low';
    if (score >= 60) return 'medium';
    if (score >= 40) return 'high';
    return 'critical';
  }

  static generateSecurityRecommendations(riskFactors) {
    const recommendations = [];

    if (riskFactors.loginFailures < 70) {
      recommendations.push({
        priority: 'high',
        action: 'Implement additional login security measures',
        description: 'High number of failed login attempts detected'
      });
    }

    if (riskFactors.vulnerabilities < 60) {
      recommendations.push({
        priority: 'critical',
        action: 'Address open security vulnerabilities',
        description: 'Multiple unpatched vulnerabilities found'
      });
    }

    if (riskFactors.mfaAdoption < 80) {
      recommendations.push({
        priority: 'medium',
        action: 'Increase MFA adoption rate',
        description: 'Multi-factor authentication not widely adopted'
      });
    }

    return recommendations;
  }
}

// Analytics engine
export class AnalyticsEngine {
  static calculateGrowthRate(current, previous) {
    if (!previous || previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  }

  static generateTrendAnalysis(dataPoints, timeframe = 'monthly') {
    if (!dataPoints || dataPoints.length < 2) return null;

    const trends = [];
    for (let i = 1; i < dataPoints.length; i++) {
      const current = dataPoints[i];
      const previous = dataPoints[i - 1];
      
      trends.push({
        period: current.period,
        value: current.value,
        change: current.value - previous.value,
        percentChange: this.calculateGrowthRate(current.value, previous.value),
        trend: current.value > previous.value ? 'up' : current.value < previous.value ? 'down' : 'stable'
      });
    }

    return trends;
  }

  static calculateBusinessMetrics(invoiceData) {
    const totalValue = invoiceData.reduce((sum, inv) => sum + inv.totalAmount, 0);
    const totalCount = invoiceData.length;
    const averageValue = totalCount > 0 ? totalValue / totalCount : 0;

    const sectorBreakdown = invoiceData.reduce((sectors, inv) => {
      const sector = inv.sector || 'Unknown';
      sectors[sector] = (sectors[sector] || 0) + inv.totalAmount;
      return sectors;
    }, {});

    const topClients = Object.entries(
      invoiceData.reduce((clients, inv) => {
        const client = inv.buyerName || 'Unknown';
        if (!clients[client]) {
          clients[client] = { name: client, count: 0, value: 0 };
        }
        clients[client].count += 1;
        clients[client].value += inv.totalAmount;
        return clients;
      }, {})
    ).map(([name, data]) => data)
     .sort((a, b) => b.value - a.value)
     .slice(0, 10);

    return {
      totalValue,
      totalCount,
      averageValue,
      sectorBreakdown,
      topClients
    };
  }
}

// Security & Incident Response Services
export class SecurityService {
  async getSecurityMetrics() {
    // Simulate API call to get security metrics
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      overview: {
        totalIncidents: 23,
        openIncidents: 4,
        criticalIncidents: 1,
        resolvedThisMonth: 19,
        averageResolutionTime: 4.2,
        lastSecurityAudit: '2024-10-15',
        complianceScore: 94.8,
      },
      // Additional security metrics would be included here
    };
  }

  async getSecurityAlerts() {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      {
        id: 'ALT-001',
        type: 'Failed Login Attempt',
        severity: 'medium',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        description: 'Multiple failed login attempts from IP 192.168.1.45',
        status: 'investigating'
      }
    ];
  }
}

export class IncidentService {
  async getIncidents() {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      {
        id: 'INC-0001',
        title: 'Data Breach - Investigation',
        type: 'Data Breach',
        severity: 'critical',
        status: 'open',
        reportedBy: 'Security Team',
        reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
        description: 'Potential unauthorized access to customer database detected.',
        affectedSystems: ['Database', 'API Gateway'],
        dpoNotified: true
      }
    ];
  }

  async createIncident(incidentData) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      success: true,
      incidentId: `INC-${Date.now()}`,
      message: 'Incident created successfully'
    };
  }

  async updateIncident(incidentId, updates) {
    await new Promise(resolve => setTimeout(resolve, 600));
    return {
      success: true,
      message: 'Incident updated successfully'
    };
  }
}

export class VAPTService {
  async getVAPTReports() {
    await new Promise(resolve => setTimeout(resolve, 700));
    return [
      {
        id: 'VAPT-0001',
        title: 'Penetration Testing Report - Q4 2024',
        vendor: 'CyberSec Nigeria Ltd',
        testDate: new Date('2024-10-15'),
        status: 'approved',
        findings: {
          critical: 0,
          high: 2,
          medium: 5,
          low: 12,
          informational: 8
        },
        riskScore: 87.5
      }
    ];
  }

  async uploadVAPTReport(reportData) {
    await new Promise(resolve => setTimeout(resolve, 1200));
    return {
      success: true,
      reportId: `VAPT-${Date.now()}`,
      message: 'VAPT report uploaded successfully'
    };
  }
}

export class RiskService {
  async getRisks() {
    await new Promise(resolve => setTimeout(resolve, 800));
    return [
      {
        id: 'RISK-0001',
        title: 'Unauthorized Data Access',
        category: 'Cyber Security',
        probability: 4,
        impact: 5,
        riskScore: 20,
        status: 'open',
        owner: 'Security Manager',
        nextReview: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    ];
  }

  async getRiskMetrics() {
    await new Promise(resolve => setTimeout(resolve, 600));
    return {
      overview: {
        totalRisks: 47,
        criticalRisks: 5,
        highRisks: 12,
        averageRiskScore: 6.4,
        overdueActions: 8
      },
      categories: {
        'Cyber Security': { count: 15, avgScore: 7.2 },
        'Data Privacy': { count: 12, avgScore: 6.8 },
        'Compliance': { count: 8, avgScore: 5.9 }
      }
    };
  }
}

export class SecurityMonitoringService {
  async getMonitoringData(timeframe = '24h') {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      overview: {
        systemHealth: 98.7,
        activeThreats: 3,
        blockedAttacks: 127,
        uptime: 99.94,
        responseTime: 145,
        totalEvents: 45234
      },
      systemStatus: {
        webApplication: { status: 'healthy', responseTime: 120, uptime: 99.98 },
        apiGateway: { status: 'healthy', responseTime: 85, uptime: 99.95 },
        database: { status: 'warning', responseTime: 250, uptime: 99.87 }
      }
    };
  }

  async getSecurityEvents(filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      {
        id: 'EVT-001',
        type: 'Authentication',
        severity: 'info',
        timestamp: new Date(),
        source: 'Login System',
        description: 'User login successful'
      }
    ];
  }
}

export class AlertService {
  async getActiveAlerts() {
    await new Promise(resolve => setTimeout(resolve, 400));
    return [
      {
        id: 'ALT-001',
        type: 'Failed Login Attempt',
        severity: 'medium',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        source: 'Authentication Service',
        status: 'active'
      }
    ];
  }

  async acknowledgeAlert(alertId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true, message: 'Alert acknowledged' };
  }
}

// Fraud Detection Service for Tax Smart module
export class FraudDetectionService {
  static instance = null;

  constructor() {
    if (FraudDetectionService.instance) {
      return FraudDetectionService.instance;
    }
    FraudDetectionService.instance = this;
  }

  // Get fraud analytics overview
  async getFraudAnalytics(timeframe = '30d') {
    try {
      await this.simulateAPICall();
      return this.generateFraudAnalytics(timeframe);
    } catch (error) {
      throw new Error(`Failed to fetch fraud analytics: ${error.message}`);
    }
  }

  // Get active fraud alerts
  async getActiveAlerts() {
    try {
      await this.simulateAPICall();
      return this.generateAlerts();
    } catch (error) {
      throw new Error(`Failed to fetch alerts: ${error.message}`);
    }
  }

  // Get detected fraud patterns
  async getDetectedPatterns() {
    try {
      await this.simulateAPICall();
      return this.generatePatterns();
    } catch (error) {
      throw new Error(`Failed to fetch patterns: ${error.message}`);
    }
  }

  // Run Benford's Law analysis
  async runBenfordsLawAnalysis(transactions) {
    const firstDigitCounts = Array(9).fill(0);
    const expectedBenfordDistribution = [
      0.301, 0.176, 0.125, 0.097, 0.079, 0.067, 0.058, 0.051, 0.046
    ];

    transactions.forEach(transaction => {
      const firstDigit = parseInt(String(transaction.amount)[0]);
      if (firstDigit >= 1 && firstDigit <= 9) {
        firstDigitCounts[firstDigit - 1]++;
      }
    });

    const total = firstDigitCounts.reduce((sum, count) => sum + count, 0);
    const actualDistribution = firstDigitCounts.map(count => count / total);
    
    // Calculate chi-square test statistic
    let chiSquare = 0;
    for (let i = 0; i < 9; i++) {
      const expected = expectedBenfordDistribution[i] * total;
      chiSquare += Math.pow(firstDigitCounts[i] - expected, 2) / expected;
    }

    return {
      chiSquare,
      pValue: this.calculatePValue(chiSquare, 8), // 8 degrees of freedom
      deviations: actualDistribution.map((actual, i) => 
        Math.abs(actual - expectedBenfordDistribution[i])
      ),
      suspiciousTransactions: this.identifySuspiciousTransactions(transactions, actualDistribution, expectedBenfordDistribution)
    };
  }

  // Machine Learning Anomaly Detection
  async runMLAnomalyDetection(transactions) {
    // Simplified ML anomaly detection simulation
    const features = transactions.map(t => [
      t.amount,
      new Date(t.date).getDay(), // Day of week
      new Date(t.date).getHours(), // Hour of day
      t.vatAmount || 0,
      t.whtAmount || 0
    ]);

    const anomalies = [];
    const threshold = 2.5; // Standard deviations

    // Calculate z-scores for amount
    const amounts = features.map(f => f[0]);
    const meanAmount = amounts.reduce((sum, a) => sum + a, 0) / amounts.length;
    const stdAmount = Math.sqrt(amounts.reduce((sum, a) => sum + Math.pow(a - meanAmount, 2), 0) / amounts.length);

    transactions.forEach((transaction, index) => {
      const zScore = Math.abs((transaction.amount - meanAmount) / stdAmount);
      if (zScore > threshold) {
        anomalies.push({
          transaction,
          anomalyScore: zScore,
          reason: 'Amount outlier',
          confidence: Math.min(95, 50 + (zScore - threshold) * 15)
        });
      }
    });

    return anomalies;
  }

  // Network Analysis for detecting relationships
  async runNetworkAnalysis(transactions) {
    const entityGraph = {};
    const suspiciousConnections = [];

    // Build entity relationship graph
    transactions.forEach(transaction => {
      const buyerId = transaction.buyerId;
      const sellerId = transaction.sellerId;

      if (!entityGraph[buyerId]) entityGraph[buyerId] = { connections: new Set(), transactions: [] };
      if (!entityGraph[sellerId]) entityGraph[sellerId] = { connections: new Set(), transactions: [] };

      entityGraph[buyerId].connections.add(sellerId);
      entityGraph[sellerId].connections.add(buyerId);
      entityGraph[buyerId].transactions.push(transaction);
      entityGraph[sellerId].transactions.push(transaction);
    });

    // Detect suspicious patterns
    Object.entries(entityGraph).forEach(([entityId, data]) => {
      // Check for entities with unusually high connectivity
      if (data.connections.size > 50) {
        suspiciousConnections.push({
          entityId,
          pattern: 'High connectivity',
          connectionCount: data.connections.size,
          riskScore: Math.min(10, data.connections.size / 10),
          description: 'Entity has unusually high number of trading partners'
        });
      }

      // Check for circular trading patterns
      const circularPatterns = this.detectCircularTrading(entityId, entityGraph);
      if (circularPatterns.length > 0) {
        suspiciousConnections.push({
          entityId,
          pattern: 'Circular trading',
          circles: circularPatterns,
          riskScore: circularPatterns.length * 2,
          description: 'Entity involved in potential circular trading schemes'
        });
      }
    });

    return suspiciousConnections;
  }

  // Time Series Analysis for temporal patterns
  async runTimeSeriesAnalysis(transactions) {
    const patterns = [];
    const dailyTransactions = {};

    // Group transactions by date
    transactions.forEach(transaction => {
      const date = new Date(transaction.date).toISOString().split('T')[0];
      if (!dailyTransactions[date]) dailyTransactions[date] = [];
      dailyTransactions[date].push(transaction);
    });

    // Detect weekend anomalies
    const weekendTransactions = [];
    const weekdayTransactions = [];

    Object.entries(dailyTransactions).forEach(([date, dayTransactions]) => {
      const dayOfWeek = new Date(date).getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        weekendTransactions.push(...dayTransactions);
      } else {
        weekdayTransactions.push(...dayTransactions);
      }
    });

    const avgWeekdayAmount = weekdayTransactions.reduce((sum, t) => sum + t.amount, 0) / weekdayTransactions.length;
    const avgWeekendAmount = weekendTransactions.reduce((sum, t) => sum + t.amount, 0) / weekendTransactions.length;

    if (avgWeekendAmount > avgWeekdayAmount * 1.5) {
      patterns.push({
        type: 'Weekend spike',
        description: 'Unusually high transaction amounts on weekends',
        weekendAvg: avgWeekendAmount,
        weekdayAvg: avgWeekdayAmount,
        ratio: avgWeekendAmount / avgWeekdayAmount,
        riskScore: Math.min(10, (avgWeekendAmount / avgWeekdayAmount - 1) * 5)
      });
    }

    return patterns;
  }

  // Helper methods
  detectCircularTrading(startEntity, graph, visited = new Set(), path = []) {
    if (visited.has(startEntity)) {
      return path.length > 2 ? [path] : [];
    }

    visited.add(startEntity);
    path.push(startEntity);

    const circles = [];
    if (graph[startEntity] && graph[startEntity].connections) {
      graph[startEntity].connections.forEach(connectedEntity => {
        if (path.includes(connectedEntity) && path.length > 2) {
          circles.push([...path, connectedEntity]);
        } else if (!visited.has(connectedEntity)) {
          circles.push(...this.detectCircularTrading(connectedEntity, graph, new Set(visited), [...path]));
        }
      });
    }

    return circles;
  }

  calculatePValue(chiSquare, degreesOfFreedom) {
    // Simplified p-value calculation (normally would use proper statistical library)
    if (chiSquare > 20) return 0.01; // Highly significant
    if (chiSquare > 15) return 0.05; // Significant
    if (chiSquare > 10) return 0.1;  // Marginally significant
    return 0.2; // Not significant
  }

  identifySuspiciousTransactions(transactions, actual, expected) {
    const suspicious = [];
    transactions.forEach(transaction => {
      const firstDigit = parseInt(String(transaction.amount)[0]);
      if (firstDigit >= 1 && firstDigit <= 9) {
        const digitIndex = firstDigit - 1;
        const deviation = Math.abs(actual[digitIndex] - expected[digitIndex]);
        if (deviation > 0.05) { // 5% deviation threshold
          suspicious.push({
            ...transaction,
            suspicionReason: `First digit ${firstDigit} appears more frequently than expected`,
            deviation: deviation
          });
        }
      }
    });
    return suspicious;
  }

  generateFraudAnalytics(timeframe) {
    // Return mock data structure (would be replaced with real analytics)
    return {
      overview: {
        totalTransactions: 45234,
        flaggedTransactions: 127,
        confirmedFraud: 8,
        falsePositives: 15,
        potentialSavings: 25600000,
        accuracyRate: 94.2,
        riskScore: 6.8,
        trendsImprovement: 12.3
      },
      algorithms: {
        benfordsLaw: { accuracy: 89.5, detections: 23, status: 'active' },
        mlAnomaly: { accuracy: 92.8, detections: 41, status: 'active' },
        networkAnalysis: { accuracy: 87.2, detections: 15, status: 'active' },
        timeSeriesAnalysis: { accuracy: 85.4, detections: 8, status: 'active' }
      }
    };
  }

  generateAlerts() {
    // Return mock alerts (would be replaced with real data)
    return Array.from({ length: 12 }, (_, i) => ({
      id: `FRA-${String(i + 1).padStart(4, '0')}`,
      type: 'Under-reporting detected',
      severity: ['critical', 'high', 'medium', 'low'][Math.floor(Math.random() * 4)],
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      confidence: Math.random() * 30 + 70
    }));
  }

  generatePatterns() {
    // Return mock patterns (would be replaced with real data)
    return [
      {
        id: 'PAT-001',
        name: 'Weekend High-Value Transactions',
        confidence: 87.3,
        riskLevel: 'medium',
        frequency: 23
      }
    ];
  }

  async simulateAPICall() {
    return new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
  }
}

// Analytics Engine for comprehensive platform analytics
export class AnalyticsEngine {
  static instance = null;

  constructor() {
    if (AnalyticsEngine.instance) {
      return AnalyticsEngine.instance;
    }
    AnalyticsEngine.instance = this;
  }

  // Get platform metrics dashboard data
  async getPlatformMetrics(timeframe = '30d') {
    try {
      await this.simulateAPICall();
      return this.generatePlatformMetrics(timeframe);
    } catch (error) {
      throw new Error(`Failed to fetch platform metrics: ${error.message}`);
    }
  }

  // Get compliance readiness analytics
  async getComplianceAnalytics() {
    try {
      await this.simulateAPICall();
      return this.generateComplianceAnalytics();
    } catch (error) {
      throw new Error(`Failed to fetch compliance analytics: ${error.message}`);
    }
  }

  // Get tax analytics and insights
  async getTaxAnalytics(timeframe = '30d') {
    try {
      await this.simulateAPICall();
      return this.generateTaxAnalytics(timeframe);
    } catch (error) {
      throw new Error(`Failed to fetch tax analytics: ${error.message}`);
    }
  }

  // Get user activity heatmaps
  async getUserActivityHeatmap() {
    try {
      await this.simulateAPICall();
      return this.generateUserActivityHeatmap();
    } catch (error) {
      throw new Error(`Failed to fetch user activity data: ${error.message}`);
    }
  }

  // Get predictive analytics
  async getPredictiveAnalytics() {
    try {
      await this.simulateAPICall();
      return this.generatePredictiveAnalytics();
    } catch (error) {
      throw new Error(`Failed to fetch predictive analytics: ${error.message}`);
    }
  }

  // Generate platform metrics
  generatePlatformMetrics(timeframe) {
    const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : timeframe === '90d' ? 90 : 365;
    
    return {
      overview: {
        totalUsers: 12456,
        activeUsers: 8923,
        totalInvoices: 156789,
        totalTransactionValue: 45600000000, // ₦45.6B
        systemUptime: 99.7,
        avgResponseTime: 245, // ms
        errorRate: 0.3,
        growthRate: 15.7
      },
      trends: Array.from({ length: days }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (days - 1 - i));
        return {
          date: date.toISOString().split('T')[0],
          users: Math.floor(Math.random() * 1000) + 8000,
          invoices: Math.floor(Math.random() * 500) + 300,
          transactions: Math.random() * 100000000 + 50000000,
          uptime: Math.random() * 2 + 98,
          responseTime: Math.random() * 100 + 200
        };
      }),
      userSegmentation: {
        byType: {
          individual: 7234,
          sme: 3892,
          enterprise: 1330
        },
        byStatus: {
          active: 8923,
          inactive: 2134,
          suspended: 1399
        },
        byRegion: {
          lagos: 4567,
          abuja: 2890,
          kano: 1234,
          portHarcourt: 1567,
          others: 2198
        }
      },
      performanceMetrics: {
        apiEndpoints: [
          { endpoint: '/api/invoices', avgResponseTime: 180, requestCount: 45000, errorRate: 0.2 },
          { endpoint: '/api/auth', avgResponseTime: 120, requestCount: 23000, errorRate: 0.1 },
          { endpoint: '/api/tax', avgResponseTime: 290, requestCount: 34000, errorRate: 0.4 },
          { endpoint: '/api/compliance', avgResponseTime: 340, requestCount: 12000, errorRate: 0.3 }
        ],
        systemResources: {
          cpuUsage: 68.5,
          memoryUsage: 72.3,
          diskUsage: 45.8,
          networkThroughput: 234.5
        }
      }
    };
  }

  generateComplianceAnalytics() {
    return {
      overview: {
        overallScore: 87.5,
        ndpaCompliance: 92.3,
        nitdaCompliance: 85.7,
        iso27001Readiness: 78.9,
        dataProtectionScore: 94.1,
        securityPosture: 89.2
      },
      frameworks: {
        ndpa: {
          score: 92.3,
          compliantItems: 45,
          totalItems: 49,
          criticalGaps: 2,
          improvementTrend: 8.5,
          lastAssessment: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        },
        nitda: {
          score: 85.7,
          compliantItems: 38,
          totalItems: 44,
          criticalGaps: 3,
          improvementTrend: 12.3,
          lastAssessment: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
        },
        iso27001: {
          score: 78.9,
          compliantItems: 89,
          totalItems: 113,
          criticalGaps: 8,
          improvementTrend: 6.7,
          lastAssessment: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000)
        }
      },
      riskAssessment: {
        highRisk: 3,
        mediumRisk: 12,
        lowRisk: 28,
        totalRisks: 43,
        mitigatedRisks: 35,
        emergingRisks: 5
      },
      auditTrail: {
        totalEvents: 234567,
        criticalEvents: 45,
        failedLogins: 234,
        dataAccess: 12345,
        configChanges: 67,
        complianceViolations: 8
      }
    };
  }

  generateTaxAnalytics(timeframe) {
    return {
      overview: {
        totalTaxComputed: 2345000000, // ₦2.345B
        vatCollected: 1756000000,
        whtCollected: 456000000,
        educationTaxCollected: 58900000,
        stateLeviesCollected: 74100000,
        avgTaxRate: 12.5,
        complianceRate: 94.3
      },
      taxBreakdown: {
        vat: {
          amount: 1756000000,
          rate: 7.5,
          transactions: 45678,
          exemptions: 234,
          compliance: 96.7
        },
        wht: {
          amount: 456000000,
          averageRate: 8.2,
          transactions: 12345,
          exemptions: 67,
          compliance: 91.8
        },
        educationTax: {
          amount: 58900000,
          rate: 2.5,
          transactions: 2345,
          exemptions: 12,
          compliance: 98.9
        },
        stateLevies: {
          amount: 74100000,
          averageRate: 1.8,
          transactions: 3456,
          exemptions: 45,
          compliance: 89.4
        }
      },
      trends: Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return {
          date: date.toISOString().split('T')[0],
          totalTax: Math.random() * 50000000 + 70000000,
          vat: Math.random() * 30000000 + 45000000,
          wht: Math.random() * 15000000 + 15000000,
          educationTax: Math.random() * 3000000 + 2000000,
          stateLevies: Math.random() * 2000000 + 2500000
        };
      }),
      geographicDistribution: {
        lagos: { amount: 856000000, percentage: 36.5 },
        abuja: { amount: 587000000, percentage: 25.0 },
        kano: { amount: 234000000, percentage: 10.0 },
        portHarcourt: { amount: 345000000, percentage: 14.7 },
        others: { amount: 323000000, percentage: 13.8 }
      },
      industryAnalysis: {
        manufacturing: { amount: 678000000, taxRate: 14.2, compliance: 92.1 },
        services: { amount: 567000000, taxRate: 11.8, compliance: 95.6 },
        retail: { amount: 445000000, taxRate: 10.5, compliance: 88.9 },
        construction: { amount: 334000000, taxRate: 13.7, compliance: 86.4 },
        technology: { amount: 321000000, taxRate: 9.8, compliance: 97.8 }
      }
    };
  }

  generateUserActivityHeatmap() {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    return {
      heatmapData: days.map(day => 
        hours.map(hour => ({
          day,
          hour,
          activity: Math.floor(Math.random() * 100)
        }))
      ).flat(),
      peakHours: [9, 10, 11, 14, 15, 16],
      peakDays: ['Tuesday', 'Wednesday', 'Thursday'],
      insights: {
        mostActiveHour: '10:00 AM',
        leastActiveHour: '3:00 AM',
        mostActiveDay: 'Wednesday',
        leastActiveDay: 'Sunday',
        weekdayVsWeekendRatio: 4.2
      },
      activityPatterns: {
        login: { peak: '9:00 AM', volume: 2345 },
        invoiceCreation: { peak: '11:00 AM', volume: 1234 },
        taxComputation: { peak: '2:00 PM', volume: 567 },
        reporting: { peak: '4:00 PM', volume: 890 }
      }
    };
  }

  generatePredictiveAnalytics() {
    return {
      revenueForecasting: {
        nextMonth: {
          predicted: 3200000000,
          confidence: 87.5,
          variance: 240000000,
          factors: ['Seasonal trends', 'Economic indicators', 'User growth']
        },
        nextQuarter: {
          predicted: 9800000000,
          confidence: 82.1,
          variance: 780000000,
          factors: ['Market expansion', 'Regulatory changes', 'Competition']
        }
      },
      userGrowthPrediction: {
        nextMonth: {
          newUsers: 1250,
          churnRate: 3.4,
          netGrowth: 1207,
          confidence: 91.2
        },
        nextQuarter: {
          newUsers: 4100,
          churnRate: 4.1,
          netGrowth: 3932,
          confidence: 85.7
        }
      },
      riskPrediction: {
        fraudRisk: {
          score: 6.8,
          trend: 'decreasing',
          predictedEvents: 12,
          confidence: 78.9
        },
        complianceRisk: {
          score: 4.2,
          trend: 'stable',
          criticalAreas: ['Data retention', 'Access controls'],
          confidence: 89.3
        },
        operationalRisk: {
          score: 5.5,
          trend: 'increasing',
          concerns: ['System load', 'Response times'],
          confidence: 76.4
        }
      },
      marketTrends: {
        digitalTransformation: {
          impact: 'high',
          timeframe: '6-12 months',
          opportunities: ['API expansion', 'Mobile adoption'],
          threats: ['Increased competition', 'Regulatory scrutiny']
        },
        economicFactors: {
          impact: 'medium',
          timeframe: '3-6 months',
          opportunities: ['SME growth', 'Government digitization'],
          threats: ['Inflation impact', 'Currency fluctuation']
        }
      }
    };
  }

  async simulateAPICall() {
    return new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
  }
}

// Legacy services for compatibility
export class InvoiceService extends InvoiceValidator {
  static process = InvoiceProcessor.process;
  static validate = InvoiceValidator.validateInvoice;
}

export class BusinessLogicService extends AnalyticsEngine {
  static getCompliance = ComplianceEngine.getComplianceReport;
  static getRiskAssessment = RiskEngine.assessRisk;
}