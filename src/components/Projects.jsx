import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: "Student Performance Prediction",
    category: "Machine Learning",
    description: "A predictive model that uses student data to identify academic risk and analyze success factors.",
    longDescription: "This project applies machine learning techniques to predict student academic outcomes using the UCI Student Performance dataset. The objective is to identify at-risk students and analyze the factors influencing academic success.",
    tech: ["Python", "scikit-learn", "Pandas", "TensorFlow"],
    github: "https://github.com/hariegala/Student-Performance-Prediction-ML.git",
    live: "#",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Skill Development Mobile App UI/UX",
    category: "Design",
    description: "A full-featured mobile app interface designed using Figma for course tracking, events, and rewards.",
    longDescription: "Designed a mobile application interface that includes authentication, course tracking, announcements, events, certifications, rewards, and profile management. The project applied user-centered design principles and reusable components for a scalable, intuitive UI system.",
    tech: ["Figma", "UI/UX", "Mobile Design", "Prototyping"],
    github: "https://github.com/hariegala/Smart_Menu.git",
    live: "#",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Portfolio Website",
    category: "Frontend",
    description: "A personal portfolio website showcasing my resume, skills, projects, and internship readiness.",
    longDescription: "Built a responsive portfolio website with modern UI elements, smooth scroll animations, and a focus on presenting technical skills, projects, and certifications professionally.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  return (
    <section id="projects" className="section-container">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl mb-4 font-heading"
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-20 h-1 bg-gradient-primary mx-auto rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="glass rounded-2xl overflow-hidden group cursor-pointer hover:shadow-blue-500/10 transition-all duration-300"
            onClick={() => setSelectedProject(project)}
            whileHover={{ y: -5 }}
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="text-xs font-bold text-blue-500 mb-2 tracking-wider uppercase">{project.category}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-500 transition-colors">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 3).map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs">
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs">
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] grid place-items-center p-4 bg-slate-900/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl glass rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="w-full h-64 sm:h-80 relative shrink-0">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-blue-400 font-bold text-sm tracking-wider uppercase mb-1">{selectedProject.category}</div>
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                </div>
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a href={selectedProject.github} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="GitHub Repository">
                      <FaGithub size={24} />
                    </a>
                    <a href={selectedProject.live} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="Live Demo">
                      <ExternalLink size={24} />
                    </a>
                  </div>
                </div>
                
                <h4 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">About the Project</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedProject.longDescription}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
