import React from 'react';
import { motion } from 'motion/react';
import { useEngMode } from '../context/EngModeContext';

interface EngBadgeProps {
  text: string;
  className?: string;
  delay?: number;
}

export function EngBadge({ text, className = '', delay = 0 }: EngBadgeProps) {
  const { isEngMode } = useEngMode();

  if (!isEngMode) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ delay }}
      className={`absolute z-20 font-mono text-[10px] px-2 py-1 bg-white/90 text-purple-700 border border-purple-200 rounded shadow-sm backdrop-blur-sm pointer-events-none ${className}`}
    >
      {text}
    </motion.div>
  );
}
