import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Shield, 
  FileText, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Lock, 
  Zap, 
  Globe,
  BarChart3,
  Clock,
  Award,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  MessageSquare
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: FileText,
      title: 'Invoice Management',
      description: 'Upload, validate, and manage electronic invoices with automated compliance checks and IRN generation.',
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20'
    },
    {
      icon: Shield,
      title: 'Compliance Tracking',
      description: 'Ensure adherence to NDPA, NITDA, and ISO 27001 standards with real-time compliance monitoring.',
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/20'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Gain insights with comprehensive analytics dashboards for tax, compliance, and user activity.',
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20'
    },
    {
      icon: TrendingUp,
      title: 'Tax Computation',
      description: 'Automated VAT, company tax, and withholding tax calculations based on Nigerian tax laws.',
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900/20'
    },
    {
      icon: Lock,
      title: 'Security & Risk',
      description: 'Comprehensive security monitoring, VAPT reports, and risk register management.',
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/20'
    },
    {
      icon: Users,
      title: 'User Management',
      description: 'Role-based access control with granular permissions and multi-level governance.',
      color: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-100 dark:bg-indigo-900/20'
    }
  ];

  const benefits = [
    {
      title: 'Regulatory Compliance',
      description: 'Stay compliant with Nigerian e-invoice regulations and international standards.',
      stat: '100%',
      label: 'Compliant'
    },
    {
      title: 'Time Savings',
      description: 'Automate invoice processing and reduce manual data entry by up to 80%.',
      stat: '80%',
      label: 'Faster'
    },
    {
      title: 'Accuracy',
      description: 'Eliminate errors with automated validation and real-time data verification.',
      stat: '99.9%',
      label: 'Accurate'
    },
    {
      title: 'Cost Reduction',
      description: 'Reduce operational costs through digital transformation and automation.',
      stat: '60%',
      label: 'Savings'
    }
  ];

  const testimonials = [
    {
      name: 'Adebayo Ogunlesi',
      role: 'Finance Director, TechCorp Nigeria',
      content: 'The APP Platform has transformed our invoice management process. Compliance is now seamless and our processing time has reduced by 75%.',
      avatar: 'AO'
    },
    {
      name: 'Fatima Abdullahi',
      role: 'CFO, Lagos Industries Ltd',
      content: 'Outstanding platform! The tax computation engine is incredibly accurate and has helped us maintain 100% compliance with FIRS regulations.',
      avatar: 'FA'
    },
    {
      name: 'Chukwuemeka Nwosu',
      role: 'Head of Operations, Delta Group',
      content: 'The analytics and reporting features provide invaluable insights into our financial operations. Highly recommended!',
      avatar: 'CN'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-neutral-900 dark:text-white">
                APP Platform
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Features
              </a>
              <a href="#benefits" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Benefits
              </a>
              <a href="#testimonials" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Testimonials
              </a>
              <a href="#contact" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Contact
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-neutral-900 dark:text-white" />
              ) : (
                <Menu className="w-6 h-6 text-neutral-900 dark:text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block py-2 text-neutral-700 dark:text-neutral-300">
                Features
              </a>
              <a href="#benefits" className="block py-2 text-neutral-700 dark:text-neutral-300">
                Benefits
              </a>
              <a href="#testimonials" className="block py-2 text-neutral-700 dark:text-neutral-300">
                Testimonials
              </a>
              <a href="#contact" className="block py-2 text-neutral-700 dark:text-neutral-300">
                Contact
              </a>
              <div className="pt-4 space-y-2">
                <button
                  onClick={() => navigate('/login')}
                  className="w-full px-4 py-2 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-600 rounded-lg"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="w-full px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center space-x-2 bg-primary-100 dark:bg-primary-900/20 px-4 py-2 rounded-full mb-6">
                <Award className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                  Nigeria's Leading E-Invoice Platform
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
                Transform Your
                <span className="text-primary-600 dark:text-primary-400"> Invoice Management</span>
              </h1>
              
              <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-8 leading-relaxed">
                Nigeria's premier Access Point Provider (APP) Platform for seamless e-invoice compliance, 
                automated tax computation, and real-time analytics.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-white rounded-lg font-medium hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
                >
                  Watch Demo
                </button>
              </div>

              <div className="mt-12 flex items-center space-x-8">
                <div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white">15K+</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Active Users</div>
                </div>
                <div className="w-px h-12 bg-neutral-300 dark:bg-neutral-600"></div>
                <div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white">1M+</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Invoices Processed</div>
                </div>
                <div className="w-px h-12 bg-neutral-300 dark:bg-neutral-600"></div>
                <div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white">99.9%</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Uptime</div>
                </div>
              </div>
            </div>

            {/* Right Image/Illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-1">
                <div className="bg-white dark:bg-neutral-800 rounded-xl p-8">
                  <div className="space-y-4">
                    {/* Mock Dashboard Preview */}
                    <div className="flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-neutral-900 dark:text-white">Compliance: 98.5%</span>
                      </div>
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-accent-50 dark:bg-accent-900/20 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-neutral-900 dark:text-white">24,580 Invoices</span>
                      </div>
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Zap className="w-5 h-5 text-orange-600" />
                        <span className="text-sm font-medium text-neutral-900 dark:text-white">Real-time Processing</span>
                      </div>
                      <Clock className="w-5 h-5 text-orange-600" />
                    </div>

                    <div className="mt-6 p-6 bg-gradient-to-r from-primary-600 to-accent-600 rounded-lg text-white">
                      <div className="text-2xl font-bold mb-2">₦1.25B</div>
                      <div className="text-sm opacity-90">Total Transaction Value</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-primary-600 text-white p-4 rounded-lg shadow-lg">
                <Shield className="w-8 h-8" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-accent-600 text-white p-4 rounded-lg shadow-lg">
                <Globe className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Powerful Features for Modern Businesses
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Everything you need to manage e-invoices, ensure compliance, and gain actionable insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-neutral-50 dark:bg-neutral-900 rounded-2xl hover:shadow-lg transition-shadow duration-300 border border-neutral-200 dark:border-neutral-700"
              >
                <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Measurable Business Impact
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Real results that drive your business forward
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700"
              >
                <div className="text-5xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {benefit.stat}
                </div>
                <div className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">
                  {benefit.label}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              See what our clients say about their experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300 italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of businesses already using APP Platform for seamless e-invoice management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-medium hover:bg-neutral-100 transition-colors"
              >
                Start Free Trial
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                Login to Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300">
              Have questions? We're here to help
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Email Us</h3>
              <p className="text-neutral-600 dark:text-neutral-400">support@appplatform.ng</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Call Us</h3>
              <p className="text-neutral-600 dark:text-neutral-400">+234 800 123 4567</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Visit Us</h3>
              <p className="text-neutral-600 dark:text-neutral-400">Lagos, Nigeria</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-neutral-900 dark:text-white">
                APP Platform
              </span>
            </div>
            
            <div className="text-neutral-600 dark:text-neutral-400 text-sm">
              © 2025 APP Platform Nigeria. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
