import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  FileText, 
  Download,
  ExternalLink,
  Calendar,
  Clock
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'pending';
  date: string;
  deadline: string;
  progress: number;
}

const projects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    status: 'active',
    date: '2025-03-01',
    deadline: '2025-04-01',
    progress: 65,
  },
  {
    id: '2',
    name: 'Data Entry Project',
    status: 'completed',
    date: '2025-02-15',
    deadline: '2025-03-15',
    progress: 100,
  },
  {
    id: '3',
    name: 'Email Campaign',
    status: 'pending',
    date: '2025-03-10',
    deadline: '2025-03-25',
    progress: 30,
  },
];

const ClientProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-500/10 text-blue-500';
      case 'completed':
        return 'bg-green-500/10 text-green-500';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  const downloadProject = (format: 'pdf' | 'excel' | 'word') => {
    // Implementation for file download
    console.log(`Downloading project in ${format} format`);
  };

  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Projects</h1>
        <p className="text-[var(--text-muted-color)]">
          View and manage all your projects
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                <div className="flex items-center gap-4 text-sm text-[var(--text-muted-color)]">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Started: {project.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Deadline: {project.deadline}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(project.status)}`}>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </span>
                
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn btn-outline px-4 py-2"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Details
                </button>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-[var(--text-muted-color)]">{project.progress}%</span>
              </div>
              <div className="w-full h-2 bg-[var(--border-color)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-500 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
            
            {selectedProject?.id === project.id && (
              <div className="mt-6 p-4 bg-[var(--bg-color)] rounded-lg">
                <h4 className="font-semibold mb-4">Download Project Files</h4>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => downloadProject('pdf')}
                    className="flex items-center px-4 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all duration-300"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    PDF
                  </button>
                  
                  <button
                    onClick={() => downloadProject('excel')}
                    className="flex items-center px-4 py-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-all duration-300"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Excel
                  </button>
                  
                  <button
                    onClick={() => downloadProject('word')}
                    className="flex items-center px-4 py-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-all duration-300"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Word
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientProjects;