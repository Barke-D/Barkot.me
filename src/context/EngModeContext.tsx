import React, { createContext, useContext, useState, ReactNode } from 'react';

interface EngModeContextType {
  isEngMode: boolean;
  toggleEngMode: () => void;
}

const EngModeContext = createContext<EngModeContextType | undefined>(undefined);

export function EngModeProvider({ children }: { children: ReactNode }) {
  const [isEngMode, setIsEngMode] = useState(false);

  return (
    <EngModeContext.Provider value={{ isEngMode, toggleEngMode: () => setIsEngMode(prev => !prev) }}>
      <div className={`min-h-screen transition-all duration-500 ${isEngMode ? 'bg-slate-50 eng-mode-active' : 'bg-[#fafafa]'}`}>
        {children}
      </div>
    </EngModeContext.Provider>
  );
}

export function useEngMode() {
  const context = useContext(EngModeContext);
  if (context === undefined) {
    throw new Error('useEngMode must be used within an EngModeProvider');
  }
  return context;
}
