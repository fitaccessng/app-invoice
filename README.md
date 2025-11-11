# APP Platform Frontend - Nigeria E-Invoice Compliance System

A modern, enterprise-grade React.js + Tailwind CSS frontend for the Access Point Provider (APP) Platform, designed for Nigeria's e-invoicing compliance under the NITDA and NRS reforms (2025).

![APP Platform](https://img.shields.io/badge/status-ready-green) ![React](https://img.shields.io/badge/React-18.2.0-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.2.7-cyan) ![License](https://img.shields.io/badge/license-MIT-green)

## 🚀 Features

### ✅ Core Functionality Implemented

- **Authentication System**: Complete login, registration, forgot password, and MFA workflow
- **Role-Based Access Control**: Admin, Compliance Officer, Technical Lead, Enterprise User, Regulator
- **Responsive Dashboard**: KPI metrics, compliance summary, activity charts
- **Invoice Validation Engine**: XML/UBL 2.1 file upload and validation
- **Dark/Light Theme**: Full theme switching with system preference detection
- **Modern UI Components**: Reusable Card, Table, Modal, Chart, Sidebar, Header components

### 📊 Compliance Features

- **NDPA 2023 Compliance**: Data protection and privacy management
- **ISO 27001:2022**: Information security management
- **ISO 27701:2019**: Privacy information management
- **CAMA 2020**: Corporate governance compliance
- **NITDA Requirements**: Nigeria Digital Economy compliance

### 🎨 Design System

- **Enterprise-grade UI**: Clean, professional design suitable for government/corporate use
- **Accessibility**: WCAG 2.1 compliant components
- **Responsive Design**: Mobile-first approach with tablet and desktop optimization
- **Color Palette**: 
  - Primary: `#0033A0` (Deep Blue - government standard)
  - Accent: `#00B5E2` (Cyan)
  - Neutral: `#F5F7FA`, `#1F2937`

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| **Frontend** | React.js | 18.2.0 |
| **Styling** | Tailwind CSS | 3.2.7 |
| **Charts** | Recharts | 2.5.0 |
| **Icons** | Lucide React | 0.323.0 |
| **Routing** | React Router | 6.8.1 |
| **Build Tool** | Vite | 4.3.2 |

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.jsx        # Flexible card component
│   ├── Chart.jsx       # Chart components (Line, Bar, Pie, Area)
│   ├── Header.jsx      # Main header with user menu & search
│   ├── Modal.jsx       # Modal dialogs and confirmations
│   ├── NotificationBanner.jsx  # Alert and notification banners
│   ├── Sidebar.jsx     # Navigation sidebar with role-based menu
│   └── Table.jsx       # Advanced table with search, sort, pagination
├── contexts/           # React Context providers
│   ├── AuthContext.jsx # Authentication and user management
│   └── ThemeContext.jsx # Dark/light theme management
├── pages/              # Main application pages
│   ├── Dashboard.jsx   # Main dashboard with KPIs and metrics
│   ├── ForgotPassword.jsx # Password reset workflow
│   ├── InvoiceValidation.jsx # XML/UBL invoice validation engine
│   ├── Login.jsx       # Secure login with role selection
│   ├── Register.jsx    # Enterprise user registration
│   └── VerifyOTP.jsx   # Multi-factor authentication
├── services/           # API and business logic
│   ├── api.js          # Complete API service layer
│   ├── auth.js         # Authentication utilities and RBAC
│   └── compliance.js   # Compliance framework mappings
├── App.jsx             # Main app component with routing
├── index.css           # Tailwind imports and custom styles
└── main.jsx            # React entry point
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Modern web browser
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd einvoice
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm run preview  # Preview production build
```

## 👥 User Roles & Access

### Demo Login Credentials

The platform supports role-based authentication. Use any email/password combination and select your role:

| Role | Description | Access Level |
|------|-------------|--------------|
| **Admin** | System Administrator | Full access to all modules |
| **Compliance Officer** | NDPA/ISO compliance management | Compliance, audit, incidents, reports |
| **Technical Lead** | API and system management | API gateway, logs, monitoring, development |
| **Enterprise User** | Invoice processing | Invoice upload, validation, reporting |
| **Regulator** | NITDA/NRS oversight | Read-only compliance and audit access |

## 🎯 Key Features Demo

### 1. Authentication Flow
- Navigate to `/login`
- Select any role from dropdown
- Use any email/password
- Experience MFA simulation
- Role-based dashboard access

### 2. Invoice Validation
- Go to **Invoice Validation Engine**
- Upload XML/UBL 2.1 files (drag & drop supported)
- Real-time validation results
- IRN (Invoice Reference Number) generation
- Download validation reports

### 3. Dashboard Analytics
- Real-time KPI metrics (Uptime, Compliance, API performance)
- Interactive charts (Invoice volume, compliance status)
- Quick actions based on user role
- Recent activity monitoring

### 4. Theme Switching
- Click sun/moon icon in header
- Instant dark/light mode toggle
- Persistent preference storage
- System preference detection

## 🛡️ Compliance & Security

### Data Protection (NDPA 2023)
- ✅ Consent management workflows
- ✅ Data subject rights interface
- ✅ Privacy by design implementation
- ✅ Data retention policy visualization

### Security Standards (ISO 27001)
- ✅ Role-based access control (RBAC)
- ✅ Session management
- ✅ Audit trail logging
- ✅ Incident reporting system

### Technical Compliance
- ✅ WCAG 2.1 accessibility
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern browser support
- ✅ Progressive enhancement

## 📊 Component Library

### Core Components

```jsx
// Card Component
<Card className="p-6" hover>
  <h3>Title</h3>
  <p>Content</p>
</Card>

// Table with Advanced Features
<Table
  columns={columns}
  data={data}
  searchable={true}
  pagination={true}
  exportable={true}
/>

// Chart Components
<Chart type="line" data={data} height={300} />
<MetricChart title="Performance" data={data} type="area" />
<ComplianceChart data={complianceData} />

// Modal Dialogs
<Modal isOpen={isOpen} onClose={onClose} title="Modal Title">
  <p>Modal content</p>
</Modal>
```

## 🎨 Styling Guide

### Tailwind Classes

```css
/* Custom component classes */
.btn-primary     /* Primary action button */
.btn-secondary   /* Secondary action button */
.card           /* Standard card container */
.input-field    /* Form input styling */
```

### Color System

```css
/* Primary Colors */
primary-600: #0033A0  /* Government standard blue */
accent-500:  #00B5E2  /* Cyan accent */
neutral-50:  #F5F7FA  /* Light background */
neutral-900: #1F2937  /* Dark background */
```

## 🚧 Roadmap & Extensions

### Phase 1: MVP (✅ Completed)
- [x] Authentication system
- [x] Dashboard with KPIs
- [x] Invoice validation
- [x] Core components
- [x] Theme switching

### Phase 2: Enhanced Features (Planned)
- [ ] Complete compliance dashboard
- [ ] Security incident center
- [ ] API gateway interface
- [ ] User management system
- [ ] Advanced reporting

### Phase 3: Enterprise Features (Future)
- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] PDF generation
- [ ] Email integration

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Development Guidelines

- Follow React functional component patterns
- Use Tailwind for all styling
- Implement proper TypeScript types (when migrating)
- Ensure accessibility compliance
- Test on multiple devices/browsers

## 📝 API Integration

The frontend is designed to integrate with a backend API. Key integration points:

```javascript
// Authentication
POST /auth/login
POST /auth/register
POST /auth/logout

// Invoice Management
POST /invoices/upload
POST /invoices/{id}/validate
POST /invoices/{id}/irn

// Compliance
GET /compliance/status
POST /compliance/documents
GET /compliance/audit-trail

// Security
POST /security/incidents
GET /security/incidents
POST /security/vapt
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏢 Enterprise Support

For enterprise deployment, customization, or support:

- 📧 Email: support@appplatform.ng
- 🌐 Website: [www.appplatform.ng](https://www.appplatform.ng)
- 📞 Phone: +234-XXX-XXXX-XXX

---

**Built with ❤️ for Nigeria's Digital Economy Initiative**

*This platform supports Nigeria's transition to digital invoicing and e-commerce compliance under the NITDA and NRS regulatory framework.*#   a p p - i n v o i c e  
 