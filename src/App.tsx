/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EngModeProvider } from './context/EngModeContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ClientWorkAndSimulations } from './components/ClientWork';
import { AILab } from './components/AILab';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <EngModeProvider>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <ClientWorkAndSimulations />
        <AILab />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </EngModeProvider>
  );
}
