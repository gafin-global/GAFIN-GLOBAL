import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Rocket, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { 
    name: 'About', 
    path: '/about',
    children: [
      { name: 'Our Story', path: '/about' },
      { name: 'Contact Us', path: '/about/contact' },
    ]
  },
  { 
    name: 'Programs', 
    path: '/programs',
    children: [
      { name: 'Our Programs', path: '/programs' },
      { name: 'Partners', path: '/programs/partners' },
    ]
  },
  { 
    name: 'Advisors', 
    path: '/advisors',
    children: [
      { name: 'Become an Advisor', path: '/advisors' },
      { name: 'Hire an expert', path: '/advisors/experts' },
    ]
  },
  { name: 'Ideas', path: '/ideas' },
  { name: 'Academy', path: '/academy' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="https://ais-dev-lx3jsalqival6fgoax3pzx-42156116979.europe-west2.run.app/input_file_0.png" 
            alt="GAFIN Logo" 
            className="h-12 w-auto group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.path} 
              className="relative group"
              onMouseEnter={() => link.children && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {link.children ? (
                <div className="flex items-center gap-1 cursor-pointer">
                  <Link
                    to={link.path}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-maroon-600 flex items-center gap-1",
                      location.pathname.startsWith(link.path) ? "text-maroon-800 font-bold" : "text-gray-600"
                    )}
                  >
                    {link.name}
                    <ChevronDown size={14} className={cn("transition-transform", activeDropdown === link.name && "rotate-180")} />
                  </Link>
                  
                  {/* Dropdown */}
                  <AnimatePresence>
                    {activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden py-2"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className={cn(
                              "block px-6 py-3 text-sm transition-colors hover:bg-maroon-50 hover:text-maroon-800",
                              location.pathname === child.path ? "text-maroon-800 font-bold bg-maroon-50" : "text-gray-600"
                            )}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-maroon-600",
                    location.pathname === link.path ? "text-maroon-800 font-bold" : "text-gray-600"
                  )}
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
          <a
            href="https://form.jotform.com/260956269527066"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-maroon-800 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-maroon-700 transition-all hover:shadow-lg active:scale-95"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-maroon-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t md:hidden p-4 flex flex-col gap-1 overflow-y-auto max-h-[80vh]"
          >
            {navLinks.map((link) => (
              <div key={link.path}>
                {link.children ? (
                  <div className="flex flex-col">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-2 mt-2">
                      {link.name}
                    </div>
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-base font-medium py-2 px-6 rounded-lg hover:bg-gray-50 transition-colors",
                          location.pathname === child.path ? "text-maroon-800 bg-maroon-50" : "text-gray-600"
                        )}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-base font-medium py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                      location.pathname === link.path ? "text-maroon-800 bg-maroon-50" : "text-gray-600"
                    )}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 px-2">
              <a
                href="https://form.jotform.com/260956269527066"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="bg-maroon-800 text-white px-6 py-3 rounded-xl text-center font-bold block text-sm"
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
