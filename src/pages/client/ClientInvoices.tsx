import React from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  FileText, 
  Download,
  DollarSign,
  Calendar,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface Invoice {
  id: string;
  projectName: string;
  amount: number;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

const invoices: Invoice[] = [
  {
    id: 'INV-001',
    projectName: 'Website Redesign',
    amount: 1500,
    date: '2025-03-01',
    dueDate: '2025-03-15',
    status: 'paid',
  },
  {
    id: 'INV-002',
    projectName: 'Data Entry Project',
    amount: 800,
    date: '2025-03-10',
    dueDate: '2025-03-24',
    status: 'pending',
  },
  {
    id: 'INV-003',
    projectName: 'Email Campaign',
    amount: 1200,
    date: '2025-02-15',
    dueDate: '2025-03-01',
    status: 'overdue',
  },
];

const ClientInvoices: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-500/10 text-green-500';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500';
      case 'overdue':
        return 'bg-red-500/10 text-red-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  const downloadInvoice = (format: 'pdf' | 'excel' | 'word') => {
    // Implementation for invoice download
    console.log(`Downloading invoice in ${format} format`);
  };

  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Invoices</h1>
        <p className="text-[var(--text-muted-color)]">
          View and download your invoices
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="bg-[var(--card-bg-color)] p-6 rounded-xl border border-[var(--border-color)] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold">{invoice.projectName}</h3>
                  <span className="text-sm text-[var(--text-muted-color)]">({invoice.id})</span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-[var(--text-muted-color)]">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Issued: {invoice.date}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Due: {invoice.dueDate}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="flex items-center text-xl font-semibold">
                  <DollarSign className="w-5 h-5" />
                  {invoice.amount}
                </span>
                
                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(invoice.status)}`}>
                  {invoice.status === 'paid' && <CheckCircle className="w-4 h-4 inline mr-1" />}
                  {invoice.status === 'overdue' && <XCircle className="w-4 h-4 inline mr-1" />}
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={() => downloadInvoice('pdf')}
                className="flex items-center px-4 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                PDF
              </button>
              
              <button
                onClick={() => downloadInvoice('excel')}
                className="flex items-center px-4 py-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Excel
              </button>
              
              <button
                onClick={() => downloadInvoice('word')}
                className="flex items-center px-4 py-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Word
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientInvoices;