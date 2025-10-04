import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Send } from 'lucide-react';

const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    timeline: '',
    notes: '',
    file: null as File | null
  });

  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = 'Quote Request from Website';
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Service: ${formData.service}
Timeline: ${formData.timeline}
Notes: ${formData.notes}
    `;
    
    window.location.href = `mailto:outskillindia007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section 
      ref={ref}
      className={`py-20 px-4 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto max-w-3xl">
        <div className="bg-[var(--card-bg-color)] p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-2 orbitron-font">
            Get a Custom Quote in 60 Seconds
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-8"></div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="form-input-minimal"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="form-input-minimal"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <select
                  className="form-input-minimal"
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                >
                  <option value="">Select Service</option>
                  <option value="Data Entry">Data Entry</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Email Marketing">Email Marketing</option>
                  <option value="Social Media">Social Media Management</option>
                </select>
              </div>
              
              <div>
                <select
                  className="form-input-minimal"
                  required
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                >
                  <option value="">Project Timeline</option>
                  <option value="1-3 days">1–3 days</option>
                  <option value="1 week">1 week</option>
                  <option value="2 weeks">2 weeks</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>
            </div>
            
            <div>
              <textarea
                placeholder="Additional Notes"
                rows={4}
                className="form-input-minimal"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              ></textarea>
            </div>
            
            <div>
              <label className="block">
                <span className="sr-only">Choose file</span>
                <input
                  type="file"
                  className="block w-full text-sm text-slate-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-yellow-50 file:text-yellow-700
                    hover:file:bg-yellow-100
                  "
                  onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
                />
              </label>
            </div>
            
            <div className="text-center">
              <button
                type="submit"
                className="btn btn-solid hover:shadow-gold inline-flex items-center"
              >
                <span>Request My Free Quote</span>
                <Send className="ml-2 w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;