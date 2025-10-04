import React from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  BarChart, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Download
} from 'lucide-react';

const ClientDashboard: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const stats = [
    {
      label: 'Active Projects',
      value: '3',
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Completed',
      value: '12',
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Pending Review',
      value: '2',
      icon: AlertCircle,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      label: 'Downloads',
      value: '25',
      icon: Download,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Client!</h1>
        <p className="text-[var(--text-muted-color)]">
          Here's an overview of your projects and activities
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`${stat.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-[var(--text-muted-color)]">{stat.label}</p>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
          <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((_, index) => (
              <div
                key={index}
                className="flex items-center p-4 rounded-lg bg-[var(--bg-color)] hover:bg-yellow-500/5 transition-all duration-300"
              >
                <div className="w-2 h-2 rounded-full bg-yellow-500 mr-4"></div>
                <div>
                  <h4 className="font-medium">Project Update</h4>
                  <p className="text-sm text-[var(--text-muted-color)]">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300">
          <h2 className="text-xl font-semibold mb-6">Project Timeline</h2>
          <div className="space-y-6">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="relative pl-6 pb-6 last:pb-0">
                <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-yellow-500"></div>
                <div className="absolute left-1 top-4 w-[1px] h-full bg-[var(--border-color)]"></div>
                <h4 className="font-medium">Milestone {index + 1}</h4>
                <p className="text-sm text-[var(--text-muted-color)]">Due in 3 days</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;