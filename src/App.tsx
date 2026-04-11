import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Cpu, 
  Database,
  Terminal,
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  ChevronRight,
  Brain,
  Flag,
  BookOpen,
  Briefcase,
  Award,
  X
} from 'lucide-react';

const projects = [
  {
    id: "f1-strategy",
    title: "F1 Strategy Optimizer",
    category: "Race Strategy & ML",
    desc: "Engineered a race strategy tool utilising a Gaussian HMM to solve the crossover problem in variable weather, synchronising latent track state decoding with physical grip-signal thresholds to optimise pit stop timing.",
    img: "/images/f1 strategy optimizer.png",
    tags: ["Python", "Gaussian HMM", "Monte Carlo", "Strategy"]
  },
  {
    id: "f1-replay",
    title: "F1 Race Replay",
    category: "Open Source / Bayesian Modeling",
    desc: "Developed and integrated a Bayesian State-Space model utilising recursive Kalman Filter estimations to derive latent tyre performance states from F1 telemetry, implementing a dynamic visualisation system for real-time tyre health.",
    img: "/images/race replay.png",
    tags: ["Bayesian State-Space", "Kalman Filter", "Telemetry"]
  },
  {
    id: "f1-data",
    title: "Formula-1 Data Analysis",
    category: "Data Science & Simulation",
    desc: "Automated the entire workflow from F1 telemetry data retrieval to post publishing, including tyre degradation analysis based on Gaussian Process and pit stop race strategy prediction based on Monte Carlo Simulation.",
    img: "/images/f1dataanalysis.png",
    tags: ["Gaussian Process", "Data Pipeline", "Automation"]
  },
  {
    id: "sim-racing",
    title: "Sim Racing AI Driving Agent",
    category: "Reinforcement Learning",
    desc: "Integrated real-time telemetry acquisition and visualisation for live operating corrections based on the trained RL agent.",
    img: "/images/ACCDrivingOptimization_UI.png",
    tags: ["Reinforcement Learning", "Real-time", "AI Agent"]
  }
];

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-space-dark text-white selection:bg-tech-blue selection:text-space-dark">
      {/* Custom Cursor Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 229, 255, 0.04), transparent 40%)`
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 border-b border-space-border bg-space-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono text-sm tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 bg-tech-blue rounded-full animate-pulse shadow-[0_0_10px_rgba(0,229,255,0.8)]"></span>
            BO-YI LIN
          </div>
          <div className="hidden md:flex gap-8 font-mono text-xs tracking-widest uppercase text-steel">
            <a href="#about" className="hover:text-tech-blue transition-colors">About</a>
            <a href="#projects" className="hover:text-tech-blue transition-colors">Portfolio</a>
            <a href="#expertise" className="hover:text-tech-blue transition-colors">Expertise</a>
            <a href="#experience" className="hover:text-tech-blue transition-colors">Experience</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden border-b border-space-border">
        <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="font-mono text-tech-blue text-sm tracking-widest uppercase mb-6 flex items-center gap-4">
                <span className="h-px w-8 bg-tech-blue"></span>
                Motorsport Engineering & AI
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6 uppercase">
                Race Strategist <br />
                <span className="text-stroke">& ML Scientist.</span>
              </h1>
              <p className="text-steel text-lg max-w-lg mb-10 leading-relaxed">
                Translating raw telemetry into actionable race strategies. I build machine learning models and simulations to optimize vehicle dynamics and track performance.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="bg-tech-blue text-space-dark px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(0,229,255,0.3)]">
                  View Projects
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                <a href="#contact" className="border border-space-border px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-wider hover:border-tech-blue hover:text-tech-blue transition-all">
                  Get in Touch
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative flex justify-center items-center w-full h-[400px] md:h-[600px]"
            >
              {/* Headshot Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-tech-blue/30 shadow-[0_0_30px_rgba(0,229,255,0.15)] group z-10">
                <img 
                  src="/images/resume_photo.jpg" 
                  alt="Bo-Yi Lin" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-tech-blue/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-700"></div>
              </div>
              
              {/* Tech Accents (Crosshairs/Rings) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] md:w-[360px] md:h-[360px] border border-space-border rounded-full animate-[spin_60s_linear_infinite] opacity-50 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-dashed border-space-border rounded-full animate-[spin_40s_linear_infinite_reverse] opacity-30 pointer-events-none"></div>
              
              {/* Overlay UI elements */}
              <div className="absolute top-10 right-4 md:right-10 font-mono text-[10px] text-tech-blue tracking-widest glitch-hover">
                ID // BO-YI_LIN
              </div>
              <div className="absolute bottom-10 left-4 md:left-10 flex gap-2">
                <div className="w-1 h-8 bg-tech-blue/80 shadow-[0_0_10px_rgba(0,229,255,0.8)]"></div>
                <div className="w-1 h-6 bg-white/50"></div>
                <div className="w-1 h-10 bg-white/80"></div>
                <div className="w-1 h-4 bg-white/30"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects / Portfolio Showcase (Moved Up & Redesigned) */}
      <section id="projects" className="py-24 px-6 border-b border-space-border relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-2 glow-text">Portfolio</h2>
              <p className="font-mono text-steel text-sm tracking-widest uppercase">Select a node to expand</p>
            </div>
            <div className="font-mono text-xs text-tech-blue border border-tech-blue/30 px-3 py-1 rounded-full bg-tech-blue/5">
              DATA_NODES: {projects.length}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div 
                layoutId={`project-card-${project.id}`}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer relative bg-space-light border border-space-border rounded-2xl overflow-hidden hover:border-tech-blue/50 transition-colors"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-space-dark/40 group-hover:bg-transparent transition-colors z-10"></div>
                  <motion.img 
                    layoutId={`project-img-${project.id}`}
                    src={project.img} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <motion.div layoutId={`project-cat-${project.id}`} className="font-mono text-tech-blue text-xs tracking-widest uppercase bg-space-dark/80 backdrop-blur-sm px-3 py-1 rounded-full border border-tech-blue/30">
                      {project.category}
                    </motion.div>
                  </div>
                </div>
                <div className="p-6">
                  <motion.h3 layoutId={`project-title-${project.id}`} className="text-2xl font-bold uppercase tracking-tight mb-2 group-hover:text-tech-blue transition-colors">
                    {project.title}
                  </motion.h3>
                  <p className="text-steel text-sm line-clamp-2">
                    {project.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-space-dark/90 backdrop-blur-md z-50 cursor-pointer"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 pointer-events-none">
              <motion.div
                layoutId={`project-card-${selectedProject.id}`}
                className="bg-space-light border border-tech-blue/50 rounded-2xl overflow-hidden w-full max-w-5xl shadow-[0_0_50px_rgba(0,229,255,0.15)] pointer-events-auto flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
              >
                <div className="md:w-1/2 relative h-64 md:h-auto min-h-[300px]">
                  <motion.img
                    layoutId={`project-img-${selectedProject.id}`}
                    src={selectedProject.img}
                    alt={selectedProject.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-space-light to-transparent md:bg-gradient-to-r" />
                </div>
                
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 text-steel hover:text-tech-blue transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  
                  <motion.div layoutId={`project-cat-${selectedProject.id}`} className="font-mono text-tech-blue text-xs tracking-widest uppercase mb-4">
                    // {selectedProject.category}
                  </motion.div>
                  <motion.h3 layoutId={`project-title-${selectedProject.id}`} className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-6">
                    {selectedProject.title}
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-steel leading-relaxed mb-8"
                  >
                    {selectedProject.desc}
                  </motion.p>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap gap-3 mb-8"
                  >
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-mono border border-space-border bg-space-dark/50 rounded-full text-steel">
                        {tag}
                      </span>
                    ))}
                  </motion.div>
                  <motion.a 
                    href="#contact"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    onClick={() => setSelectedProject(null)}
                    className="self-start flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-tech-blue hover:text-white transition-colors border-b border-tech-blue/30 pb-1"
                  >
                    Discuss this project <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Expertise / Telemetry Dashboard Style */}
      <section id="expertise" className="py-24 px-6 border-b border-space-border bg-space-light">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-2">Core Systems</h2>
              <p className="font-mono text-steel text-sm tracking-widest uppercase">Technical Capabilities</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <Brain className="w-6 h-6" />, title: "Machine Learning", skills: ["Gaussian HMM", "Bayesian State-Space", "Reinforcement Learning", "Neural Networks"], stat: "AI/ML" },
              { icon: <Flag className="w-6 h-6" />, title: "Race Strategy", skills: ["Monte Carlo Simulations", "Crossover Optimization", "Pit Stop Timing", "Pace Analysis"], stat: "SIM" },
              { icon: <Database className="w-6 h-6" />, title: "Telemetry Analysis", skills: ["F1 Telemetry", "ATLAS", "MoTec i2", "Pi Toolbox", "INCA", "CANoe"], stat: "DATA" },
              { icon: <Terminal className="w-6 h-6" />, title: "Software Eng.", skills: ["Python", "C/C++", "MATLAB", "CAPL", "Git", "CI/CD"], stat: "DEV" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-space-dark border border-space-border p-6 rounded-xl hover:border-tech-blue/50 transition-colors group relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tech-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="text-steel group-hover:text-tech-blue transition-colors mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold uppercase tracking-wide mb-4">{item.title}</h3>
                <ul className="text-steel text-sm space-y-2 mb-6 flex-grow">
                  {item.skills.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-tech-blue/50 rounded-full"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between items-end border-t border-space-border pt-4 mt-auto">
                  <span className="font-mono text-[10px] text-steel uppercase tracking-widest">Domain</span>
                  <span className="font-mono text-sm text-tech-blue">{item.stat}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="py-24 px-6 border-b border-space-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Experience & Certifications */}
            <div className="lg:col-span-5 space-y-16">
              
              {/* Experience */}
              <div>
                <div className="flex items-center gap-3 mb-10">
                  <Briefcase className="w-6 h-6 text-tech-blue" />
                  <h2 className="text-3xl font-bold tracking-tight uppercase">Professional Experience</h2>
                </div>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-tech-blue/50 before:via-space-border before:to-transparent">
                  {[
                    { role: "Race Strategy MSc Researcher", company: "Cadillac Hertz Team JOTA", date: "03.2026 – Present" },
                    { role: "Race Strategy Intern", company: "CODEF(x)", date: "01.2026 – Present" },
                    { role: "Senior Software Engineer", company: "Foxtron Vehicle Technologies", date: "08.2023 – 08.2025" },
                    { role: "Research Assistant", company: "APRDC", date: "02.2021 – 02.2023" },
                    { role: "Head of Aerodynamics", company: "NTU Racing", date: "09.2020 – 01.2023" },
                    { role: "Simulator Development Intern", company: "Logitech", date: "07.2022 – 12.2022" }
                  ].map((exp, i) => (
                    <div key={i} className="relative pl-10">
                      <div className="absolute left-[11px] top-2 w-2 h-2 bg-tech-blue rounded-full shadow-[0_0_8px_rgba(0,229,255,0.8)]"></div>
                      <div className="md:flex items-start justify-between mb-1 gap-2">
                        <h3 className="text-lg font-bold text-white leading-tight">{exp.role}</h3>
                        <span className="font-mono text-xs text-tech-blue whitespace-nowrap mt-1 md:mt-0">{exp.date}</span>
                      </div>
                      <p className="text-steel">{exp.company}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <div className="flex items-center gap-3 mb-10">
                  <Award className="w-6 h-6 text-tech-blue" />
                  <h2 className="text-3xl font-bold tracking-tight uppercase">Certifications</h2>
                </div>
                <div className="space-y-4">
                  <a href="#" target="_blank" rel="noreferrer" className="bg-space-light border border-space-border p-5 rounded-xl hover:border-tech-blue/50 transition-colors flex flex-col gap-2 group block">
                    <span className="text-white font-bold leading-tight group-hover:text-tech-blue transition-colors">Race Strategy for Endurance Racing</span>
                    <span className="font-mono text-xs text-tech-blue uppercase tracking-wider">Motorsport Engineer</span>
                  </a>
                  <a href="#" target="_blank" rel="noreferrer" className="bg-space-light border border-space-border p-5 rounded-xl hover:border-tech-blue/50 transition-colors flex flex-col gap-2 group block">
                    <span className="text-white font-bold leading-tight group-hover:text-tech-blue transition-colors">Performance Engineering in F1</span>
                    <span className="font-mono text-xs text-tech-blue uppercase tracking-wider">Motorsport Engineer</span>
                  </a>
                  <a href="#" target="_blank" rel="noreferrer" className="bg-space-light border border-space-border p-5 rounded-xl hover:border-tech-blue/50 transition-colors flex flex-col gap-2 group block">
                    <span className="text-white font-bold leading-tight group-hover:text-tech-blue transition-colors">Machine Learning</span>
                    <span className="font-mono text-xs text-tech-blue uppercase tracking-wider">Udemy</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Education & Publications */}
            <div className="lg:col-span-7 space-y-16">
              
              {/* Education */}
              <div>
                <div className="flex items-center gap-3 mb-10">
                  <BookOpen className="w-6 h-6 text-tech-blue" />
                  <h2 className="text-3xl font-bold tracking-tight uppercase">Education</h2>
                </div>
                <div className="space-y-6">
                  <div className="bg-space-light border border-space-border p-6 rounded-xl hover:border-tech-blue/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-white">Cranfield University</h3>
                      <span className="font-mono text-xs text-tech-blue">09.2025 – 09.2026</span>
                    </div>
                    <p className="text-steel mb-4">MSc Advanced Motorsport Engineering</p>
                    <ul className="text-sm text-steel space-y-2 list-disc list-inside">
                      <li><strong className="text-white">MSc Thesis:</strong> Race Strategy Simulation Tool with Cadillac Hertz Team JOTA (WEC LMDh)</li>
                      <li><strong className="text-white">Group Design Project:</strong> Conceptual design of an endurance rally car based on the Lotus Emira GT4</li>
                    </ul>
                  </div>

                  <div className="bg-space-light border border-space-border p-6 rounded-xl hover:border-tech-blue/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex flex-col md:flex-row md:items-center gap-2">
                        <h3 className="text-lg font-bold text-white">National Taiwan University</h3>
                        <span className="text-sm text-steel">#1 University in Taiwan</span>
                      </div>
                      <span className="font-mono text-xs text-tech-blue">09.2017 – 07.2023</span>
                    </div>
                    <p className="text-steel mb-4">MSc Mechanical Engineering & BSc Physics</p>
                    <ul className="text-sm text-steel space-y-2 list-disc list-inside">
                      <li><strong className="text-white">MSc Thesis:</strong> Suspension Dynamic Performance Analysis of Multi-axle Vehicles</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Publications */}
              <div>
                <div className="flex items-center gap-3 mb-10">
                  <Activity className="w-6 h-6 text-tech-blue" />
                  <h2 className="text-3xl font-bold tracking-tight uppercase">Publications</h2>
                </div>
                <ul className="text-sm text-steel space-y-4">
                  <li>
                    <a href="#" target="_blank" rel="noreferrer" className="group block hover:bg-space-light p-4 -mx-4 rounded-xl transition-colors border border-transparent hover:border-space-border">
                      <div className="block mb-1">
                        <span className="text-tech-blue font-bold mr-2">[1]</span>
                        <strong className="text-white group-hover:text-tech-blue transition-colors">Deep Learning–Based Prediction of Suspension Dynamics Performance in Multi-Axle Vehicles</strong>
                      </div>
                      <em className="text-white/70">SAE Int. J. Passeng. Veh. Syst., (2025)</em>
                    </a>
                  </li>
                  <li>
                    <a href="#" target="_blank" rel="noreferrer" className="group block hover:bg-space-light p-4 -mx-4 rounded-xl transition-colors border border-transparent hover:border-space-border">
                      <div className="block mb-1">
                        <span className="text-tech-blue font-bold mr-2">[2]</span>
                        <strong className="text-white group-hover:text-tech-blue transition-colors">Analysis of Centrifugal Clutches in Two-Speed Automatic Transmissions with Multilayer Perceptron Neural Network-Based Engagement Prediction</strong>
                      </div>
                      <em className="text-white/70">IJCAST, (2025)</em>
                    </a>
                  </li>
                  <li>
                    <a href="#" target="_blank" rel="noreferrer" className="group block hover:bg-space-light p-4 -mx-4 rounded-xl transition-colors border border-transparent hover:border-space-border">
                      <div className="block mb-1">
                        <span className="text-tech-blue font-bold mr-2">[3]</span>
                        <strong className="text-white group-hover:text-tech-blue transition-colors">Suspension Dynamic Performance Analysis of Multi-axle Vehicles</strong>
                      </div>
                      <em className="text-white/70">Master's Thesis, NTU, (2023)</em>
                    </a>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-24 px-6 bg-space-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 glow-text">
              Let's <br/> Connect.
            </h2>
            <p className="text-steel max-w-sm mb-8">
              Currently open to new opportunities in Race Strategy and Machine Learning.
            </p>
            <a href="mailto:boki1027uk@gmail.com" className="inline-flex items-center gap-3 bg-tech-blue text-space-dark px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)]">
              <Mail className="w-4 h-4" />
              boki1027uk@gmail.com
            </a>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-8">
            <div className="flex gap-6">
              <a href="https://github.com/bokiiiiiii" target="_blank" rel="noreferrer" className="text-steel hover:text-tech-blue transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/boki1027" target="_blank" rel="noreferrer" className="text-steel hover:text-tech-blue transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            <div className="font-mono text-xs text-steel tracking-widest uppercase text-left md:text-right">
              <p>Location: Bedfordshire, UK</p>
              <p>Phone: 07500573364</p>
              <p className="mt-4 opacity-50">&copy; 2026 BO-YI LIN. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
