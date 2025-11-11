import React, { useState } from 'react';
import { 
  Search,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  FileText,
  Shield,
  Calculator,
  Book,
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
  Share,
  Star,
  Tag
} from 'lucide-react';
import Card from '../../components/Card';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedItems, setExpandedItems] = useState(new Set());

  const categories = [
    { id: 'all', name: 'All Topics', icon: Book, count: 45 },
    { id: 'getting-started', name: 'Getting Started', icon: HelpCircle, count: 8 },
    { id: 'invoicing', name: 'Invoicing & Billing', icon: FileText, count: 12 },
    { id: 'tax-computation', name: 'Tax Computation', icon: Calculator, count: 15 },
    { id: 'compliance', name: 'Compliance & Legal', icon: Shield, count: 10 }
  ];

  const faqData = [
    {
      id: 1,
      category: 'getting-started',
      question: 'How do I create my first invoice on the Nigeria APP Platform?',
      answer: `To create your first invoice:

1. **Log in** to your Nigeria APP Platform account
2. **Navigate** to the "Invoices" section in the main menu
3. **Click** "Create New Invoice" button
4. **Fill in** the required information:
   - Customer details (Name, Address, TIN)
   - Invoice items with descriptions and amounts
   - Select appropriate tax rates (VAT, WHT, etc.)
5. **Review** the invoice preview
6. **Submit** for processing and IRN generation

The system will automatically calculate taxes and generate a unique Invoice Reference Number (IRN) for compliance with Nigerian tax regulations.`,
      tags: ['invoice', 'getting-started', 'creation'],
      helpful: 24,
      notHelpful: 2,
      lastUpdated: '2024-11-01',
      featured: true
    },
    {
      id: 2,
      category: 'tax-computation',
      question: 'How are VAT rates calculated on my invoices?',
      answer: `VAT (Value Added Tax) calculation on the Nigeria APP Platform:

**Standard VAT Rate: 7.5%**

**Calculation Process:**
1. The system identifies taxable items
2. Applies the current VAT rate (7.5%)
3. Adds VAT to the invoice total

**VAT Formula:**
VAT Amount = (Taxable Amount × 7.5%) / 100

**Exemptions:**
- Basic food items
- Medical products and services
- Educational materials
- Export goods

**Example:**
- Invoice Amount: ₦100,000
- VAT (7.5%): ₦7,500
- Total Amount: ₦107,500

The platform automatically handles VAT exemptions based on item categories and customer classifications.`,
      tags: ['vat', 'tax', 'calculation'],
      helpful: 45,
      notHelpful: 3,
      lastUpdated: '2024-10-28',
      featured: true
    },
    {
      id: 3,
      category: 'compliance',
      question: 'What is NDPA compliance and how does the platform ensure it?',
      answer: `The Nigeria Data Protection Act (NDPA) compliance is ensured through:

**Data Protection Measures:**
- End-to-end encryption of all personal data
- Regular security audits and vulnerability assessments
- Access controls and user permission management
- Data retention policies with automated deletion

**User Rights:**
- Right to access personal data
- Right to data portability
- Right to erasure (right to be forgotten)
- Right to rectification of inaccurate data

**Platform Features:**
- Consent management system
- Data processing activity logs
- Privacy impact assessments
- Regular compliance monitoring

**Compliance Monitoring:**
The platform provides a dedicated compliance dashboard showing your NDPA compliance score and recommendations for improvement.`,
      tags: ['ndpa', 'compliance', 'data-protection'],
      helpful: 38,
      notHelpful: 1,
      lastUpdated: '2024-11-05',
      featured: false
    },
    {
      id: 4,
      category: 'invoicing',
      question: 'How do I handle invoice corrections and amendments?',
      answer: `Invoice corrections and amendments process:

**For Draft Invoices:**
1. Navigate to the invoice in "Draft" status
2. Click "Edit" to make changes
3. Save and resubmit for processing

**For Submitted Invoices:**
1. Create a "Credit Note" for the original invoice
2. Create a new corrected invoice
3. Link both documents for audit trail

**Amendment Limitations:**
- Customer details cannot be changed after submission
- Tax calculations are automatically recalculated
- All amendments must maintain compliance with FIRS regulations

**Required Documentation:**
- Reason for amendment
- Supporting documentation
- Approval from authorized personnel

The system maintains a complete audit trail of all amendments for compliance purposes.`,
      tags: ['invoice', 'corrections', 'amendments'],
      helpful: 32,
      notHelpful: 4,
      lastUpdated: '2024-10-25',
      featured: false
    },
    {
      id: 5,
      category: 'tax-computation',
      question: 'What are the different WHT (Withholding Tax) rates and when do they apply?',
      answer: `Withholding Tax (WHT) rates in Nigeria:

**Professional Services:**
- Legal services: 5%
- Medical services: 5%
- Consultancy services: 5%
- Technical services: 5%

**Construction & Manufacturing:**
- Construction services: 5%
- Manufacturing: 1%

**Financial Services:**
- Interest payments: 10%
- Dividend payments: 10%
- Rent payments: 10%

**Import/Export:**
- Import duties: Variable rates
- Export proceeds: 0.5%

**Platform Features:**
- Automatic WHT calculation based on service type
- Customer classification management
- WHT certificate generation
- Monthly WHT returns preparation

The system automatically applies the correct WHT rate based on the service type and customer classification you select.`,
      tags: ['wht', 'withholding-tax', 'rates'],
      helpful: 41,
      notHelpful: 2,
      lastUpdated: '2024-11-02',
      featured: true
    },
    {
      id: 6,
      category: 'getting-started',
      question: 'How do I set up two-factor authentication (2FA) for my account?',
      answer: `Setting up Two-Factor Authentication (2FA):

**Step 1: Access Security Settings**
1. Go to "Account Settings"
2. Click on "Security" tab
3. Find "Two-Factor Authentication" section

**Step 2: Choose Authentication Method**
- **SMS**: Receive codes via text message
- **Authenticator App**: Use Google Authenticator, Authy, or similar
- **Email**: Receive codes via email (backup method)

**Step 3: Setup Process**
1. Click "Enable 2FA"
2. Scan QR code with your authenticator app
3. Enter verification code to confirm
4. Save backup recovery codes

**Important Notes:**
- Keep backup codes in a secure location
- Test 2FA before logging out
- Contact support if you lose access to your device

2FA significantly enhances your account security and is recommended for all users.`,
      tags: ['2fa', 'security', 'authentication'],
      helpful: 28,
      notHelpful: 1,
      lastUpdated: '2024-10-30',
      featured: false
    }
  ];

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleVote = (id, type) => {
    // Handle helpful/not helpful voting
    console.log(`Voted ${type} for FAQ ${id}`);
  };

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = !searchQuery || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredFAQs = faqData.filter(faq => faq.featured);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Frequently Asked Questions
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Q&A and compliance guides for the Nigeria APP Platform
        </p>
      </div>

      {/* Search */}
      <Card className="p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search FAQs, topics, or keywords..."
            className="input-primary pl-10 text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </Card>

      {/* Featured FAQs */}
      {!searchQuery && selectedCategory === 'all' && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Featured Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredFAQs.map((faq) => (
              <div
                key={faq.id}
                className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => toggleExpanded(faq.id)}
              >
                <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2 line-clamp-2">
                  {faq.question}
                </h3>
                <div className="flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex gap-1">
                    {faq.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-primary-200 dark:bg-primary-800 rounded-full text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span>{faq.helpful} helpful</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Categories
            </h3>
            
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                      : 'hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <category.icon className="w-4 h-4" />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <span className="text-xs bg-neutral-200 dark:bg-neutral-700 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* FAQ Content */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {filteredFAQs.length === 0 ? (
              <Card className="p-8 text-center">
                <HelpCircle className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  No results found
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Try adjusting your search terms or browse different categories.
                </p>
              </Card>
            ) : (
              filteredFAQs.map((faq) => (
                <Card key={faq.id} className="overflow-hidden">
                  <div className="p-6">
                    <div 
                      className="flex items-start justify-between cursor-pointer"
                      onClick={() => toggleExpanded(faq.id)}
                    >
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          {faq.featured && (
                            <Star className="w-4 h-4 text-yellow-500 mt-1 flex-shrink-0" />
                          )}
                          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 pr-4">
                            {faq.question}
                          </h3>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                          <div className="flex items-center gap-1">
                            <Tag className="w-3 h-3" />
                            <span className="capitalize">
                              {categories.find(cat => cat.id === faq.category)?.name}
                            </span>
                          </div>
                          <span>Updated {new Date(faq.lastUpdated).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg">
                        {expandedItems.has(faq.id) ? (
                          <ChevronDown className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                        )}
                      </button>
                    </div>

                    {expandedItems.has(faq.id) && (
                      <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                          <div className="whitespace-pre-line text-neutral-700 dark:text-neutral-300">
                            {faq.answer}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-4">
                          {faq.tags.map((tag) => (
                            <span 
                              key={tag} 
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-neutral-600 dark:text-neutral-400">
                              Was this helpful?
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleVote(faq.id, 'helpful')}
                                className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                              >
                                <ThumbsUp className="w-4 h-4" />
                                <span>{faq.helpful}</span>
                              </button>
                              <button
                                onClick={() => handleVote(faq.id, 'not-helpful')}
                                className="flex items-center gap-1 px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              >
                                <ThumbsDown className="w-4 h-4" />
                                <span>{faq.notHelpful}</span>
                              </button>
                            </div>
                          </div>
                          
                          <button className="flex items-center gap-1 px-3 py-1 text-sm text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                            <Share className="w-4 h-4" />
                            Share
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
        <div className="text-center">
          <HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            Can't find what you're looking for?
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            Our support team is here to help you with any questions or issues.
          </p>
          <div className="flex gap-3 justify-center">
            <button className="btn-primary">
              Contact Support
            </button>
            <button className="btn-secondary">
              Live Chat
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FAQ;