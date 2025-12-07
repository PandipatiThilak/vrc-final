import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const servicesItems = [
    { name: 'Cloud Services', path: '/services/cloud' },
    { name: 'Web Development', path: '/services/webdev' },
    { name: 'Data Analytics', path: '/services/data' },
    { name: 'AI Solutions', path: '/services/ai' },
  ];

  const toggleServices = () => {
    setServicesOpen(!servicesOpen);
  };

  return (
    <nav className="bg-gray-900/95 backdrop-blur-md border-b border-gray-800 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo - FIXED: Using your original logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <div className="w-10 h-10 mr-3 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center p-1">
                <img 
                  src="/images/logo.png" 
                  alt="VRC Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  VRC Pvt. Ltd
                </span>
                <span className="text-xs text-gray-400 font-medium">Innovating Excellence</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === '/' 
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
            >
              Home
            </Link>
            
            <Link 
              to="/about" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === '/about' 
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
            >
              About Us
            </Link>
            
            {/* Services Dropdown - FIXED: Now stays open when clicked */}
            <div 
              className="relative" 
              ref={servicesRef}
            >
              <button 
                className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
                  location.pathname.startsWith('/services') || servicesOpen
                    ? 'text-blue-400 bg-gray-800/50' 
                    : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
                }`}
                onClick={toggleServices}
                onMouseEnter={() => setServicesOpen(true)}
              >
                <span>Services</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu - FIXED: Proper hover handling */}
              {servicesOpen && (
                <div 
                  className="absolute left-0 mt-3 w-56 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl overflow-hidden"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  {/* Arrow indicator */}
                  <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-t border-l border-gray-800 transform rotate-45" />
                  
                  <div className="pt-4 pb-2">
                    {servicesItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className={`block px-6 py-3 text-sm transition-all duration-300 hover:bg-gray-800/50 group ${
                          location.pathname === item.path
                            ? 'text-blue-400 font-medium bg-gray-800/30'
                            : 'text-gray-300 hover:text-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {item.name}
                        </div>
                      </Link>
                    ))}
                    
                    {/* View All Link */}
                    <div className="mt-2 pt-2 border-t border-gray-800">
                      <Link
                        to="/services"
                        className="block px-6 py-3 text-sm text-gray-400 hover:text-blue-300 transition-colors duration-300 group"
                        onClick={() => setServicesOpen(false)}
                      >
                        <div className="flex items-center justify-between">
                          <span>View All Services</span>
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link 
              to="/industries" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === '/industries' 
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
            >
              Industries
            </Link>
            
            <Link 
              to="/projects" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === '/projects' 
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
            >
              Projects
            </Link>
            
            <Link 
              to="/contact" 
              className="px-6 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-blue-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
            >
              Contact
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-blue-300 hover:bg-gray-800/30 transition-all duration-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-4 py-3 space-y-1">
            <Link
              to="/"
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                location.pathname === '/'
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            
            <Link
              to="/about"
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                location.pathname === '/about'
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            
            {/* Mobile Services Section - FIXED: Now stays open when clicked */}
            <div className="px-4 py-3">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-blue-300 hover:bg-gray-800/30 transition-all duration-300"
              >
                <span>Services</span>
                <svg 
                  className={`w-5 h-5 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {mobileServicesOpen && (
                <div className="space-y-1 pl-6 mt-2 border-l border-gray-800">
                  {servicesItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`block px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                        location.pathname === item.path
                          ? 'text-blue-400 bg-gray-800/50' 
                          : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
                      }`}
                      onClick={() => {
                        setIsOpen(false);
                        setMobileServicesOpen(false);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        {item.name}
                      </div>
                    </Link>
                  ))}
                  <Link
                    to="/services"
                    className="block px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-blue-300 transition-colors duration-300"
                    onClick={() => {
                      setIsOpen(false);
                      setMobileServicesOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full border border-gray-600" />
                      View All Services
                    </div>
                  </Link>
                </div>
              )}
            </div>
            
            <Link
              to="/industries"
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                location.pathname === '/industries'
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Industries
            </Link>
            
            <Link
              to="/projects"
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                location.pathname === '/projects'
                  ? 'text-blue-400 bg-gray-800/50' 
                  : 'text-gray-300 hover:text-blue-300 hover:bg-gray-800/30'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
            
            <Link
              to="/contact"
              className="block px-4 py-3 rounded-lg text-base font-medium bg-gradient-to-r from-blue-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-blue-500 transition-all duration-300 mt-4"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}