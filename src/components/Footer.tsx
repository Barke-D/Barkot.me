import React from 'react';
import { EngBadge } from './EngBadge';
import { Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-50 py-12 border-t border-neutral-200 relative overflow-hidden">
      <EngBadge text="<Footer layout='simple' />" className="top-4 left-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-bold tracking-tight text-neutral-900 flex items-center mb-2">
              <div className="relative w-5 h-5 mr-2 flex items-center justify-center">
                <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t-2 border-l-2 border-purple-600"></div>
                <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b-2 border-r-2 border-purple-600"></div>
                <span className="font-bold text-sm text-purple-600 leading-none pb-0.5">B</span>
              </div>
              Barkot Desalegn Shetie
            </span>
            <p className="text-sm font-medium text-neutral-500">
              AI & ML Student / Software Engineer
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/barkot-shetie-51133b39a" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-200/50 text-neutral-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="mailto:barkotshetie@gmail.com" className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-200/50 text-neutral-600 hover:bg-purple-50 hover:text-purple-600 transition-colors">
              <Mail size={18} />
            </a>
          </div>

          <p className="text-sm text-neutral-400">
            &copy; {new Date().getFullYear()} Barkot Desalegn Shetie. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
