import React from 'react';
import { motion } from 'framer-motion';

const WebPatternOverlay = ({ intensity = 'medium', animated = true }) => {
  const getIntensityClass = () => {
    switch (intensity) {
      case 'light': return 'opacity-20';
      case 'medium': return 'opacity-30';
      case 'strong': return 'opacity-40';
      default: return 'opacity-30';
    }
  };

  const webPatternVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 2, ease: "easeOut" }
    },
    pulse: {
      opacity: [0.3, 0.5, 0.3],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none ${getIntensityClass()}`}
      variants={webPatternVariants}
      initial="hidden"
      animate={animated ? ["visible", "pulse"] : "visible"}
      style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, transparent 20%, rgba(192, 192, 192, 0.1) 21%, rgba(192, 192, 192, 0.1) 22%, transparent 23%),
          radial-gradient(circle at 75% 75%, transparent 20%, rgba(192, 192, 192, 0.1) 21%, rgba(192, 192, 192, 0.1) 22%, transparent 23%),
          linear-gradient(45deg, transparent 48%, rgba(220, 20, 60, 0.05) 49%, rgba(220, 20, 60, 0.05) 51%, transparent 52%),
          linear-gradient(-45deg, transparent 48%, rgba(0, 102, 255, 0.05) 49%, rgba(0, 102, 255, 0.05) 51%, transparent 52%)
        `,
        backgroundSize: '80px 80px, 80px 80px, 40px 40px, 40px 40px',
        backgroundPosition: '0 0, 40px 40px, 0 0, 20px 20px',
      }}
    />
  );
};

export default WebPatternOverlay;