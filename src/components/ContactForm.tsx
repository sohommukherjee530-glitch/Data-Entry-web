import React, { useState } from 'react';

interface ContactFormProps {
  isBooking?: boolean;
  serviceId?: string;
  serviceName?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ 
  isBooking = false, 
  serviceId = '', 
  serviceName = '' 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    query: '',
    budget: '',
    date: '',
    time: '',
    timezone: 'Asia/Oceania',
    requirements: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let subject = isBooking 
      ? `Booking Request: ${serviceName || serviceId}` 
      : 'Contact Form Submission';
    
    let body = '';
    
    // Build email body based on form type
    if (isBooking) {
      body = `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${serviceName || serviceId}
Budget: ${formData.budget}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}
Time Zone: ${formData.timezone}
Requirements: ${formData.requirements}

Contact via Phone: +91 8597399939`;
    } else {
      body = `Name: ${formData.name}
Email: ${formData.email}
Query: ${formData.query}

Contact via Phone: +91 8597399939`;
    }
    
    // Create mailto link
    const mailtoLink = `mailto:outskillindia007@gmail.com?cc=outskillindiahelpline009@gmail.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      query: '',
      budget: '',
      date: '',
      time: '',
      timezone: 'Asia/Oceania',
      requirements: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="form-input-minimal"
            required
          />
        </div>
        
        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="form-input-minimal"
            required
          />
        </div>
        
        {isBooking ? (
          <div>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your Phone Number"
              className="form-input-minimal"
              required
            />
          </div>
        ) : null}
      </div>
      
      {isBooking ? (
        <>
          <div>
            <input
              type="text"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="Your Budget (optional)"
              className="form-input-minimal"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium mb-1">Preferred Meeting Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="form-input-minimal"
                required
              />
            </div>
            
            <div>
              <label htmlFor="time" className="block text-sm font-medium mb-1">Preferred Meeting Time</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="form-input-minimal"
                required
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="timezone" className="block text-sm font-medium mb-1">Your Time Zone Region</label>
            <select
              id="timezone"
              name="timezone"
              value={formData.timezone}
              onChange={handleChange}
              className="form-input-minimal"
            >
              <option value="Asia/Oceania">Asia/Oceania</option>
              <option value="Americas">Americas</option>
              <option value="Europe/Africa">Europe/Africa</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <div>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              placeholder="Tell us about your requirements..."
              rows={4}
              className="form-input-minimal"
              required
            />
          </div>
        </>
      ) : (
        <div>
          <textarea
            name="query"
            value={formData.query}
            onChange={handleChange}
            placeholder="What can we help you with?"
            rows={4}
            className="form-input-minimal"
            required
          />
        </div>
      )}
      
      <div>
        <button type="submit" className="btn btn-solid w-full md:w-auto">
          {isBooking ? 'Submit Booking Request' : 'Send Message'}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;