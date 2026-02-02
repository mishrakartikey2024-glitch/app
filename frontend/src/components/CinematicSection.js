import React from 'react';
import { motion } from 'framer-motion';
import WebPatternOverlay from './WebPatternOverlay';

const CinematicSection = ({ 
  children, 
  className = "", 
  id = "",
  webPattern = false,
  glowEffect = false,
  delay = 0,
  duration = 0.8 
}) => {
  const sectionVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: duration,
        delay: delay,
        ease: "easeOut"
      }
    }
  };

  const glowVariants = {
    hidden: { boxShadow: "0 0 0px rgba(220, 20, 60, 0)" },
    visible: { 
      boxShadow: [
        "0 0 20px rgba(220, 20, 60, 0.1)",
        "0 0 40px rgba(0, 102, 255, 0.1)",
        "0 0 20px rgba(220, 20, 60, 0.1)"
      ],
      transition: { 
        duration: 3, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }
    }
  };

  return (
    <motion.section
      id={id}
      className={`relative ${className}`}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {webPattern && <WebPatternOverlay intensity="light" animated={true} />}
      
      <motion.div
        className="relative z-10"
        variants={glowEffect ? glowVariants : {}}
        animate={glowEffect ? "visible" : ""}
      >
        {children}
      </motion.div>
    </motion.section>
  );
};

export default CinematicSection;