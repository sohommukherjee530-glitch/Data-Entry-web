interface Service {
  id: string;
  name: string;
  description: string;
  tools: string[];
  longDescription: string;
  plans: Plan[];
}

interface Plan {
  name: string;
  description: string;
  services: PricingItem[];
}

interface PricingItem {
  no: number;
  service: string;
  hourlyRate: string;
  projectRate: string;
}

const services: Service[] = [
  {
    id: 'data-entry',
    name: 'Data Entry & Process Automation',
    description: 'Precision-driven data entry, cleansing, and automation for CRMs, Excel, legal docs, and enterprise platforms.',
    tools: ['Excel', 'Google Sheets', 'Zapier', 'Airtable', 'OCR'],
    longDescription: 'Our data entry specialists ensure accurate, timely, and organized data processing. From simple form entry to complex database management, we deliver high-quality results that help your business maintain clean, accessible records.',
    plans: [
      {
        name: 'Just the Basics',
        description: 'Perfect for small businesses and startups',
        services: [
          { no: 1, service: 'Basic Form Filling', hourlyRate: '$6 – $8', projectRate: '$40 – $80' },
          { no: 2, service: 'Invoice Data Entry', hourlyRate: '$6 – $9', projectRate: '$50 – $100' },
          { no: 3, service: 'Survey Data Entry', hourlyRate: '$6 – $10', projectRate: '$60 – $120' },
          { no: 4, service: 'Image-to-Text Conversion', hourlyRate: '$7 – $10', projectRate: '$50 – $100' },
          { no: 5, service: 'Email List Updating', hourlyRate: '$6 – $9', projectRate: '$40 – $90' },
          { no: 6, service: 'Online Form Submissions', hourlyRate: '$6 – $8', projectRate: '$30 – $70' },
          { no: 7, service: 'Address & Contact Entry', hourlyRate: '$6 – $9', projectRate: '$40 – $90' },
          { no: 8, service: 'Caption/Transcript Typing', hourlyRate: '$7 – $10', projectRate: '$60 – $120' },
          { no: 9, service: 'Blog Comment Moderation', hourlyRate: '$6 – $9', projectRate: '$40 – $90' },
          { no: 10, service: 'Social Media Post Scheduling', hourlyRate: '$7 – $10', projectRate: '$50 – $110' }
        ]
      },
      {
        name: 'Growth Mode',
        description: 'Ideal for growing businesses and enterprises',
        services: [
          { no: 1, service: 'CRM Data Entry (Salesforce, etc.)', hourlyRate: '$10 – $15', projectRate: '$150 – $300' },
          { no: 2, service: 'E-commerce Product Listings', hourlyRate: '$12 – $18', projectRate: '$200 – $400' },
          { no: 3, service: 'Insurance Claim Data', hourlyRate: '$15 – $20', projectRate: '$250 – $500' },
          { no: 4, service: 'Payroll Entry', hourlyRate: '$12 – $18', projectRate: '$200 – $400' },
          { no: 5, service: 'Healthcare Data Coding', hourlyRate: '$15 – $22', projectRate: '$250 – $600' },
          { no: 6, service: 'Banking KYC Entry', hourlyRate: '$14 – $20', projectRate: '$200 – $500' },
          { no: 7, service: 'Course LMS Entry (Moodle, etc.)', hourlyRate: '$12 – $18', projectRate: '$180 – $400' },
          { no: 8, service: 'Logistics Data Tracking', hourlyRate: '$13 – $19', projectRate: '$200 – $450' },
          { no: 9, service: 'Real Estate Listing Input', hourlyRate: '$10 – $16', projectRate: '$150 – $350' },
          { no: 10, service: 'Transcription (Legal, Medical)', hourlyRate: '$15 – $22', projectRate: '$250 – $500' }
        ]
      },
      {
        name: 'Done-for-You Full Service',
        description: 'Enterprise-grade solutions with full support',
        services: [
          { no: 1, service: 'Legal Contract Structuring', hourlyRate: '$25 – $40', projectRate: '$1,000 – $3,500' },
          { no: 2, service: 'Financial Statement Mapping', hourlyRate: '$30 – $45', projectRate: '$1,500 – $4,000' },
          { no: 3, service: 'Clinical Trial Data Structuring', hourlyRate: '$35 – $50', projectRate: '$2,000 – $5,000' },
          { no: 4, service: 'AI Dataset Tagging & Labeling', hourlyRate: '$30 – $50', projectRate: '$1,500 – $5,000' },
          { no: 5, service: 'Market Trend Analysis Input', hourlyRate: '$20 – $35', projectRate: '$1,000 – $2,500' },
          { no: 6, service: 'Regulatory Compliance Entry', hourlyRate: '$28 – $45', projectRate: '$1,200 – $4,000' },
          { no: 7, service: 'Taxonomy Structuring (eCommerce)', hourlyRate: '$22 – $35', projectRate: '$1,000 – $3,000' },
          { no: 8, service: 'Logistics Chain Mapping', hourlyRate: '$25 – $40', projectRate: '$1,200 – $3,500' },
          { no: 9, service: 'Scientific Dataset Cleaning', hourlyRate: '$30 – $45', projectRate: '$1,500 – $4,500' },
          { no: 10, service: 'IT Asset Inventory Structuring', hourlyRate: '$20 – $35', projectRate: '$800 – $2,500' }
        ]
      }
    ]
  },
  {
    id: 'web-development',
    name: 'Responsive Web Development',
    description: 'Conversion-focused websites and dashboards coded with modern stacks for speed, scale, and SEO.',
    tools: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'React', 'Webflow'],
    longDescription: 'Our web development team creates responsive, user-friendly websites that help your business establish a strong online presence. From simple landing pages to complex e-commerce platforms, we focus on clean design, performance optimization, and SEO-friendly code.',
    plans: [
      {
        name: 'Startup Boost',
        description: 'Perfect for new businesses and startups',
        services: [
          { no: 1, service: 'Install & Setup WordPress', hourlyRate: '$15 – $25', projectRate: '$100 – $300' },
          { no: 2, service: 'Create Landing Page with Template', hourlyRate: '$20 – $30', projectRate: '$150 – $400' },
          { no: 3, service: 'Basic Responsive Website Design', hourlyRate: '$20 – $35', projectRate: '$200 – $500' },
          { no: 4, service: 'Contact / Lead Form Setup', hourlyRate: '$15 – $25', projectRate: '$100 – $250' },
          { no: 5, service: 'Upload Blog Posts + Internal Linking', hourlyRate: '$15 – $25', projectRate: '$100 – $250' },
          { no: 6, service: 'Email Signup Integration', hourlyRate: '$15 – $30', projectRate: '$100 – $300' },
          { no: 7, service: 'Embed Videos/Maps (Responsive)', hourlyRate: '$15 – $25', projectRate: '$100 – $200' },
          { no: 8, service: 'Fix Broken Links & Basic SEO', hourlyRate: '$20 – $30', projectRate: '$150 – $350' },
          { no: 9, service: 'Site Speed Optimization (Basic)', hourlyRate: '$20 – $35', projectRate: '$150 – $400' },
          { no: 10, service: 'Create Basic Portfolio Site', hourlyRate: '$25 – $40', projectRate: '$200 – $500' }
        ]
      },
      {
        name: 'Performance Upgrade',
        description: 'For established businesses seeking growth',
        services: [
          { no: 1, service: 'CMS Customization (WordPress, Webflow)', hourlyRate: '$35 – $60', projectRate: '$500 – $1,200' },
          { no: 2, service: 'Front-End Development with Animations', hourlyRate: '$40 – $70', projectRate: '$600 – $1,500' },
          { no: 3, service: 'API Integration (CRMs, Payments, Emails)', hourlyRate: '$40 – $70', projectRate: '$500 – $1,500' },
          { no: 4, service: 'Custom Admin Panel UI', hourlyRate: '$35 – $60', projectRate: '$500 – $1,000' },
          { no: 5, service: 'Website Cloning / Redesign', hourlyRate: '$30 – $60', projectRate: '$400 – $1,200' },
          { no: 6, service: 'SEO-Optimized Multi-Language Websites', hourlyRate: '$45 – $70', projectRate: '$600 – $1,500' },
          { no: 7, service: 'Web Performance Optimization (Advanced)', hourlyRate: '$40 – $70', projectRate: '$500 – $1,200' },
          { no: 8, service: 'Clean Branding Sites for Lawyers/Doctors', hourlyRate: '$50 – $75', projectRate: '$800 – $2,000' },
          { no: 9, service: 'Course Funnels for Coaches/Consultants', hourlyRate: '$50 – $80', projectRate: '$1,000 – $2,500' },
          { no: 10, service: 'CRM Integration with Logic/Automation', hourlyRate: '$50 – $75', projectRate: '$800 – $2,000' }
        ]
      },
      {
        name: 'Market Dominator',
        description: 'Enterprise-grade solutions with cutting-edge features',
        services: [
          { no: 1, service: 'Custom SaaS Product Sites', hourlyRate: '$75 – $120', projectRate: '$3,000 – $8,000' },
          { no: 2, service: 'Full Stack Web App Development', hourlyRate: '$70 – $100', projectRate: '$2,500 – $6,000' },
          { no: 3, service: 'Progressive Web Apps (PWA)', hourlyRate: '$70 – $110', projectRate: '$2,000 – $5,000' },
          { no: 4, service: 'Premium Design Sites (Fashion, Celebs, CEOs)', hourlyRate: '$80 – $130', projectRate: '$3,000 – $9,000' },
          { no: 5, service: 'Web3 Integration (Wallets, NFTs, etc.)', hourlyRate: '$90 – $140', projectRate: '$3,500 – $10,000' },
          { no: 6, service: 'AI-Powered Website Features (GPT, OpenAI)', hourlyRate: '$80 – $130', projectRate: '$3,000 – $7,000' },
          { no: 7, service: 'Secure Client Portals + Task Management', hourlyRate: '$75 – $120', projectRate: '$2,500 – $6,000' },
          { no: 8, service: 'MVP Platform (Stripe, Zoom, GPT APIs)', hourlyRate: '$80 – $130', projectRate: '$3,000 – $8,000' },
          { no: 9, service: 'SaaS with Recurring Billing & Dashboards', hourlyRate: '$90 – $150', projectRate: '$4,000 – $10,000' },
          { no: 10, service: 'Business Intelligence / Analytics Dashboards', hourlyRate: '$100 – $160', projectRate: '$5,000 – $12,000' }
        ]
      }
    ]
  }
];

export default services;