import React from 'react';
import { useInView } from 'react-intersection-observer';
import Hero from '../components/Hero';

const PrivacyPolicyPage: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div className="pt-16">
      <Hero 
        title="Privacy Policy"
        subtitle="Effective Date: May 17, 2025"
      />
      
      <section 
        ref={ref}
        className={`py-20 px-4 transition-all duration-1000 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="mb-8">
              <strong>Business Name:</strong> OutSkill India<br />
              <strong>Address:</strong> Bankura, Vivekananda Pally, West Bengal, India<br />
              <strong>Email:</strong> outskillindia007@gmail.com
            </p>

            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p>At OutSkill India, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard the information you provide through our website and services.</p>
            <p>By using our website, you agree to the terms outlined in this policy.</p>

            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <p>When you interact with us, we may collect the following types of information:</p>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Service selection</li>
              <li>Preferred date/time and time zone</li>
              <li>Additional messages or questions</li>
              <li>IP address and device/browser details (automatically through site usage)</li>
            </ul>
            <p>This information is collected when you submit our contact form or communicate with us via email or other platforms.</p>

            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p>We use the data you provide to:</p>
            <ul>
              <li>Respond to your service inquiries</li>
              <li>Schedule consultations or job opportunities</li>
              <li>Send thank-you or confirmation emails</li>
              <li>Analyze feedback and improve our services</li>
              <li>Internally manage job requests and communication</li>
            </ul>
            <p>We do not sell, rent, or trade your personal information to any third party.</p>

            <h2 className="text-2xl font-bold mb-4">4. Data Storage and Sharing</h2>
            <p>Your data may be stored in tools like:</p>
            <ul>
              <li>Google Forms</li>
              <li>Google Sheets</li>
              <li>Excel and internal documents</li>
            </ul>
            <p>These are used only by our team for legitimate business purposes. We maintain strict control over who has access to this data.</p>

            <h2 className="text-2xl font-bold mb-4">5. Cookies and Tracking</h2>
            <p>Our website may use basic cookies for performance and analytics, such as tracking site visits or device types. We do not use cookies for advertising or personalized tracking.</p>
            <p>You can choose to disable cookies in your browser settings.</p>

            <h2 className="text-2xl font-bold mb-4">6. International Users</h2>
            <p>We welcome users from all over the world. By submitting your data, you consent to it being stored and processed in India under local privacy laws. If you are from the EU or other regions with data protection laws, we will take appropriate steps to protect your data as required.</p>

            <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Request access to the personal information we hold about you</li>
              <li>Ask us to correct or delete your data</li>
              <li>Withdraw your consent at any time</li>
            </ul>
            <p>To do this, simply email us at outskillindia007@gmail.com.</p>

            <h2 className="text-2xl font-bold mb-4">8. Data Security</h2>
            <p>We implement appropriate security measures to protect your information from unauthorized access, misuse, or disclosure. However, no system is 100% secure, and we cannot guarantee absolute protection.</p>

            <h2 className="text-2xl font-bold mb-4">9. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with a new "Effective Date." Continued use of our website means you accept those changes.</p>

            <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy or how we handle your data, please contact:</p>
            <p>
              <a href="mailto:outskillindia007@gmail.com" className="text-yellow-600 hover:underline">
                📧 outskillindia007@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;