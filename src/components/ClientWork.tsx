import React from 'react';
import { motion } from 'motion/react';
import { EngBadge } from './EngBadge';
import { Briefcase, Activity } from 'lucide-react';

export function ClientWorkAndSimulations() {
  return (
    <section className="py-24 relative bg-white border-t border-neutral-100">
      <EngBadge text="<Grid columns={2} gap={8} />" className="top-8 left-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
          
          {/* Client Work */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <Briefcase size={20} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900">Built for Real Clients</h3>
            </div>
            
            <div className="prose prose-neutral mb-8">
              <p className="text-neutral-600">
                Through <strong>Velolab</strong>, I have delivered custom websites and internal systems tailored to real business needs. My experience includes building software for actual users across various industries.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Dentists', 'Cafés', 'Educational Institutions'].map(client => (
                <div key={client} className="flex items-center p-4 bg-neutral-50/40 backdrop-blur-[12px] shadow-sm glass-border rounded-xl">
                  <div className="w-2 h-2 rounded-full bg-purple-400 mr-3"></div>
                  <span className="font-medium text-neutral-800">{client}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Simulations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                <Activity size={20} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900">Engineering & Simulations</h3>
            </div>
            
            <div className="prose prose-neutral mb-8">
              <p className="text-neutral-600">
                A collection of interactive engineering experiments and technical simulations exploring physics, thermodynamics, and optics concepts.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { name: 'Wind Turbine Simulator', desc: 'Aerodynamic and energy yield modeling.' },
                { name: 'Stirling Engine Simulator', desc: 'Thermodynamic cycle visualization.' },
                { name: 'Rainbow-Effect Simulation', desc: 'Optical refraction and light dispersion.' }
              ].map(sim => (
                <div key={sim.name} className="p-4 bg-white/40 backdrop-blur-[12px] shadow-sm glass-border rounded-xl hover:bg-white/60 transition-all group relative">
                  <h4 className="font-semibold text-neutral-900 group-hover:text-emerald-700 transition-colors">{sim.name}</h4>
                  <p className="text-sm text-neutral-500 mt-1">{sim.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
