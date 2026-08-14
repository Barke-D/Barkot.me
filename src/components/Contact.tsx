import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EngBadge } from './EngBadge';
import { Mail, Phone, MapPin, Send, Loader2, Linkedin } from 'lucide-react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-white">
      <EngBadge text="<Form method='POST' />" className="top-8 left-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-6">
              Have an idea <br />
              <span className="text-purple-600">worth building?</span>
            </h2>
            
            <p className="text-lg text-neutral-600 mb-12 max-w-md leading-relaxed">
              I'm interested in software engineering, AI/ML, product development, research, and ambitious technology projects.
            </p>

            <div className="space-y-6">
              <a href="mailto:barkotshetie@gmail.com" className="flex items-center group">
                <div className="w-12 h-12 bg-neutral-50 border border-neutral-200 text-neutral-600 rounded-xl flex items-center justify-center mr-4 group-hover:bg-purple-50 group-hover:text-purple-600 group-hover:border-purple-200 transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Email</p>
                  <p className="text-lg font-medium text-neutral-900 group-hover:text-purple-600 transition-colors">barkotshetie@gmail.com</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/barkot-shetie-51133b39a" target="_blank" rel="noopener noreferrer" className="flex items-center group">
                <div className="w-12 h-12 bg-neutral-50 border border-neutral-200 text-neutral-600 rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-200 transition-all">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">LinkedIn</p>
                  <p className="text-lg font-medium text-neutral-900 group-hover:text-blue-600 transition-colors">barkot-shetie</p>
                </div>
              </a>
              
              <div className="flex items-center group">
                <div className="w-12 h-12 bg-neutral-50 border border-neutral-200 text-neutral-600 rounded-xl flex items-center justify-center mr-4 group-hover:bg-purple-50 group-hover:text-purple-600 group-hover:border-purple-200 transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Phone</p>
                  <p className="text-lg font-medium text-neutral-900 group-hover:text-purple-600 transition-colors">+251 904576000</p>
                </div>
              </div>
              
              <div className="flex items-center group">
                <div className="w-12 h-12 bg-neutral-50 border border-neutral-200 text-neutral-600 rounded-xl flex items-center justify-center mr-4 group-hover:bg-purple-50 group-hover:text-purple-600 group-hover:border-purple-200 transition-all">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Location</p>
                  <p className="text-lg font-medium text-neutral-900 group-hover:text-purple-600 transition-colors">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.06)] glass-border rounded-2xl p-8 sm:p-10 relative"
          >
            <EngBadge text="<ContactForm />" className="-top-3 -right-3" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 focus:bg-white transition-colors outline-none"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 focus:bg-white transition-colors outline-none"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 focus:bg-white transition-colors outline-none resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-neutral-900 hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-900 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                ) : submitted ? (
                  'Message Sent!'
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 -mr-1 h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
