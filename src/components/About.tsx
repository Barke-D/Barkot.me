import React from 'react';
import { motion } from 'motion/react';
import { useEngMode } from '../context/EngModeContext';
import { EngBadge } from './EngBadge';
import { GraduationCap, Code2, Globe2, BrainCircuit } from 'lucide-react';

export function About() {
  const { isEngMode } = useEngMode();

  return (
    <section id="about" className="py-24 relative bg-white overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-purple-100/40 blur-[100px]" />
        <div className="absolute top-[60%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-50/50 blur-[80px]" />
      </div>

      <EngBadge text="<Section id='about' type='bio' />" className="top-8 left-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-neutral-900">About Me</h2>
          <div className="h-px bg-neutral-200 flex-grow"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-4xl"
        >
          <h3 className="text-2xl sm:text-3xl lg:text-4xl leading-tight text-neutral-800 font-bold mb-6">
            Bridging the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">artificial intelligence</span> and practical, real-world software.
          </h3>
          <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed">
            I am a student with an intended concentration in AI and practical experience building web platforms, internal systems, and technology concepts for education, accessibility, business operations, and community wellness.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Background Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 bg-neutral-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] glass-border rounded-3xl flex flex-col h-full hover:bg-neutral-50/60 transition-colors"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-neutral-100 mb-6">
              <GraduationCap size={24} />
            </div>
            <h4 className="text-xl font-bold text-neutral-900 mb-3">Academic Foundation</h4>
            <p className="text-neutral-600 leading-relaxed flex-grow">
              Currently a student at <strong>Shaggar Institute of Technology</strong>. My background is rooted in software development, building real platforms for schools, organizations, and clients from the ground up.
            </p>
          </motion.div>

          {/* Full-Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 bg-neutral-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] glass-border rounded-3xl flex flex-col h-full hover:bg-neutral-50/60 transition-colors"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-neutral-100 mb-6">
              <Code2 size={24} />
            </div>
            <h4 className="text-xl font-bold text-neutral-900 mb-3">Product Development</h4>
            <p className="text-neutral-600 leading-relaxed flex-grow">
              My strongest area is full-stack development. I enjoy the entire process—from figuring out what needs to be built to designing the system architecture, implementing it, and shipping it.
            </p>
          </motion.div>

          {/* Real-World Impact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 bg-neutral-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] glass-border rounded-3xl flex flex-col h-full hover:bg-neutral-50/60 transition-colors md:col-span-2 lg:col-span-1"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm border border-neutral-100 mb-6">
              <Globe2 size={24} />
            </div>
            <h4 className="text-xl font-bold text-neutral-900 mb-3">Real-World Focus</h4>
            <p className="text-neutral-600 leading-relaxed flex-grow">
              I am highly interested in building technology that works in <em>real-world environments</em>, including challenging constraints where connectivity and language resources may be limited.
            </p>
          </motion.div>

          {/* Current AI Focus Card (Full Width) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2 lg:col-span-3 p-8 sm:p-10 bg-gradient-to-br from-purple-50/60 to-indigo-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.06)] glass-border rounded-3xl relative overflow-hidden group mt-2"
          >
            <EngBadge text="{ focus: ['NLP', 'Amharic', 'CV', 'RAG'] }" className="top-6 right-6" />
            
            {/* Decorative background blur */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-200/50 rounded-full blur-[80px] group-hover:bg-purple-300/50 transition-colors duration-700 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:items-center">
              <div className="lg:w-1/3">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-purple-600 shadow-sm border border-purple-100 mb-6">
                  <BrainCircuit size={28} />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-3">Current Focus</h3>
                <p className="text-neutral-700 leading-relaxed">
                  I am increasingly focused on Artificial Intelligence and Machine Learning, aiming to solve complex, localized problems.
                </p>
              </div>
              
              <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 lg:mt-0">
                {[
                  'Natural Language Processing', 
                  'Amharic Language Tech', 
                  'Speech-to-Text', 
                  'RAG Systems', 
                  'Computer Vision', 
                  'Model Evaluation'
                ].map((tag, i) => (
                  <motion.div 
                    key={tag}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="bg-white/90 backdrop-blur-sm border border-purple-100/60 px-4 py-3 sm:py-4 rounded-xl shadow-sm text-sm font-semibold text-purple-800 flex items-center justify-center text-center cursor-default hover:shadow-md hover:border-purple-200 transition-all"
                  >
                    {tag}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
