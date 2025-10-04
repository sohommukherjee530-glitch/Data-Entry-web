import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import WorkProcess from '../components/WorkProcess';
import FAQ from '../components/FAQ';
import QuoteForm from '../components/QuoteForm';
import services from '../data/services';

const HomePage: React.FC = () => {
  const { ref: aboutRef, inView: aboutInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  const { ref: servicesRef, inView: servicesInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const { ref: clientLoginRef, inView: clientLoginInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div className="pt-16">
      <Hero 
        title="Unleashing India's Brightest Minds"
        subtitle="From high-precision data entry to flawless web solutions, we deliver excellence."
        ctaPrimary={{
          text: "GET IN TOUCH",
          link: "/contact"
        }}
        ctaSecondary={{
          text: "OUR SERVICES",
          link: "#services"
        }}
      />
      
      <section 
        ref={aboutRef}
        id="about" 
        className={`py-20 px-4 transition-all duration-1000 ${
          aboutInView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="content-section-title orbitron-font mb-6">Welcome to OutSkill India</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-8"></div>
          <p className="content-section-subtitle font-semibold mb-8">Your Partner in Digital Excellence and Workforce Empowerment.</p>
          <p className="text-lg mb-12">
            At OutSkill India, we bridge the gap between your business needs and a skilled, remote workforce. 
            We are passionate about delivering high-quality digital services while creating meaningful 
            employment opportunities. Our commitment is to provide reliable, efficient, and cost-effective 
            solutions that help your business thrive in the digital landscape.
          </p>
          <p className="text-lg mb-12">
            Our vision is to empower skilled individuals from financially struggling 
            backgrounds by connecting them with global opportunities through affordable, high-quality BPO services.
          </p>
        </div>
      </section>
      
      <section 
        ref={servicesRef}
        id="services" 
        className={`py-20 px-4 bg-[var(--card-bg-color)] transition-all duration-1000 ${
          servicesInView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto text-center">
          <h2 className="content-section-title orbitron-font mb-6">Our Core Services</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-8"></div>
          <p className="content-section-subtitle mb-12">
            We offer comprehensive digital solutions tailored to meet your business needs
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                name={service.name}
                description={service.description}
                tools={service.tools}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <WorkProcess />
      <FAQ />
      <QuoteForm />

      <section
        ref={clientLoginRef}
        className={`py-12 px-4 text-center transition-all duration-700 ${
          clientLoginInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <Link 
          to="/client/login" 
          className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-300 text-black font-semibold hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300"
        >
          Client Login
        </Link>
      </section>
    </div>
  );
};

export default HomePage;