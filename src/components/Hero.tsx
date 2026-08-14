import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Linkedin } from 'lucide-react';
import { EngBadge } from './EngBadge';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-32 pb-12 overflow-hidden">
      
      {/* Liquid Glass Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            x: [0, 40, -20, 0], 
            y: [0, -50, 30, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-300/40 rounded-full mix-blend-multiply filter blur-[80px]"
        />
        <motion.div 
          animate={{ 
            x: [0, -40, 30, 0], 
            y: [0, 40, -30, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-indigo-300/40 rounded-full mix-blend-multiply filter blur-[80px]"
        />
        <motion.div 
          animate={{ 
            x: [0, 20, -40, 0], 
            y: [0, 30, -20, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 left-1/3 w-64 h-64 md:w-96 md:h-96 bg-pink-300/30 rounded-full mix-blend-multiply filter blur-[80px]"
        />
      </div>

      <EngBadge text="<Hero id='home' layout='grid' />" className="top-24 left-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="order-2 md:order-1 relative z-10"
          >
            <EngBadge text="<Typography variant='h1' />" className="-top-6 left-0" delay={0.3} />
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-neutral-900 leading-[1.1] mb-6">
              Building software.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                Teaching machines.
              </span>
            </h1>
            
            <p className="text-lg text-neutral-600 mb-8 max-w-lg leading-relaxed">
              Bridging full-stack software engineering with artificial intelligence to build real-world products and Amharic-language technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 relative">
              <EngBadge text="<ButtonGroup primaryAction='scroll' />" className="-top-6 left-0" delay={0.6} />
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a href="#projects" className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-neutral-900 hover:bg-neutral-800 shadow-sm transition-all hover:-translate-y-0.5">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <div className="flex gap-4">
                  <a href="#contact" className="flex-1 sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-neutral-200 text-base font-medium rounded-lg text-neutral-700 bg-white hover:bg-neutral-50 hover:border-neutral-300 transition-all hover:-translate-y-0.5">
                    Contact Me
                  </a>
                  <a href="https://www.linkedin.com/in/barkot-shetie-51133b39a" target="_blank" rel="noopener noreferrer" className="w-[50px] h-[50px] shrink-0 flex items-center justify-center rounded-lg bg-neutral-100/80 border border-neutral-200 text-neutral-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all hover:-translate-y-0.5">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-1 md:order-2 flex justify-center md:justify-end relative"
          >
            <EngBadge text="<ImageRenderer src='image.jpg' optimized />" className="top-0 right-0" delay={0.8} />
            <div className="relative p-6 sm:p-8 w-full max-w-sm sm:max-w-[18rem] md:max-w-md mx-auto md:mr-0">
              {/* Brackets motif from inspiration */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-purple-600"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-purple-600"></div>
              
              {/* Image container */}
              <div className="relative aspect-[3/4] bg-neutral-100 rounded-lg overflow-hidden shadow-xl shadow-purple-900/5">
                <img 
                  src="/image.jpg" 
                  alt="Barkot Desalegn Shetie" 
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/20 to-transparent"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <a href="#about" className="text-neutral-400 hover:text-purple-600 transition-colors">
          <ChevronDown size={24} />
        </a>
      </div>
    </section>
  );
}
