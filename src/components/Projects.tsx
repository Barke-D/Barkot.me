import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EngBadge } from './EngBadge';
import { ChevronRight, ArrowUpRight, Database, Server, Smartphone, Zap } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problem?: string;
  approach?: string;
  technology?: string[];
  status?: string;
  icon: React.ElementType;
}

const projects: Project[] = [
  {
    id: 'crewspace',
    title: 'CrewSpace',
    subtitle: 'Collaborative Team Management Platform',
    category: 'Full-Stack / Product',
    description: 'Built a collaborative platform with real-time chat, task management, assignment management, deadline tracking, authentication, shared file/resource management, and a responsive UI. Implemented Firebase real-time synchronization to keep team activity and project information current across users.',
    technology: ['React', 'Firebase', 'Real-time Sync', 'Auth'],
    status: 'Deployed (Regional Recognition by Amhara Science and Technology Commission)',
    icon: Server
  },
  {
    id: 'ethiosign',
    title: 'EthioSign',
    subtitle: 'AI Smart Glove for Ethiopian Sign Language Recognition',
    category: 'Hardware + AI + Accessibility',
    description: 'Designed a 3D-printed smart glove paired with a machine-learning and mobile-software concept for real-time gesture recognition. Defined the innovation-lab application\'s product scope and technical architecture, with a Ge\'ez/Amharic-language focus.',
    problem: 'Lack of accessible real-time translation for Ethiopian Sign Language.',
    approach: 'Glove → Sensors → ML Model → Gesture → Text/Output',
    technology: ['3D Printing', 'Hardware Sensors', 'ML Gesture Recognition', 'Mobile Software'],
    status: 'In active development / Prototype',
    icon: Smartphone
  },
  {
    id: 'digital-library',
    title: 'Digital Library System',
    subtitle: 'Educational Resource Platform',
    category: 'Education Tech',
    description: 'Developed a digital-library platform designed to organize and provide access to educational resources.',
    status: 'Recognized by Amhara Education Ministry',
    icon: Database
  },
  {
    id: 'alx-wellness',
    title: 'ALX Wellness Hackathon',
    subtitle: 'Workplace Mental Wellness Platform',
    category: 'Product Design / Accessibility',
    description: 'Built a B2B mental-wellness product with a four-person team. The platform offered USSD, SMS, and WhatsApp access tiers for users with low connectivity. Designed an Amharic-first user experience and produced the team\'s structured pitch document.',
    technology: ['USSD', 'SMS', 'WhatsApp API', 'Product Design'],
    icon: Zap
  },
  {
    id: 'smart-attendance',
    title: 'Smart Attendance System',
    subtitle: 'Computer Vision / Automation',
    category: 'Computer Vision',
    description: 'Built a face-scan-based attendance system for automated attendance capture and record management.',
    technology: ['Computer Vision', 'Face Recognition', 'Record Management'],
    icon: Server
  }
];

export function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-[#fafafa]">
      <EngBadge text="<Section id='projects' state={expandedId} />" className="top-8 left-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-neutral-900">Featured Work</h2>
          <div className="h-px bg-neutral-200 flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const Icon = project.icon;
            
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={project.id}
                className={`group relative overflow-hidden transition-all duration-300 glass-border rounded-2xl ${
                  isExpanded ? 'bg-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-[12px]' : 'bg-white/40 hover:bg-white/50 shadow-sm hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)] backdrop-blur-[12px]'
                }`}
              >
                <div 
                  className="p-6 sm:p-8 cursor-pointer flex flex-col sm:flex-row gap-6 items-start"
                  onClick={() => setExpandedId(isExpanded ? null : project.id)}
                >
                  <div className={`p-4 rounded-xl transition-colors ${isExpanded ? 'bg-purple-100 text-purple-600' : 'bg-neutral-100 text-neutral-500 group-hover:bg-purple-50 group-hover:text-purple-600'}`}>
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-2xl font-semibold text-neutral-900 group-hover:text-purple-700 transition-colors">
                        {project.title}
                      </h3>
                      {project.category && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">
                          {project.category}
                        </span>
                      )}
                    </div>
                    <p className="text-neutral-500 font-medium mb-4">{project.subtitle}</p>
                    
                    {!isExpanded && (
                      <div className="flex items-center text-sm font-medium text-purple-600 mt-4">
                        View Case Study <ChevronRight size={16} className="ml-1" />
                      </div>
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden border-t border-neutral-100"
                    >
                      <div className="p-6 sm:p-8 sm:pl-28 bg-neutral-50/50">
                        <EngBadge text={`<CaseStudy id="${project.id}" />`} className="top-4 right-4" />
                        
                        <div className="prose prose-neutral max-w-none">
                          <p className="text-neutral-600 leading-relaxed">{project.description}</p>
                          
                          {project.problem && (
                            <div className="mt-6">
                              <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-2">The Problem</h4>
                              <p className="text-neutral-600">{project.problem}</p>
                            </div>
                          )}
                          
                          {project.approach && (
                            <div className="mt-6">
                              <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-2">Approach / Architecture</h4>
                              <div className="font-mono text-sm bg-neutral-100 p-3 rounded-lg text-neutral-700 border border-neutral-200">
                                {project.approach}
                              </div>
                            </div>
                          )}
                          
                          {project.technology && (
                            <div className="mt-6">
                              <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">Technologies</h4>
                              <div className="flex flex-wrap gap-2">
                                {project.technology.map(tech => (
                                  <span key={tech} className="px-3 py-1 bg-white border border-neutral-200 rounded-full text-xs font-medium text-neutral-700 shadow-sm">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {project.status && (
                            <div className="mt-8 flex items-center">
                              <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
                              <span className="text-sm font-medium text-neutral-700">Status: {project.status}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
