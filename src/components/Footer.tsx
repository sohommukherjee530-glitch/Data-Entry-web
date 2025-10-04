import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Home, FileText, Briefcase, Users, MessageSquare, Calendar } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="site-footer py-12" style={{ 
      backgroundColor: 'var(--card-bg-color)',
      color: 'var(--text-muted-color)',
      borderTop: '1px solid var(--border-color)'
    }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xl font-semibold mb-4 orbitron-font" style={{ color: 'var(--text-color)' }}>
              OutSkill India
            </h4>
            <p className="mb-4">
              Empowering businesses and individuals through skilled remote services.
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4 orbitron-font" style={{ color: 'var(--text-color)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Home size={16} className="mr-2" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Users size={16} className="mr-2" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Briefcase size={16} className="mr-2" />
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <MessageSquare size={16} className="mr-2" />
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Calendar size={16} className="mr-2" />
                  Book a Call
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4 orbitron-font" style={{ color: 'var(--text-color)' }}>
              Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <FileText size={16} className="mr-2" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <FileText size={16} className="mr-2" />
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/admin" className="flex items-center hover:text-yellow-600 transition-all duration-300 text-sm opacity-50">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4 orbitron-font" style={{ color: 'var(--text-color)' }}>
              Contact Info
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center">
                <Home size={16} className="mr-2 flex-shrink-0" />
                <span>OutSkill India, Bankura, West Bengal, India</span>
              </li>
              <li>
                <a href="tel:+918597399939" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Phone size={16} className="mr-2 flex-shrink-0" />
                  +91 85-97399939
                </a>
              </li>
              <li>
                <a href="mailto:outskillindia007@gmail.com" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Mail size={16} className="mr-2 flex-shrink-0" />
                  outskillindia007@gmail.com
                </a>
              </li>
            </ul>
            
            <h4 className="text-xl font-semibold mt-6 mb-4 orbitron-font" style={{ color: 'var(--text-color)' }}>
              Working Hours
            </h4>
            <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
            <p>Sunday: Closed</p>
            
            <h4 className="text-xl font-semibold mt-6 mb-4 orbitron-font" style={{ color: 'var(--text-color)' }}>
              Helpline
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:outskillindiahelpline009@gmail.com" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Mail size={16} className="mr-2 flex-shrink-0" />
                  outskillindiahelpline009@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917908351758" className="flex items-center hover:text-yellow-600 transition-all duration-300">
                  <Phone size={16} className="mr-2 flex-shrink-0" />
                  +91 7908351758
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-[var(--border-color)] text-center">
          <p>&copy; {currentYear} OutSkill India. All Rights Reserved.</p>
          <p className="mt-2 text-sm">Founded by Sohom Mukherjee</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;