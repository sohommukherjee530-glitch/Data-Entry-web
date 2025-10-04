import React from 'react';
import { useInView } from 'react-intersection-observer';
import Hero from '../components/Hero';

const TermsPage: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div className="pt-16">
      <Hero 
        title="Terms and Conditions"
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
              <strong>Email:</strong> outskillindia007@gmail.com<br />
              <strong>Business Address:</strong> Bankura Vivekananda Pally, West Bengal, India
            </p>

            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p>By accessing or using the website of OutSkill India (the "Company"), you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or services.</p>

            <h2 className="text-2xl font-bold mb-4">2. Services Provided</h2>
            <p>OutSkill India offers professional services in the following areas:</p>
            <ul>
              <li>Data Entry</li>
              <li>Web Development</li>
              <li>Email Marketing</li>
              <li>Social Media Management</li>
            </ul>
            <p>The scope and delivery of each service will be agreed upon individually between the client and the Company via written or digital confirmation.</p>

            <h2 className="text-2xl font-bold mb-4">3. Eligibility</h2>
            <p>By using our website, you confirm that you are at least 18 years old or have legal permission from a guardian or authority to engage in business and communication with us.</p>

            <h2 className="text-2xl font-bold mb-4">4. User Responsibilities</h2>
            <p>When using our contact form or interacting with our business, you agree to:</p>
            <ul>
              <li>Provide accurate, truthful information</li>
              <li>Not misuse the website (no spamming, hacking, or illegal activities)</li>
              <li>Not submit false job or service requests</li>
            </ul>
            <p>We reserve the right to refuse service or terminate communication if misuse or abuse is detected.</p>

            <h2 className="text-2xl font-bold mb-4">5. Intellectual Property</h2>
            <p>All content on this website — including logos, text, graphics, layout, and service descriptions — is the property of OutSkill India and may not be copied, reproduced, or distributed without written permission.</p>

            <h2 className="text-2xl font-bold mb-4">6. Payment Terms (if applicable in future)</h2>
            <p>If any of our services involve payment (e.g., future online bookings), payment terms, refunds, and timelines will be shared before work begins. All rates and service agreements will be customized based on project scope.</p>

            <h2 className="text-2xl font-bold mb-4">7. Third-Party Tools</h2>
            <p>We may use trusted third-party tools such as Google Forms, Google Sheets, Excel, and email providers for internal communication and service delivery. We ensure that your data is handled securely through these tools.</p>

            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p>OutSkill India is not responsible for:</p>
            <ul>
              <li>Any technical issues or delays beyond our control</li>
              <li>Loss of data resulting from user error or third-party interruptions</li>
              <li>Outcomes based on the accuracy of information you provide</li>
            </ul>
            <p>We aim to deliver high-quality work, but we do not guarantee specific results unless agreed upon in writing.</p>

            <h2 className="text-2xl font-bold mb-4">9. Termination of Service</h2>
            <p>We reserve the right to refuse, suspend, or terminate service for any user who:</p>
            <ul>
              <li>Violates these Terms</li>
              <li>Engages in abusive, illegal, or fraudulent activity</li>
              <li>Provides misleading information</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">10. Modifications to Terms</h2>
            <p>We may revise these Terms and Conditions at any time. Updates will be posted on this page, and continued use of the website means you accept those changes.</p>

            <h2 className="text-2xl font-bold mb-4">11. Governing Law</h2>
            <p>These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes shall be subject to the jurisdiction of the courts located in West Bengal, India.</p>

            <h2 className="text-2xl font-bold mb-4">12. Contact Us</h2>
            <p>For any questions or concerns about these Terms, please contact:</p>
            <p>
              <a href="mailto:outskillindia007@gmail.com" className="text-yellow-600 hover:underline">
                📧 outskillindia007@gmail.com
              </a><br />
              📍 Bankura Vivekananda Pally, West Bengal, India
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;