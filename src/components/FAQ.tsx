import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'Do you work with international clients?',
    answer: 'Yes. We proudly serve clients in the US, UK, Australia, Canada, Germany, and more.'
  },
  {
    question: 'What are your payment methods?',
    answer: 'We accept PayPal, Wise, Payoneer, UPI, and bank transfers.'
  },
  {
    question: 'How fast is your delivery?',
    answer: 'Depending on the service, we deliver between 24–72 hours.'
  },
  {
    question: 'Do you offer revision support?',
    answer: 'Absolutely. Most plans include up to 2 revisions free of charge.'
  },
  {
    question: 'Is my data safe with you?',
    answer: '100%. We sign NDAs and follow strict privacy protocols.'
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <section className="py-20 px-4 bg-[var(--card-bg-color)]" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 orbitron-font">
          Frequently Asked Questions
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-12"></div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ${
                inView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                className="w-full text-left p-6 bg-[var(--bg-color)] rounded-lg hover:shadow-md transition-all duration-300"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="flex-shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="flex-shrink-0 ml-4" />
                  )}
                </div>
                
                <div
                  className={`mt-2 text-[var(--text-muted-color)] overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  {faq.answer}
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;