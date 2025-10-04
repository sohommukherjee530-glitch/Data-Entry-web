import React from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import Hero from '../components/Hero';
import services from '../data/services';

const ServicesPage: React.FC = () => {
  const { ref: servicesRef, inView: servicesInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div className="pt-16">
      <Hero 
        title="Our Services"
        subtitle="Explore our comprehensive range of digital solutions"
      />
      
      <section 
        ref={servicesRef}
        className={`py-20 px-4 transition-all duration-1000 ${
          servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className="text-center"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <img
                  src={service.imageUrl}
                  alt={service.name}
                  className="w-full h-48 object-cover rounded-lg mb-6"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.co/600x400/5E81AC/FFF?text=${encodeURIComponent(service.name)}`;
                  }}
                />
                <h3 className="text-2xl font-bold mb-4 orbitron-font">{service.name}</h3>
                <p className="mb-6">{service.description}</p>
                <Link
                  to={`/services/${service.id}`}
                  className="btn btn-solid hover:shadow-gold"
                >
                  Click to Explore {service.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;