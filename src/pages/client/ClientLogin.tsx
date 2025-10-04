import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Home } from 'lucide-react';

const ClientLogin: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, handle authentication here
    navigate('/client/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)] px-4">
      <Link 
        to="/"
        className="fixed top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--card-bg-color)] hover:bg-yellow-500/10 text-[var(--text-color)] hover:text-yellow-500 transition-all duration-300"
      >
        <Home className="w-5 h-5" />
        <span>Back to Home</span>
      </Link>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="OutSkill India" className="h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold orbitron-font">Client Portal Login</h2>
        </div>
        
        <div className="bg-[var(--card-bg-color)] p-8 rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input-minimal pl-10"
                  required
                />
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted-color)]" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="form-input-minimal pl-10"
                  required
                />
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted-color)]" />
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="form-checkbox" />
                <span className="ml-2 text-sm">Remember me</span>
              </label>
              
              <a href="#" className="text-sm text-yellow-600 hover:text-yellow-500">
                Forgot password?
              </a>
            </div>
            
            <button
              type="submit"
              className="w-full btn btn-solid hover:shadow-gold"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClientLogin;