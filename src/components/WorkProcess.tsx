import React from 'react';
import { useInView } from 'react-intersection-observer';
import { MessageSquare, Search, PlayCircle, CheckCircle2, HeartHandshake } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'You Reach Out',
    description: 'Submit your requirements and preferred timeline through our contact form.'
  },
  {
    icon: Search,
    title: 'We Analyze & Assign',
    description: 'Our experts review your task and assign the right specialist instantly.'
  },
  {
    icon: PlayCircle,
    title: 'Execution Begins',
    description: 'Work is delivered with precision, confidentiality, and progress tracking.'
  },
  {
    icon: CheckCircle2,
    title: 'Review & Feedback',
    description: 'You review the submission. Need changes? We revise swiftly.'
  },
  {
    icon: HeartHandshake,
    title: 'Final Delivery + Ongoing Support',
    description: 'You receive the final files. We offer continued support, even post-delivery.'
  }
];

const WorkProcess: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <section className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 orbitron-font">
          How We Work
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 mx-auto mb-12"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative transition-all duration-700 ${
                inView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mb-4 transition-all duration-300 hover:shadow-gold">
                  <step.icon className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-sm">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-yellow-500 to-yellow-300 transform -translate-x-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;