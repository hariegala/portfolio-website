import { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { useTheme } from './ThemeContext';

export default function Hero() {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(() => ({
    background: {
      color: { value: 'transparent' },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'repulse' },
      },
      modes: {
        repulse: { distance: 100, duration: 0.4 },
      },
    },
    particles: {
      color: { value: theme === 'dark' ? '#8b5cf6' : '#3b82f6' },
      links: {
        color: theme === 'dark' ? '#4c1d95' : '#93c5fd',
        distance: 150,
        enable: true,
        opacity: 0.4,
        width: 1,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: { default: 'bounce' },
        random: false,
        speed: 1.5,
        straight: false,
      },
      number: { density: { enable: true, area: 800 }, value: 60 },
      opacity: { value: 0.5 },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  }), [theme]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {init && (
        <Particles id="tsparticles" className="absolute inset-0 z-0" options={particlesOptions} />
      )}
      
      <div className="section-container relative z-10 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold text-sm mb-6 border border-blue-200 dark:border-blue-800 shadow-sm">
              Welcome to my portfolio! 👋
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl mb-6 tracking-tight">
            Hi, I'm <span className="text-gradient">Hariprasad Egala</span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="text-xl md:text-3xl text-slate-600 dark:text-slate-300 font-medium mb-8 h-12 flex justify-center items-center">
            <TypeAnimation
              sequence={[
                'Computer Science Engineering Undergraduate',
                2000,
                'Web Development & AI/ML',
                2000,
                'AI-Assisted Coding with Cursor, v0, Antigravity',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed">
            Computer Science Engineering undergraduate with hands-on experience in responsive web applications and AI/ML solutions. I build modern, data-driven projects and seek Web / Software / AI internship opportunities.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-5">
            <Link to="projects" smooth={true} duration={500} offset={-70}>
              <button className="btn-primary">
                View My Work
              </button>
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-70}>
              <button className="btn-outline">
                Contact Me
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10"
      >
        <Link to="about" smooth={true} duration={500} offset={-70} className="cursor-pointer text-slate-400 hover:text-blue-500 transition-colors">
          <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </Link>
      </motion.div>
    </section>
  );
}
