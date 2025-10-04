import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import ClientLayout from './pages/client/ClientLayout';
import AdminLayout from './pages/admin/AdminLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import TestimonialsPage from './pages/TestimonialsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import ClientLogin from './pages/client/ClientLogin';
import ClientDashboard from './pages/client/ClientDashboard';
import ClientProjects from './pages/client/ClientProjects';
import ClientInvoices from './pages/client/ClientInvoices';
import ClientFiles from './pages/client/ClientFiles';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      {loading ? (
        <div className="loading-screen">
          <img
            src="/logo.png"
            alt="OutSkill India"
            className="loading-logo"
          />
        </div>
      ) : (
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:serviceId" element={<ServiceDetailPage />} />
              <Route path="portfolio" element={<PortfolioPage />} />
              <Route path="testimonials" element={<TestimonialsPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy" element={<PrivacyPolicyPage />} />
              <Route path="terms" element={<TermsPage />} />
              <Route path="client/login" element={<ClientLogin />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            
            <Route path="/client" element={<ClientLayout />}>
              <Route path="dashboard" element={<ClientDashboard />} />
              <Route path="projects" element={<ClientProjects />} />
              <Route path="invoices" element={<ClientInvoices />} />
              <Route path="files" element={<ClientFiles />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
              <Route path="activity" element={<div>Activity Monitor</div>} />
              <Route path="clients" element={<div>Client Manager</div>} />
              <Route path="projects" element={<div>Project Tracker</div>} />
              <Route path="analytics" element={<div>Analytics</div>} />
              <Route path="settings" element={<div>Settings</div>} />
              <Route path="access" element={<div>Access Control</div>} />
            </Route>
          </Routes>
        </Router>
      )}
    </ThemeProvider>
  );
}

export default App;