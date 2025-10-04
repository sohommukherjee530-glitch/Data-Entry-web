import React from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { 
  FileSpreadsheet, 
  Globe2, 
  Mail, 
  Share2 
} from 'lucide-react';

interface ServiceCardProps {
  id: string;
  name: string;
  description: string;
  tools?: string[];
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  id, 
  name, 
  description,
  tools = [],
  index 
}) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const getIcon = (serviceId: string) => {
    switch (serviceId) {
      case 'data-entry':
        return <FileSpreadsheet className="w-16 h-16 text-yellow-500" />;
      case 'web-development':
        return <Globe2 className="w-16 h-16 text-yellow-500" />;
      case 'email-marketing':
        return <Mail className="w-16 h-16 text-yellow-500" />;
      case 'social-media':
        return <Share2 className="w-16 h-16 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getCtaText = (serviceId: string) => {
    switch (serviceId) {
      case 'data-entry':
        return 'Get Custom Quote';
      case 'web-development':
        return 'View Work';
      case 'email-marketing':
        return 'Launch Campaign';
      case 'social-media':
        return 'Book a Free Audit';
      default:
        return 'Learn More';
    }
  };

  return (
    <div 
      ref={ref}
      className={`transition-all duration-500 transform ${
        inView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div 
        className="bg-[var(--card-bg-color)] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col p-6"
      >
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-yellow-100/10 flex items-center justify-center">
            {getIcon(id)}
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3 orbitron-font text-center">{name}</h3>
        <p className="mb-4 text-center">{description}</p>
        
        {tools.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold mb-2">🛠 Tools Used:</h4>
            <p className="text-sm opacity-75">{tools.join(', ')}</p>
          </div>
        )}
        
        <div className="mt-auto">
          <Link
            to={`/services/${id}`}
            className="btn btn-solid w-full text-center hover:shadow-gold"
          >
            {getCtaText(id)}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;