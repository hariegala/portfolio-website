import { motion } from 'framer-motion';
import { Download, BrainCircuit, Code, Database, GraduationCap } from 'lucide-react';

export default function About() {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Technology – Computer Science Engineering",
      institution: "Maharaja Vijayaram Gajapathi Raj College of Engineering (MVGRCE)",
      period: "2023 - 2027 | Vizianagaram, Andhra Pradesh",
      description: "Computer Science Engineering undergraduate focused on web development, AI/ML, and modern application design."
    },
    {
      id: 2,
      degree: "Higher Secondary Education",
      institution: "State Board",
      period: "2021 - 2023",
      description: "Completed higher secondary studies with emphasis on Mathematics and Computer Science."
    }
  ];

  return (
    <section id="about" className="section-container relative">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl mb-4 font-heading"
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-20 h-1 bg-gradient-primary mx-auto rounded-full"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative px-4"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-30 transform -rotate-3 scale-105"></div>
          <img 
            src="/profile.png" 
            alt="Hariprasad Egala" 
            className="relative rounded-2xl w-full max-w-sm mx-auto shadow-2xl glass border-4 border-white/20 dark:border-white/10 dark:opacity-90 grayscale-[20%] hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-4 font-heading text-slate-800 dark:text-slate-100">Hello, I'm Hariprasad Egala 👋</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-lg">
            Computer Science Engineering undergraduate with hands-on experience in web development and AI/ML. I build responsive applications and AI-powered solutions while adopting modern AI-assisted development tools for faster delivery.
          </p>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed text-lg">
            Fast learner and adaptable developer seeking Web / Software / AI internship opportunities. I enjoy turning data into insights and crafting polished user experiences for real-world problems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="glass p-5 rounded-xl flex flex-col items-center text-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <BrainCircuit className="text-purple-500 mb-3" size={32} />
              <span className="font-semibold text-sm">Machine Learning</span>
            </div>
            <div className="glass p-5 rounded-xl flex flex-col items-center text-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <Code className="text-blue-500 mb-3" size={32} />
              <span className="font-semibold text-sm">Web Dev</span>
            </div>
            <div className="glass p-5 rounded-xl flex flex-col items-center text-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <Database className="text-indigo-500 mb-3" size={32} />
              <span className="font-semibold text-sm">Data Science</span>
            </div>
          </div>

          <a href="https://drive.google.com/file/d/1dH-3do5E07dm4mIy0vnjm_BjpRieEoR0/view?usp=sharing" target="_blank" rel="noreferrer" className="inline-flex items-center btn-primary">
            <Download size={20} className="mr-2" />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Education Timeline */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <div className="flex items-center mb-8">
          <GraduationCap className="text-blue-500 mr-4" size={32} />
          <h3 className="text-2xl font-bold font-heading">Education</h3>
        </div>
        
        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:to-purple-500">
          {education.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 bg-blue-500 dark:border-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">{item.degree}</h4>
                </div>
                <div className="text-blue-600 dark:text-blue-400 font-semibold mb-2">{item.institution}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">{item.period}</div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
