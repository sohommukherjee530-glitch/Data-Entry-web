import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'py-2 bg-opacity-90' : 'py-4 bg-opacity-70'
    } backdrop-blur-md`} style={{ 
      backgroundColor: 'var(--nav-bg-color)'
    }}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img 
            src="/logo.png" 
            alt="OutSkill India" 
            className="h-12 w-auto"
          />
        </Link>
        
        <div className="flex items-center gap-4">
          <button
            className="md:hidden text-2xl"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
          
          <ul className={`md:flex md:items-center md:space-x-6 absolute md:static top-full left-0 w-full md:w-auto 
            ${isMenuOpen ? 'flex flex-col items-center py-4' : 'hidden'} 
            md:py-0 md:flex-row bg-opacity-90 backdrop-blur-md`}
            style={{ 
              backgroundColor: isMenuOpen ? 'var(--nav-bg-color)' : 'transparent',
              boxShadow: isMenuOpen ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none' 
            }}
          >
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  `px-4 py-2 block transition-all duration-300 hover:text-yellow-500 hover:shadow-glow ${
                    isActive ? 'text-yellow-500 shadow-glow' : ''
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) => 
                  `px-4 py-2 block transition-all duration-300 hover:text-yellow-500 hover:shadow-glow ${
                    isActive ? 'text-yellow-500 shadow-glow' : ''
                  }`
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/services" 
                className={({ isActive }) => 
                  `px-4 py-2 block transition-all duration-300 hover:text-yellow-500 hover:shadow-glow ${
                    isActive ? 'text-yellow-500 shadow-glow' : ''
                  }`
                }
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/portfolio" 
                className={({ isActive }) => 
                  `px-4 py-2 block transition-all duration-300 hover:text-yellow-500 hover:shadow-glow ${
                    isActive ? 'text-yellow-500 shadow-glow' : ''
                  }`
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/testimonials" 
                className={({ isActive }) => 
                  `px-4 py-2 block transition-all duration-300 hover:text-yellow-500 hover:shadow-glow ${
                    isActive ? 'text-yellow-500 shadow-glow' : ''
                  }`
                }
              >
                Testimonials
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/contact" 
                className="btn btn-solid px-6 py-3 transition-all duration-300 hover:shadow-gold"
              >
                Contact
              </NavLink>
            </li>
          </ul>
          
          <button 
            onClick={toggleTheme}
            className="ml-4 p-2 rounded-full hover:text-yellow-500 hover:shadow-glow transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;