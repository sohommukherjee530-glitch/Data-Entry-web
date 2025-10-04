import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowLeft, DollarSign, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import services from '../data/services';

const ServiceDetailPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const [service, setService] = useState(services.find(s => s.id === serviceId));
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  
  const { ref: plansRef, inView: plansInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  const { ref: bookingRef, inView: bookingInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  useEffect(() => {
    setService(services.find(s => s.id === serviceId));
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return (
      <div className="pt-16 min-h-screen flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-bold mb-6 orbitron-font">Service Not Found</h2>
        <p className="mb-8">Sorry, we couldn't find the service you're looking for.</p>
        <Link to="/" className="btn btn-solid">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <Hero 
        title={service.name}
        subtitle={service.description}
      />
      
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <Link to="/services" className="inline-flex items-center text-[var(--text-color)] hover:text-yellow-600 transition-colors duration-300 mb-8">
            <ArrowLeft size={16} className="mr-2" />
            Back to Services
          </Link>
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 orbitron-font text-center">{service.name} Plans</h2>
            <p className="text-lg text-center mb-12">{service.longDescription}</p>
            
            <div 
              ref={plansRef}
              className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-700 ${
                plansInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {service.plans.map((plan, index) => (
                <div 
                  key={index}
                  className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-2xl font-bold mb-3 orbitron-font">{plan.name}</h3>
                  <p className="mb-6 text-[var(--text-muted-color)]">{plan.description}</p>
                  
                  <button
                    onClick={() => setSelectedPlan(plan.name)}
                    className="btn btn-solid w-full mb-6"
                  >
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          {selectedPlan && (
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-6 orbitron-font text-center">{selectedPlan} Services</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border-color)]">
                      <th className="py-4 px-6 text-left">No</th>
                      <th className="py-4 px-6 text-left">Service</th>
                      <th className="py-4 px-6 text-right">Per Hour (USD)</th>
                      <th className="py-4 px-6 text-right">Per Project (USD)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.plans.find(p => p.name === selectedPlan)?.services.map((item, index) => (
                      <tr 
                        key={index}
                        className="border-b border-[var(--border-color)] hover:bg-yellow-500/5 transition-colors duration-300"
                      >
                        <td className="py-4 px-6">{item.no}</td>
                        <td className="py-4 px-6">{item.service}</td>
                        <td className="py-4 px-6 text-right">{item.hourlyRate}</td>
                        <td className="py-4 px-6 text-right">{item.projectRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-8 text-center">
                <button 
                  onClick={() => setSelectedPlan(null)}
                  className="btn btn-outline mr-4"
                >
                  View Other Plans
                </button>
                <Link 
                  to="/contact" 
                  className="btn btn-solid"
                >
                  Get Started
                </Link>
              </div>
            </div>
          )}
          
          <div 
            ref={bookingRef}
            className={`bg-[var(--card-bg-color)] p-8 rounded-lg shadow-md transition-all duration-700 ${
              bookingInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <h2 className="text-3xl font-bold mb-6 orbitron-font text-center">Book {service.name} Service</h2>
            <ContactForm isBooking serviceId={service.id} serviceName={service.name} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;