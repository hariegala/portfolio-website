import { motion } from 'framer-motion';

const skillCategories = [
  {
    name: "Programming & AI/ML",
    skills: [
      "Python",
      "JavaScript",
      "C++",
      "Java",
      "NumPy & Pandas",
      "scikit-learn",
      "TensorFlow",
    ]
  },
  {
    name: "Web Technologies",
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Tailwind CSS",
      "Firebase",
    ]
  },
  {
    name: "Tools & Design",
    skills: [
      "Git & GitHub",
      "VS Code",
      "MySQL",
      "Figma",
      "Canva",
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section-container relative">
      <div className="mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl mb-4 font-heading"
        >
          My <span className="text-gradient">Skills</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-20 h-1 bg-gradient-primary mx-auto rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: catIndex * 0.2, duration: 0.5 }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-3">
              {category.name}
            </h3>

            <ul className="space-y-3">
              {category.skills.map((skill, index) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + (index * 0.1), duration: 0.3 }}
                  className="flex items-center text-slate-900 dark:text-slate-300 font-medium"
                >
                  <span className="w-2 h-2 rounded-full bg-gradient-primary mr-3 flex-shrink-0"></span>
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
