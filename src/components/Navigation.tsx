import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Terminal, TerminalSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEngMode } from '../context/EngModeContext';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const { isEngMode, toggleEngMode } = useEngMode();

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'AI/ML Lab', href: '#ai-lab' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
        setIsOpen(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
      setScrolled(currentScrollY > 20);
      
      const sectionIds = ['home', ...links.map(l => l.href.substring(1))];
      let current = 'home';
      for (const section of sectionIds) {
        const el = document.getElementById(section);
        if (el && currentScrollY >= el.offsetTop - 300) {
          current = section;
        }
      }
      setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [links]);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-transform duration-500 pt-4 px-4 sm:px-6 lg:px-8 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className={`max-w-7xl mx-auto flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-white/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-white/60 rounded-full px-4 sm:px-6 py-2.5' : 'bg-transparent py-2'}`}>
        
        {/* Logo - Force left alignment */}
        <div className="flex-1 flex justify-start">
          <a href="#" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight text-neutral-900 flex items-center">
              <div className="relative w-6 h-6 mr-2 flex items-center justify-center">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-purple-600"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-purple-600"></div>
                <span className="font-bold text-lg text-purple-600 leading-none pb-0.5">B</span>
              </div>
              <span className="hidden sm:inline">Barkot.</span>
            </span>
          </a>
        </div>

        {/* Desktop Nav - Centered pill */}
        <div className="hidden md:flex flex-none items-center space-x-1 bg-white/50 backdrop-blur-md p-1.5 rounded-full border border-white/60 shadow-sm">
          {links.filter(link => link.name !== 'Contact').map(link => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive 
                    ? 'bg-white text-purple-700 shadow-sm' 
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Actions - Force right alignment */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <a 
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            Contact
          </a>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 -mr-2 text-neutral-600 hover:text-neutral-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-xl border border-neutral-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map(link => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-purple-50 text-purple-700'
                        : 'text-neutral-700 hover:text-purple-600 hover:bg-purple-50/50'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
