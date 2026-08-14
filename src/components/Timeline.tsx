import React from 'react';
import { motion } from 'motion/react';
import { EngBadge } from './EngBadge';

const timeline = [
  {
    year: '2026—Present',
    title: 'Shaggar Institute of Technology',
    subtitle: 'B.Sc. — Intended AI Major',
    description: 'Transitioning from full-stack product building to an active focus on artificial intelligence and machine learning engineering.',
    status: 'AI/ML Engineer in Development'
  },
  {
    year: '2024—2025',
    title: 'Safari Academy',
    subtitle: 'Senior High School',
    description: 'Foundational period focusing on programming, product development, and building real platforms for schools and clients.',
    status: 'Developer → Product Builder'
  }
];

export function Timeline() {
  return (
    <section id="experience" className="py-24 relative bg-[#fafafa] border-t border-neutral-100">
      <EngBadge text="<Timeline data={education} />" className="top-8 left-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl font-bold text-neutral-900">Experience & Education</h2>
          <div className="h-px bg-neutral-200 flex-grow"></div>
        </div>

        <div className="relative border-l border-neutral-200 ml-4 md:ml-6 space-y-12 pb-8">
          {timeline.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-purple-500 shadow-[0_0_0_4px_#fafafa]"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 gap-2 sm:gap-4">
                <h3 className="text-xl font-bold text-neutral-900">{item.title}</h3>
                <span className="text-sm font-mono text-neutral-500 bg-neutral-100 px-2 py-1 rounded">
                  {item.year}
                </span>
              </div>
              
              <h4 className="text-lg font-medium text-purple-600 mb-4">{item.subtitle}</h4>
              
              <p className="text-neutral-600 mb-4 leading-relaxed max-w-2xl">
                {item.description}
              </p>
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg border border-neutral-200">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                Progression: {item.status}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
