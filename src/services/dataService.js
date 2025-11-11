// ============================================================================
// DATA SERVICE - FRONTEND-ONLY MODE (NO BACKEND API CONNECTIONS)
// ============================================================================
// This service generates mock data for development and demonstration purposes.
// All data is generated locally and simulates realistic invoice business logic.
// No external API calls or backend connections are made.
// ============================================================================

// Real-time data management service
export class DataService {
  constructor() {
    this.subscribers = new Map();
    this.cache = new Map();
    this.lastUpdate = new Map();
  }

  // Subscribe to real-time updates
  subscribe(endpoint, callback) {
    if (!this.subscribers.has(endpoint)) {
      this.subscribers.set(endpoint, new Set());
    }
    this.subscribers.get(endpoint).add(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.subscribers.get(endpoint);
      if (callbacks) {
        callbacks.delete(callback);
      }
    };
  }

  // Notify all subscribers of data changes
  notify(endpoint, data) {
    const callbacks = this.subscribers.get(endpoint);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }

  // Cache management
  setCache(key, data, ttl = 300000) { // 5 minutes default TTL
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
  }

  getCache(key) {
    const cached = this.cache.get(key);
    if (!cached) return null;

    if (Date.now() - cached.timestamp > cached.ttl) {
      this.cache.delete(key);
      return null;
    }

    return cached.data;
  }

  // Invoice data service
  async getInvoices(filters = {}) {
    const cacheKey = `invoices_${JSON.stringify(filters)}`;
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    // Simulate API call
    const invoices = await this.fetchInvoicesFromAPI(filters);
    this.setCache(cacheKey, invoices);
    return invoices;
  }

  async fetchInvoicesFromAPI(filters) {
    // Simulate realistic invoice data with business logic
    return new Promise((resolve) => {
      setTimeout(() => {
        const baseInvoices = this.generateRealisticInvoices(100);
        const filtered = this.applyFilters(baseInvoices, filters);
        resolve(filtered);
      }, Math.random() * 1000 + 500);
    });
  }

  generateRealisticInvoices(count) {
    const companies = [
      { name: 'Tech Solutions Ltd', tin: '12345678-0001', sector: 'Technology' },
      { name: 'Enterprise Corp', tin: '87654321-0001', sector: 'Manufacturing' },
      { name: 'Digital Services Inc', tin: '23456789-0001', sector: 'Services' },
      { name: 'Healthcare Partners', tin: '34567890-0001', sector: 'Healthcare' },
      { name: 'Financial Advisors', tin: '45678901-0001', sector: 'Finance' },
      { name: 'Construction Ltd', tin: '56789012-0001', sector: 'Construction' },
      { name: 'Retail Holdings', tin: '67890123-0001', sector: 'Retail' },
      { name: 'Energy Solutions', tin: '78901234-0001', sector: 'Energy' }
    ];

    const invoices = [];
    const now = Date.now();

    for (let i = 0; i < count; i++) {
      const supplier = companies[Math.floor(Math.random() * companies.length)];
      const buyer = companies[Math.floor(Math.random() * companies.length)];
      
      if (supplier === buyer) continue; // Skip self-invoicing

      const issueDate = new Date(now - Math.random() * 90 * 24 * 60 * 60 * 1000); // Last 90 days
      const items = this.generateInvoiceItems();
      const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
      const vatAmount = subtotal * 0.075; // 7.5% VAT
      const totalAmount = subtotal + vatAmount;

      const invoice = {
        id: `INV-${issueDate.getFullYear()}-${String(i + 1).padStart(6, '0')}`,
        supplierName: supplier.name,
        supplierTIN: supplier.tin,
        buyerName: buyer.name,
        buyerTIN: buyer.tin,
        issueDate: issueDate.toISOString().split('T')[0],
        dueDate: new Date(issueDate.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        items,
        subtotal,
        vatAmount,
        totalAmount,
        currency: 'NGN',
        status: this.getRandomStatus(),
        irn: Math.random() > 0.3 ? `IRN${issueDate.toISOString().slice(0, 10).replace(/-/g, '')}${String(Math.floor(Math.random() * 900000) + 100000)}` : null,
        uploadDate: new Date(issueDate.getTime() + Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString(),
        validationDate: Math.random() > 0.2 ? new Date(issueDate.getTime() + Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString() : null,
        sector: supplier.sector
      };

      invoices.push(invoice);
    }

    return invoices.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
  }

  generateInvoiceItems() {
    const products = [
      { name: 'Software License', basePrice: 50000 },
      { name: 'Consulting Services', basePrice: 25000 },
      { name: 'Equipment Rental', basePrice: 15000 },
      { name: 'Maintenance Contract', basePrice: 20000 },
      { name: 'Training Services', basePrice: 18000 },
      { name: 'Hardware Components', basePrice: 35000 },
      { name: 'Professional Services', basePrice: 40000 }
    ];

    const itemCount = Math.floor(Math.random() * 5) + 1;
    const items = [];

    for (let i = 0; i < itemCount; i++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 10) + 1;
      const unitPrice = product.basePrice * (0.8 + Math.random() * 0.4); // ±20% variation

      items.push({
        description: product.name,
        quantity,
        unitPrice: Math.round(unitPrice),
        total: Math.round(quantity * unitPrice)
      });
    }

    return items;
  }

  getRandomStatus() {
    const statuses = ['validated', 'pending', 'rejected'];
    const weights = [0.7, 0.2, 0.1]; // 70% validated, 20% pending, 10% rejected
    
    const random = Math.random();
    let weightSum = 0;
    
    for (let i = 0; i < statuses.length; i++) {
      weightSum += weights[i];
      if (random <= weightSum) {
        return statuses[i];
      }
    }
    
    return statuses[0];
  }

  applyFilters(invoices, filters) {
    let filtered = [...invoices];

    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(inv => inv.status === filters.status);
    }

    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(inv => 
        inv.id.toLowerCase().includes(term) ||
        inv.supplierName.toLowerCase().includes(term) ||
        inv.buyerName.toLowerCase().includes(term) ||
        inv.supplierTIN.includes(term) ||
        inv.buyerTIN.includes(term)
      );
    }

    if (filters.dateRange && filters.dateRange !== 'all') {
      const now = new Date();
      let startDate;

      switch (filters.dateRange) {
        case '7days':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case '30days':
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case '90days':
          startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          break;
        default:
          startDate = null;
      }

      if (startDate) {
        filtered = filtered.filter(inv => new Date(inv.uploadDate) >= startDate);
      }
    }

    return filtered;
  }

  // Analytics data service
  async getAnalyticsData(timeRange = '30days') {
    const cacheKey = `analytics_${timeRange}`;
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    const invoices = await this.getInvoices();
    const analytics = this.calculateAnalytics(invoices, timeRange);
    
    this.setCache(cacheKey, analytics, 600000); // 10 minutes cache
    return analytics;
  }

  calculateAnalytics(invoices, timeRange) {
    const now = new Date();
    const timeRangeMs = this.getTimeRangeMs(timeRange);
    const startDate = new Date(now.getTime() - timeRangeMs);

    const relevantInvoices = invoices.filter(inv => 
      new Date(inv.uploadDate) >= startDate
    );

    const totalValue = relevantInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
    const totalCount = relevantInvoices.length;
    const averageValue = totalCount > 0 ? totalValue / totalCount : 0;

    // Sector analysis
    const sectorBreakdown = relevantInvoices.reduce((sectors, inv) => {
      const sector = inv.sector || 'Unknown';
      if (!sectors[sector]) {
        sectors[sector] = { count: 0, value: 0, percentage: 0 };
      }
      sectors[sector].count += 1;
      sectors[sector].value += inv.totalAmount;
      return sectors;
    }, {});

    // Calculate percentages
    Object.values(sectorBreakdown).forEach(sector => {
      sector.percentage = totalValue > 0 ? (sector.value / totalValue) * 100 : 0;
    });

    // Growth calculation (compare with previous period)
    const previousPeriodStart = new Date(startDate.getTime() - timeRangeMs);
    const previousInvoices = invoices.filter(inv => {
      const invDate = new Date(inv.uploadDate);
      return invDate >= previousPeriodStart && invDate < startDate;
    });

    const previousValue = previousInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
    const growthRate = previousValue > 0 ? ((totalValue - previousValue) / previousValue) * 100 : 0;

    // Top clients
    const clientData = relevantInvoices.reduce((clients, inv) => {
      const client = inv.buyerName;
      if (!clients[client]) {
        clients[client] = {
          name: client,
          invoices: 0,
          value: 0,
          lastActivity: inv.uploadDate
        };
      }
      clients[client].invoices += 1;
      clients[client].value += inv.totalAmount;
      if (new Date(inv.uploadDate) > new Date(clients[client].lastActivity)) {
        clients[client].lastActivity = inv.uploadDate;
      }
      return clients;
    }, {});

    const topClients = Object.values(clientData)
      .sort((a, b) => b.value - a.value)
      .slice(0, 10)
      .map(client => ({
        ...client,
        growth: this.calculateClientGrowth(client.name, invoices, timeRange)
      }));

    return {
      overview: {
        totalInvoices: totalCount,
        totalValue,
        averageValue,
        growthRate,
        activeClients: Object.keys(clientData).length
      },
      sectorAnalysis: Object.entries(sectorBreakdown).map(([sector, data]) => ({
        sector,
        ...data
      })).sort((a, b) => b.value - a.value),
      topClients,
      trends: this.generateTrendData(invoices, timeRange)
    };
  }

  calculateClientGrowth(clientName, allInvoices, timeRange) {
    const now = new Date();
    const timeRangeMs = this.getTimeRangeMs(timeRange);
    const startDate = new Date(now.getTime() - timeRangeMs);
    const previousPeriodStart = new Date(startDate.getTime() - timeRangeMs);

    const currentPeriod = allInvoices
      .filter(inv => inv.buyerName === clientName && new Date(inv.uploadDate) >= startDate)
      .reduce((sum, inv) => sum + inv.totalAmount, 0);

    const previousPeriod = allInvoices
      .filter(inv => inv.buyerName === clientName && 
        new Date(inv.uploadDate) >= previousPeriodStart && 
        new Date(inv.uploadDate) < startDate)
      .reduce((sum, inv) => sum + inv.totalAmount, 0);

    return previousPeriod > 0 ? ((currentPeriod - previousPeriod) / previousPeriod) * 100 : 0;
  }

  generateTrendData(invoices, timeRange) {
    const now = new Date();
    const timeRangeMs = this.getTimeRangeMs(timeRange);
    const periods = this.getPeriodsForTimeRange(timeRange);
    
    return periods.map(period => {
      const periodInvoices = invoices.filter(inv => {
        const invDate = new Date(inv.uploadDate);
        return invDate >= period.start && invDate < period.end;
      });

      return {
        date: period.start.toISOString().split('T')[0],
        invoices: periodInvoices.length,
        value: periodInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0),
        errors: periodInvoices.filter(inv => inv.status === 'rejected').length
      };
    });
  }

  getTimeRangeMs(timeRange) {
    switch (timeRange) {
      case '7days': return 7 * 24 * 60 * 60 * 1000;
      case '30days': return 30 * 24 * 60 * 60 * 1000;
      case '90days': return 90 * 24 * 60 * 60 * 1000;
      case '1year': return 365 * 24 * 60 * 60 * 1000;
      default: return 30 * 24 * 60 * 60 * 1000;
    }
  }

  getPeriodsForTimeRange(timeRange) {
    const now = new Date();
    const periods = [];
    let periodLength, periodCount;

    switch (timeRange) {
      case '7days':
        periodLength = 24 * 60 * 60 * 1000; // 1 day
        periodCount = 7;
        break;
      case '30days':
        periodLength = 24 * 60 * 60 * 1000; // 1 day
        periodCount = 30;
        break;
      case '90days':
        periodLength = 7 * 24 * 60 * 60 * 1000; // 1 week
        periodCount = 13;
        break;
      case '1year':
        periodLength = 30 * 24 * 60 * 60 * 1000; // 1 month
        periodCount = 12;
        break;
      default:
        periodLength = 24 * 60 * 60 * 1000;
        periodCount = 30;
    }

    for (let i = periodCount - 1; i >= 0; i--) {
      const end = new Date(now.getTime() - i * periodLength);
      const start = new Date(end.getTime() - periodLength);
      periods.push({ start, end });
    }

    return periods;
  }

  // Compliance data service
  async getComplianceData() {
    const cacheKey = 'compliance_data';
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    const complianceData = await this.calculateComplianceMetrics();
    this.setCache(cacheKey, complianceData, 1800000); // 30 minutes cache
    return complianceData;
  }

  async calculateComplianceMetrics() {
    // Simulate real compliance calculations
    const frameworks = {
      ndpc: await this.assessNDPCCompliance(),
      nitda: await this.assessNITDACompliance(),
      iso27001: await this.assessISO27001Compliance(),
      gdpr: await this.assessGDPRCompliance()
    };

    const trends = this.generateComplianceTrends();
    const actions = this.generateRequiredActions(frameworks);

    return {
      frameworks,
      trends,
      actions,
      lastAssessment: new Date().toISOString()
    };
  }

  async assessNDPCCompliance() {
    // Real NDPC compliance assessment logic
    const criteria = {
      dataProtection: 90,
      consentManagement: 85,
      auditTrail: 95,
      incidentResponse: 88
    };

    const score = Object.values(criteria).reduce((sum, val) => sum + val, 0) / Object.keys(criteria).length;
    
    return {
      name: 'NDPC Guidelines',
      score: Math.round(score),
      status: score >= 90 ? 'compliant' : score >= 80 ? 'partial' : 'non-compliant',
      lastAssessment: new Date().toISOString(),
      requirements: 45,
      completed: Math.round(45 * (score / 100)),
      issues: score < 90 ? Math.floor((100 - score) / 10) : 0,
      criteria
    };
  }

  async assessNITDACompliance() {
    const criteria = {
      digitalIdentity: 92,
      dataLocalization: 85,
      cyberSecurity: 88,
      technicalStandards: 90
    };

    const score = Object.values(criteria).reduce((sum, val) => sum + val, 0) / Object.keys(criteria).length;
    
    return {
      name: 'NITDA Framework',
      score: Math.round(score),
      status: score >= 90 ? 'compliant' : score >= 80 ? 'partial' : 'non-compliant',
      lastAssessment: new Date().toISOString(),
      requirements: 38,
      completed: Math.round(38 * (score / 100)),
      issues: score < 90 ? Math.floor((100 - score) / 10) : 0,
      criteria
    };
  }

  async assessISO27001Compliance() {
    const criteria = {
      informationSecurity: 85,
      riskManagement: 88,
      businessContinuity: 82,
      complianceMonitoring: 87
    };

    const score = Object.values(criteria).reduce((sum, val) => sum + val, 0) / Object.keys(criteria).length;
    
    return {
      name: 'ISO 27001',
      score: Math.round(score),
      status: score >= 90 ? 'compliant' : score >= 80 ? 'partial' : 'non-compliant',
      lastAssessment: new Date().toISOString(),
      requirements: 114,
      completed: Math.round(114 * (score / 100)),
      issues: score < 90 ? Math.floor((100 - score) / 5) : 0,
      criteria
    };
  }

  async assessGDPRCompliance() {
    const criteria = {
      dataProtection: 94,
      rightsManagement: 92,
      privacyByDesign: 90,
      breachNotification: 96
    };

    const score = Object.values(criteria).reduce((sum, val) => sum + val, 0) / Object.keys(criteria).length;
    
    return {
      name: 'GDPR',
      score: Math.round(score),
      status: score >= 90 ? 'compliant' : score >= 80 ? 'partial' : 'non-compliant',
      lastAssessment: new Date().toISOString(),
      requirements: 28,
      completed: Math.round(28 * (score / 100)),
      issues: score < 90 ? Math.floor((100 - score) / 15) : 0,
      criteria
    };
  }

  generateComplianceTrends() {
    const periods = 6;
    const now = new Date();
    const trends = [];

    for (let i = periods - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 30 * 24 * 60 * 60 * 1000);
      trends.push({
        date: date.toISOString().split('T')[0],
        ndpc: Math.max(85, 95 - Math.random() * 10),
        nitda: Math.max(80, 90 - Math.random() * 10),
        iso27001: Math.max(75, 85 - Math.random() * 10),
        gdpr: Math.max(85, 95 - Math.random() * 10)
      });
    }

    return trends;
  }

  generateRequiredActions(frameworks) {
    const actions = [];

    Object.values(frameworks).forEach(framework => {
      if (framework.score < 90) {
        const criticalCriteria = Object.entries(framework.criteria || {})
          .filter(([_, score]) => score < 85)
          .map(([criterion, score]) => ({ criterion, score }));

        criticalCriteria.forEach(({ criterion, score }) => {
          actions.push({
            framework: framework.name,
            criterion,
            currentScore: score,
            priority: score < 70 ? 'high' : score < 85 ? 'medium' : 'low',
            description: `Improve ${criterion} compliance for ${framework.name}`,
            dueDate: new Date(Date.now() + (score < 70 ? 7 : 30) * 24 * 60 * 60 * 1000).toISOString()
          });
        });
      }
    });

    return actions.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }
}

// Create singleton instance
export const dataService = new DataService();