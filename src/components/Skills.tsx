import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EngBadge } from './EngBadge';
import { useEngMode } from '../context/EngModeContext';
import { 
  Code, Server, Webhook, Database, Layout, 
  DatabaseBackup, BrainCircuit, Cpu, Activity
} from 'lucide-react';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

const radarData = [
  { subject: 'Backend', A: 90, fullMark: 100 },
  { subject: 'AI & ML', A: 85, fullMark: 100 },
  { subject: 'Frontend', A: 85, fullMark: 100 },
  { subject: 'Architecture', A: 80, fullMark: 100 },
  { subject: 'UI / UX', A: 75, fullMark: 100 },
  { subject: 'Data Eng', A: 70, fullMark: 100 },
];

const languageData = [
  { name: 'Python', value: 90, color: 'bg-blue-500' },
  { name: 'TypeScript', value: 85, color: 'bg-blue-600' },
  { name: 'JavaScript', value: 85, color: 'bg-yellow-400' },
  { name: 'SQL', value: 75, color: 'bg-purple-500' },
];

const ecosystem = [
  { name: 'React', weight: 3 },
  { name: 'Node.js', weight: 3 },
  { name: 'Express', weight: 2 },
  { name: 'MongoDB', weight: 2 },
  { name: 'REST APIs', weight: 2 },
  { name: 'Vite', weight: 1 },
  { name: 'Firebase', weight: 3 },
  { name: 'Tailwind CSS', weight: 3 },
  { name: 'Linux', weight: 2 },
  { name: 'Blender 3D', weight: 1 },
  { name: 'NLP & Vision', weight: 3 },
  { name: 'RAG Systems', weight: 3 },
  { name: 'System Design', weight: 3 },
  { name: 'Auth & Security', weight: 2 },
];

const flows = {
  software: [
    { name: 'Python', desc: 'Core scripting and backend logic.', icon: Code },
    { name: 'Backend', desc: 'Node.js, Express, and Server-side engineering.', icon: Server },
    { name: 'APIs', desc: 'REST architecture and Firebase integrations.', icon: Webhook },
    { name: 'Databases', desc: 'MongoDB, SQL, and structural data modeling.', icon: Database },
    { name: 'Frontend', desc: 'React, TypeScript, and modern UI engineering.', icon: Layout }
  ],
  ai: [
    { name: 'Data', desc: 'Dataset collection, cleaning, and formatting.', icon: DatabaseBackup },
    { name: 'NLP & Vision', desc: 'Domain-specific problem formulation.', icon: BrainCircuit },
    { name: 'Models', desc: 'Fine-tuning, Whisper, YOLOv8, and embeddings.', icon: Cpu },
    { name: 'Evaluation', desc: 'Benchmarking accuracy, latency, and viability.', icon: Activity }
  ]
};

export function Skills() {
  const { isEngMode } = useEngMode();
  const [activeFlow, setActiveFlow] = useState<'software' | 'ai'>('software');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 relative bg-white">
      <EngBadge text="<Section id='skills' mode='interactive' />" className="top-8 left-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl font-bold text-neutral-900">Capabilities</h2>
          <div className="h-px bg-neutral-200 flex-grow"></div>
        </div>

        <div className="flex flex-col gap-16">
          
          {/* Interactive Architecture Full Width */}
          <div className="w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
              <div>
                <h3 className="text-2xl font-bold text-neutral-900">Interactive Architecture</h3>
                <p className="text-neutral-500 mt-1">Hover over nodes to view technical implementation details.</p>
              </div>
              <div className="flex gap-2 p-1.5 bg-neutral-100 rounded-xl">
                <button 
                  onClick={() => setActiveFlow('software')}
                  className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeFlow === 'software' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
                >
                  Software Engineering
                </button>
                <button 
                  onClick={() => setActiveFlow('ai')}
                  className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeFlow === 'ai' ? 'bg-purple-600 text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
                >
                  AI & ML Pipelines
                </button>
              </div>
            </div>

            <div className="relative w-full overflow-x-auto pb-8 pt-4 hide-scrollbar">
              <div className="relative min-w-[800px] p-8 sm:p-12 glass-border-dark bg-neutral-900 rounded-3xl flex items-center justify-between">
                
                {/* Background grid for architecture feel */}
                <div className="absolute inset-0 opacity-[0.07] pointer-events-none rounded-3xl" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-16 right-16 h-1 bg-neutral-800 -translate-y-1/2 rounded-full overflow-hidden">
                  {/* Animated gradient pulse traveling through the line */}
                  <motion.div 
                    className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                    animate={{ left: ['-50%', '150%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                
                {flows[activeFlow].map((node, idx) => {
                  const Icon = node.icon;
                  const isHovered = hoveredNode === node.name;
                  
                  return (
                    <div 
                      key={node.name}
                      onMouseEnter={() => setHoveredNode(node.name)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="relative z-10 flex flex-col items-center group cursor-pointer"
                      style={{ width: '120px' }}
                    >
                      {/* Node Circle */}
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 border-2 ${
                        isHovered 
                          ? (activeFlow === 'ai' ? 'bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-110' : 'bg-white/10 border-white/40 text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] scale-110') 
                          : 'bg-neutral-800 border-neutral-700 text-neutral-400 group-hover:border-neutral-500 group-hover:text-neutral-300'
                      }`}>
                        <Icon size={28} strokeWidth={1.5} />
                      </div>
                      
                      {/* Node Label */}
                      <span className={`text-sm font-semibold text-center transition-colors ${isHovered ? 'text-white' : 'text-neutral-400'}`}>
                        {node.name}
                      </span>
                      
                      {/* Tooltip Popup */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute top-full mt-4 w-48 p-4 bg-white text-neutral-900 text-sm rounded-xl shadow-2xl z-20 pointer-events-none border border-neutral-200"
                          >
                            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-neutral-200 rotate-45"></div>
                            <span className="relative z-10 font-medium block text-center leading-relaxed">{node.desc}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Visual Capabilities Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Radar Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1 p-6 sm:p-8 bg-neutral-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] glass-border rounded-2xl flex flex-col"
            >
              <h4 className="text-lg font-bold text-neutral-900 mb-6">Domain Expertise</h4>
              <div className="h-64 w-full flex-grow flex items-center justify-center -ml-2">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                    <PolarGrid stroke="#e5e5e5" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 11, fontWeight: 500 }} />
                    <Radar name="Proficiency" dataKey="A" stroke="#9333ea" strokeWidth={2} fill="#a855f7" fillOpacity={0.25} />
                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Language Bars */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1 p-6 sm:p-8 bg-neutral-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] glass-border rounded-2xl flex flex-col"
            >
              <h4 className="text-lg font-bold text-neutral-900 mb-6">Language Proficiency</h4>
              <div className="space-y-6 flex-grow flex flex-col justify-center">
                {languageData.map((lang, i) => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span className="text-neutral-700">{lang.name}</span>
                      <span className="text-neutral-500">{lang.value}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-neutral-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 + (i * 0.1) }}
                        className={`h-full rounded-full ${lang.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Ecosystem Network */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-1 p-6 sm:p-8 bg-neutral-50/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] glass-border rounded-2xl flex flex-col"
            >
              <h4 className="text-lg font-bold text-neutral-900 mb-6">Frameworks & Tools</h4>
              <div className="flex flex-wrap content-start gap-2.5 flex-grow">
                {ecosystem.map((tech, i) => {
                  const sizeClass = tech.weight === 3 
                    ? 'text-sm py-2 px-4 border-purple-300 bg-purple-50 text-purple-700 font-bold shadow-sm' :
                    tech.weight === 2 
                    ? 'text-xs py-1.5 px-3 border-neutral-300 bg-white text-neutral-700 font-semibold shadow-sm' :
                    'text-[11px] py-1 px-2 border-neutral-200 bg-neutral-50 text-neutral-500 font-medium';
                  
                  return (
                    <motion.span
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.03 }}
                      className={`border rounded-full cursor-default transition-all ${sizeClass}`}
                    >
                      {tech.name}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
