import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Check } from 'lucide-react';
import Hero from '../components/Hero';

const AboutPage: React.FC = () => {
  const { ref: visionRef, inView: visionInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  const { ref: choosingRef, inView: choosingInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  const { ref: valuesRef, inView: valuesInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div className="pt-16">
      <Hero 
        title="About OutSkill India"
        subtitle="Discover our mission, vision, and values"
        ctaPrimary={{
          text: "GET IN TOUCH",
          link: "/contact"
        }}
      />
      
      <section 
        ref={visionRef}
        className={`py-20 px-4 transition-all duration-1000 ${
          visionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="content-section-title orbitron-font mb-6">Our Vision</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-10"></div>
          
          <div className="text-left space-y-6">
            <p className="text-lg">
              At OutSkill India, we're redefining the way businesses grow in the digital age. We provide data entry, 
              web development, email marketing, and social media management services tailored to meet the unique needs 
              of your business. Whether you're a startup or an established company, we offer cost-effective solutions 
              designed to drive growth, efficiency, and innovation.
            </p>
            
            <p className="text-lg">
              But we're more than just a service provider — we're on a mission. We believe in the power of skills 
              and the potential of individuals. Our vision is simple: to create opportunities for those with the 
              talent but not the platform. By working with us, you're not only investing in your business's success 
              but also helping to empower skilled individuals who deserve a chance to grow financially strong.
            </p>
            
            <p className="text-lg">
              We pride ourselves on our commitment to excellence, our customer-centric approach, and our dedication 
              to delivering high-quality, tailored solutions that make a tangible impact.
            </p>
            
            <p className="text-lg font-semibold mt-8">
              "Our vision is to become India's most trusted BPO partner while uplifting 10,000+ lives through 
              remote digital work by 2028."
            </p>
          </div>
        </div>
      </section>
      
      <section 
        ref={choosingRef}
        className={`py-20 px-4 bg-[var(--card-bg-color)] transition-all duration-1000 ${
          choosingInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto max-w-4xl">
          <h2 className="content-section-title orbitron-font mb-6 text-center">Why Choose Us</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-12"></div>
          
          <div className="space-y-8">
            <div className="bg-[var(--bg-color)] rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <Check className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Empowering Talent, Powering Business</h3>
                  <p>
                    We don't just deliver services—we build futures. Every project you give us empowers skilled 
                    individuals from underprivileged backgrounds, helping them grow while your business grows too.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-[var(--bg-color)] rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <Check className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Affordable & Transparent Pricing</h3>
                  <p>
                    We believe in honest work at honest prices. No hidden charges, no surprises—just clear, 
                    fair pricing that fits your budget.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-[var(--bg-color)] rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <Check className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Skilled & Verified Workforce</h3>
                  <p>
                    All our team members go through a strict verification and training process. Whether it's 
                    data entry, development, or digital marketing—you'll work with capable hands.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-[var(--bg-color)] rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <Check className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">24/7 Global Support</h3>
                  <p>
                    Different time zone? No problem. We're available round-the-clock to match your schedule, 
                    respond quickly, and ensure your project stays on track.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-[var(--bg-color)] rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <Check className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fast Turnaround Without Compromise</h3>
                  <p>
                    We respect your time. Our team works efficiently to deliver top-quality results—without 
                    cutting corners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section 
        ref={valuesRef}
        className={`py-20 px-4 transition-all duration-1000 ${
          valuesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="content-section-title orbitron-font mb-6">Our Core Values</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-12"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-[var(--border-color)] rounded-lg hover:shadow-md transition-all duration-300">
              <div className="bg-yellow-100 dark:bg-yellow-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-yellow-600 dark:text-yellow-400 text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Integrity & Transparency</h3>
              <p>We're honest in our dealings and transparent in our processes, building trust with every interaction.</p>
            </div>
            
            <div className="p-6 border border-[var(--border-color)] rounded-lg hover:shadow-md transition-all duration-300">
              <div className="bg-yellow-100 dark:bg-yellow-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-yellow-600 dark:text-yellow-400 text-2xl">★</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Commitment to Excellence</h3>
              <p>We never settle for "good enough." Every project receives our full dedication to quality and precision.</p>
            </div>
            
            <div className="p-6 border border-[var(--border-color)] rounded-lg hover:shadow-md transition-all duration-300">
              <div className="bg-yellow-100 dark:bg-yellow-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-yellow-600 dark:text-yellow-400 text-2xl">↗</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Empowerment Through Opportunity</h3>
              <p>We believe in creating pathways for talented individuals to achieve financial independence and growth.</p>
            </div>
          </div>
          
          <div className="mt-16 p-8 bg-[var(--card-bg-color)] border border-[var(--border-color)] rounded-lg">
            <h3 className="text-xl font-semibold mb-4 orbitron-font">A Personal Touch</h3>
            <p className="text-lg mb-4">
              "Founded by Sohom Mukherjee, OutSkill India is more than a company — it's a vision to merge compassion with capability."
            </p>
            <div className="flex justify-center space-x-4 mt-8">
              <a href="/contact" className="btn btn-solid">Partner With Us</a>
              <a href="/services/data-entry" className="btn btn-outline">Explore Our Services</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;