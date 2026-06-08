'use client';

import { motion } from 'framer-motion';

interface GradientOrbProps {
  className?: string;
  color?: string;
  delay?: number;
}

export default function GradientOrb({ className = '', color = 'bg-vexa-orange', delay = 0 }: GradientOrbProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 0.15, scale: 1 }}
      transition={{ duration: 2, delay, repeat: Infinity, repeatType: 'reverse' }}
      className={`absolute rounded-full blur-3xl pointer-events-none ${color} ${className}`}
    />
  );
}
