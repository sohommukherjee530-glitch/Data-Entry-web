import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { 
  Activity,
  Users,
  Package,
  BarChart2,
  Settings,
  Shield,
  LogOut
} from 'lucide-react';

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Activity, label: 'Activity Monitor', path: '/admin/activity' },
    { icon: Users, label: 'Client Manager', path: '/admin/clients' },
    { icon: Package, label: 'Project Tracker', path: '/admin/projects' },
    { icon: BarChart2, label: 'Analytics', path: '/admin/analytics' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
    { icon: Shield, label: 'Access Control', path: '/admin/access' },
  ];

  const handleLogout = () => {
    // Handle logout logic here
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-color)]">
      <aside className="w-64 bg-[var(--card-bg-color)] border-r border-[var(--border-color)] p-6">
        <div className="mb-8">
          <h1 className="text-xl font-bold orbitron-font">Admin Panel</h1>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex items-center w-full p-3 rounded-lg transition-all duration-300 hover:bg-yellow-500/10 hover:text-yellow-500"
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
          
          <button
            onClick={handleLogout}
            className="flex items-center w-full p-3 rounded-lg transition-all duration-300 hover:bg-red-500/10 hover:text-red-500 mt-8"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </nav>
      </aside>
      
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;