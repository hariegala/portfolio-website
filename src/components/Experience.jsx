import { motion } from 'framer-motion';
import { Briefcase, Award, ExternalLink } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: "AI/ML Virtual Internship",
    company: "AICTE & EduSkills (Google)",
    period: "2025",
    description: "Completed a practical AI/ML virtual internship with real-world model development, data preprocessing, and experimentation using modern tools.",
    icon: <Briefcase size={20} />,
    link: "https://drive.google.com/file/d/1ETp8Q5aPdZtrt29BGFLul2KXjYwO-VoN/view?usp=sharing"
  },
  {
    id: 2,
    role: "Google GenAI Virtual Internship",
    company: "EduSkills & APSCHE",
    period: "2025",
    description: "Participated in a GenAI internship program, exploring generative AI workflows and implementation techniques for intelligent applications.",
    icon: <Briefcase size={20} />,
    link: "https://drive.google.com/file/d/16LP1TCnuJ6PAAmLD-kiPyhrZh6QOHp-J/view?usp=sharing"
  },
  {
    id: 3,
    role: "AWS Academy Graduate",
    company: "Machine Learning Foundations",
    period: "2026",
    description: "Earned AWS Academy certification in machine learning foundations with a focus on cloud-powered AI solutions and best practices.",
    icon: <Award size={20} />,
    link: "https://drive.google.com/file/d/16CfyC2CgzZj3QTuB_HanqOQecrVgRWxp/view?usp=sharing"
  },
  {
    id: 4,
    role: "Python Essentials & UX Certifications",
    company: "Cisco, Google, Simplilearn",
    period: "2025 - 2026",
    description: "Completed certifications in Python essentials, UX design, and prompt engineering to strengthen both technical and design skillsets.",
    icon: <Award size={20} />,
    link: "https://drive.google.com/file/d/1yaz4kkBdE8LsAdsgKDq2aIFwnR0d0DMh/view?usp=sharing"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-container relative">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl mb-4 font-heading"
        >
          My <span className="text-gradient">Experience</span>
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-20 h-1 bg-gradient-primary mx-auto rounded-full"
        />
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-blue-500 before:to-purple-500 before:rounded-full">
          {experiences.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-slate-900 bg-blue-500 text-white shadow shrink-0 absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-125">
                {item.icon}
              </div>
              <div className="w-[calc(100%-3rem)] ml-auto md:ml-0 md:w-[calc(50%-2.5rem)] p-6 rounded-2xl glass shadow-lg hover:shadow-blue-500/10 transition-shadow duration-300 text-left">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">{item.role}</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-fit px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold whitespace-nowrap">
                      {item.period}
                    </span>
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors" title="View Certificate">
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="text-purple-600 dark:text-purple-400 font-medium mb-3">{item.company}</div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
