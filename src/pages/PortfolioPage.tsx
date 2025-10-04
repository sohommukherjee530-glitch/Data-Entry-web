import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Hero from '../components/Hero';

const PortfolioPage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  return (
    <div className="pt-16">
      <Hero 
        title="Portfolio"
        subtitle="Showcasing our work and achievements"
      />
      
      <section 
        ref={ref}
        className={`py-20 px-4 transition-all duration-1000 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-lg mb-8">
            As a new company, we are currently building our portfolio. Stay tuned for updates on our latest projects and success stories.
          </p>
          
          <div className="bg-[var(--card-bg-color)] p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 orbitron-font">Upload Portfolio Item</h2>
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              id="portfolio-upload"
              accept="image/*,.pdf"
            />
            <label
              htmlFor="portfolio-upload"
              className="btn btn-solid cursor-pointer inline-block"
            >
              Select File to Upload
            </label>
            {selectedFile && (
              <p className="mt-4">Selected file: {selectedFile.name}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;