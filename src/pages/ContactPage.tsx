import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';

const ContactPage: React.FC = () => {
  const { ref: contactInfoRef, inView: contactInfoInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  
  const { ref: formRef, inView: formInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div className="pt-16">
      <Hero 
        title="Get In Touch"
        subtitle="We'd love to hear from you"
      />
      
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div 
              ref={contactInfoRef}
              className={`transition-all duration-700 ${
                contactInfoInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <h2 className="text-3xl font-bold mb-6 orbitron-font">Contact Information</h2>
              <p className="mb-8 text-lg">
                Have questions or ready to start working together? Reach out to us through 
                any of the channels below or fill out the contact form.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full mr-4">
                    <MapPin className="text-yellow-600 dark:text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Address</h3>
                    <p>OutSkill India, Kolkata, West Bengal, India</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full mr-4">
                    <Phone className="text-yellow-600 dark:text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Phone</h3>
                    <p><a href="tel:+918597399939" className="hover:underline">+91 85-97399939</a></p>
                    <p className="text-sm mt-1">Helpline: <a href="tel:+917908351758" className="hover:underline">+91 7908351758</a></p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full mr-4">
                    <Mail className="text-yellow-600 dark:text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Email</h3>
                    <p><a href="mailto:outskillindia007@gmail.com" className="hover:underline">outskillindia007@gmail.com</a></p>
                    <p className="text-sm mt-1">Helpline: <a href="mailto:outskillindiahelpline009@gmail.com" className="hover:underline">outskillindiahelpline009@gmail.com</a></p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full mr-4">
                    <Clock className="text-yellow-600 dark:text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Working Hours</h3>
                    <p>24/7 Available (We work across global time zones)</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div 
              ref={formRef}
              className={`bg-[var(--card-bg-color)] p-8 rounded-lg shadow-md transition-all duration-700 ${
                formInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              <h2 className="text-3xl font-bold mb-6 orbitron-font">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;