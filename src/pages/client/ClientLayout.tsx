import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Folder, CreditCard, Download } from 'lucide-react';

const ClientLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-[var(--bg-color)]">
      <aside className="w-64 bg-[var(--card-bg-color)] border-r border-[var(--border-color)] p-6">
        <div className="mb-8">
          <img src="/logo.png" alt="OutSkill India" className="h-12" />
        </div>
        
        <nav className="space-y-2">
          <NavLink
            to="/client/dashboard"
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-yellow-500/10 text-yellow-500'
                  : 'hover:bg-yellow-500/5 hover:text-yellow-500'
              }`
            }
          >
            <Home className="w-5 h-5 mr-3" />
            Overview
          </NavLink>
          
          <NavLink
            to="/client/projects"
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-yellow-500/10 text-yellow-500'
                  : 'hover:bg-yellow-500/5 hover:text-yellow-500'
              }`
            }
          >
            <Folder className="w-5 h-5 mr-3" />
            My Projects
          </NavLink>
          
          <NavLink
            to="/client/invoices"
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-yellow-500/10 text-yellow-500'
                  : 'hover:bg-yellow-500/5 hover:text-yellow-500'
              }`
            }
          >
            <CreditCard className="w-5 h-5 mr-3" />
            My Invoices
          </NavLink>
          
          <NavLink
            to="/client/files"
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-yellow-500/10 text-yellow-500'
                  : 'hover:bg-yellow-500/5 hover:text-yellow-500'
              }`
            }
          >
            <Download className="w-5 h-5 mr-3" />
            Files / Deliverables
          </NavLink>
        </nav>
      </aside>
      
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default ClientLayout;