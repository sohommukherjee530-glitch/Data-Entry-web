import React from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  FileText, 
  Download,
  Image,
  File,
  Folder
} from 'lucide-react';

interface File {
  id: string;
  name: string;
  type: 'image' | 'document' | 'spreadsheet';
  size: string;
  date: string;
  project: string;
}

const files: File[] = [
  {
    id: '1',
    name: 'Website Mockup.png',
    type: 'image',
    size: '2.5 MB',
    date: '2025-03-01',
    project: 'Website Redesign',
  },
  {
    id: '2',
    name: 'Data Analysis.xlsx',
    type: 'spreadsheet',
    size: '1.2 MB',
    date: '2025-03-10',
    project: 'Data Entry Project',
  },
  {
    id: '3',
    name: 'Campaign Report.pdf',
    type: 'document',
    size: '3.8 MB',
    date: '2025-02-15',
    project: 'Email Campaign',
  },
];

const ClientFiles: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const getFileIcon = (type: string) => {
    switch (type)  {
      case 'image':
        return <Image className="w-6 h-6 text-purple-500" />;
      case 'spreadsheet':
        return <FileText className="w-6 h-6 text-green-500" />;
      case 'document':
        return <File className="w-6 h-6 text-blue-500" />;
      default:
        return <File className="w-6 h-6" />;
    }
  };

  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Files & Deliverables</h1>
        <p className="text-[var(--text-muted-color)]">
          Access and download your project files
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {files.map((file) => (
          <div
            key={file.id}
            className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[var(--bg-color)]">
                {getFileIcon(file.type)}
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{file.name}</h3>
                <p className="text-sm text-[var(--text-muted-color)] mb-2">{file.project}</p>
                <div className="flex items-center gap-4 text-sm text-[var(--text-muted-color)]">
                  <span>{file.size}</span>
                  <span>{file.date}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-4 flex items-center justify-center px-4 py-2 rounded-lg bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 transition-all duration-300">
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientFiles;