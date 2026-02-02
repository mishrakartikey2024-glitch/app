import React from 'react';
import { motion } from 'framer-motion';
import ParticleSystem from './ParticleSystem';
import CinematicSection from './CinematicSection';

const IntelligenceArchive = () => {
  return (
    <div className="intelligence-archive min-h-screen bg-black text-white relative overflow-hidden">
      {/* Global Particle System */}
      <ParticleSystem particleCount={30} />
      
      {/* Hero Section - Marvel Intro */}
      <CinematicSection 
        id="hero-section" 
        className="min-h-screen flex items-center justify-center"
        webPattern={true}
        glowEffect={true}
      >
        <div className="text-center z-20">
          <motion.h1 
            className="text-6xl md:text-8xl font-bold glow-red mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            KARTIKEY MISHRA
          </motion.h1>
          <motion.h2 
            className="text-2xl md:text-4xl glow-blue mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            ASPIRING DATA ANALYST
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl text-gray-300 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
          >
            "With great data comes great responsibility."
          </motion.p>
        </div>
      </CinematicSection>

      {/* Origin File Section */}
      <CinematicSection 
        id="origin-file" 
        className="min-h-screen py-20 px-8"
        webPattern={true}
        delay={0.2}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold glow-red mb-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            🗂️ ORIGIN FILE
          </motion.h2>
          <div className="bg-gray-900 bg-opacity-50 p-8 rounded-lg border border-red-500 border-opacity-30">
            <p className="text-lg leading-relaxed">
              [CLASSIFIED] Subject: Kartikey Mishra<br/>
              Status: Data Analytics Operative in Training<br/>
              Mission: Transform raw data into actionable intelligence<br/>
              <br/>
              Like Spider-Man's origin story, my journey into data analytics began with a moment of awakening. 
              Discovering patterns hidden in chaos, finding insights that others miss - this is my superpower. 
              Every dataset tells a story, every analysis reveals truth, and every visualization brings clarity to complexity.
            </p>
          </div>
        </div>
      </CinematicSection>

      {/* Arsenal of Skills Section */}
      <CinematicSection 
        id="arsenal" 
        className="min-h-screen py-20 px-8"
        webPattern={true}
        delay={0.3}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold glow-blue mb-12"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            🧰 ARSENAL OF SKILLS
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: "Python", alias: "Web Analysis Engine", level: "Advanced" },
              { name: "SQL", alias: "Data Interrogation Tool", level: "Advanced" },
              { name: "Excel", alias: "Tactical Spreadsheet System", level: "Expert" },
              { name: "Power BI", alias: "Holographic Dashboard", level: "Intermediate" },
              { name: "Tableau", alias: "Visual Intelligence Map", level: "Intermediate" },
              { name: "DBMS", alias: "Memory Core", level: "Advanced" }
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                className="bg-gray-900 bg-opacity-60 p-6 rounded-lg border border-blue-500 border-opacity-30 hover:border-opacity-60 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 102, 255, 0.3)" }}
              >
                <h3 className="text-xl font-bold text-red-400 mb-2">{skill.name}</h3>
                <p className="text-blue-300 mb-2">{skill.alias}</p>
                <p className="text-sm text-gray-400">Power Level: {skill.level}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </CinematicSection>

      {/* Operations (Projects) Section */}
      <CinematicSection 
        id="operations" 
        className="min-h-screen py-20 px-8"
        webPattern={true}
        delay={0.4}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold glow-red mb-12"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            🧪 OPERATIONS
          </motion.h2>
          <div className="space-y-8">
            {[
              {
                id: "001",
                name: "Student Result Analysis",
                brief: "Analyzed student performance data to identify trends and academic improvement opportunities.",
                arsenal: "Python, Excel, Data Analysis",
                status: "Complete"
              },
              {
                id: "002", 
                name: "Sales Data Dashboard",
                brief: "Built an interactive dashboard to visualize sales performance and business insights.",
                arsenal: "Excel, Power BI, Data Visualization",
                status: "Complete"
              },
              {
                id: "003",
                name: "DBMS Mini Project", 
                brief: "Designed and implemented a database system for managing structured records efficiently.",
                arsenal: "SQL, MySQL, Database Design",
                status: "Complete"
              }
            ].map((operation, index) => (
              <motion.div
                key={operation.id}
                className="bg-gray-900 bg-opacity-70 p-8 rounded-lg border border-red-500 border-opacity-40"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <h3 className="text-2xl font-bold text-red-400 mb-4">
                  🕷️ Operation {operation.id} – {operation.name}
                </h3>
                <p className="text-gray-300 mb-4">
                  <strong>Mission Brief:</strong> {operation.brief}
                </p>
                <p className="text-blue-300 mb-2">
                  <strong>Arsenal Deployed:</strong> {operation.arsenal}
                </p>
                <p className="text-green-400">
                  <strong>Status:</strong> ✅ {operation.status}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </CinematicSection>

      {/* Industry Simulations Section */}
      <CinematicSection 
        id="simulations" 
        className="min-h-screen py-20 px-8"
        webPattern={true}
        delay={0.5}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold glow-blue mb-12"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            🏢 INDUSTRY SIMULATIONS
          </motion.h2>
          <div className="space-y-8">
            {[
              {
                name: "Tata Data Analytics Simulation",
                company: "Tata Group",
                type: "Corporate Intelligence",
                description: "Worked on real-world business datasets to derive insights and business recommendations."
              },
              {
                name: "Citi Personal Banking Simulation",
                company: "Citibank", 
                type: "Financial Intelligence",
                description: "Analyzed banking datasets to understand customer behavior and financial decision making."
              }
            ].map((simulation, index) => (
              <motion.div
                key={simulation.name}
                className="bg-gray-900 bg-opacity-70 p-8 rounded-lg border border-blue-500 border-opacity-40"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
              >
                <h3 className="text-2xl font-bold text-blue-400 mb-4">
                  🕸️ {simulation.name} ({simulation.company})
                </h3>
                <p className="text-red-300 mb-4">
                  <strong>Mission Type:</strong> {simulation.type}
                </p>
                <p className="text-gray-300">
                  {simulation.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </CinematicSection>

      {/* Identity File Section */}
      <CinematicSection 
        id="identity" 
        className="min-h-screen py-20 px-8"
        webPattern={true}
        delay={0.6}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold glow-red mb-8"
            initial={{ opacity: 0, rotateX: -90 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 1 }}
          >
            🧬 IDENTITY FILE
          </motion.h2>
          <div className="bg-gray-900 bg-opacity-60 p-8 rounded-lg border border-red-500 border-opacity-30">
            <div className="space-y-4">
              <p><strong className="text-red-400">Classification:</strong> Data & Analytics Student</p>
              <p><strong className="text-red-400">Training Status:</strong> Active</p>
              <p><strong className="text-red-400">Specialization:</strong> Python, SQL, BI tools, and database systems</p>
              <p><strong className="text-red-400">Mission Readiness:</strong> Prepared for real-world analytical missions</p>
              <p><strong className="text-red-400">Background Check:</strong> Cleared for corporate intelligence operations</p>
            </div>
          </div>
        </div>
      </CinematicSection>

      {/* Signal Beacon (Contact) Section */}
      <CinematicSection 
        id="contact" 
        className="min-h-screen py-20 px-8"
        webPattern={true}
        glowEffect={true}
        delay={0.7}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold glow-blue mb-8"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            📡 SIGNAL BEACON
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Send a signal across the city...
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: "📧", 
                label: "Encrypted Channel", 
                value: "kartikeymishra.dev@gmail.com",
                link: "mailto:kartikeymishra.dev@gmail.com"
              },
              { 
                icon: "🐙", 
                label: "Secure Repository", 
                value: "GitHub Profile",
                link: "https://github.com/mishrakartikey2024-glitch"
              },
              { 
                icon: "🕴️", 
                label: "Professional Network", 
                value: "LinkedIn Profile",
                link: "https://www.linkedin.com/in/kartikey-mishra-94470a32b"
              }
            ].map((contact, index) => (
              <motion.a
                key={contact.label}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-900 bg-opacity-70 p-6 rounded-lg border border-blue-500 border-opacity-40 hover:border-opacity-80 transition-all duration-300 block"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 30px rgba(0, 102, 255, 0.4)" 
                }}
              >
                <div className="text-4xl mb-4">{contact.icon}</div>
                <h3 className="text-lg font-bold text-blue-400 mb-2">{contact.label}</h3>
                <p className="text-gray-300 text-sm">{contact.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </CinematicSection>
    </div>
  );
};

export default IntelligenceArchive;