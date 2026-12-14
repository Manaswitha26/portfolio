import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Web and Data",
    skills: ["HTML", "CSS", "React.js", "Node.js", "Express.js", "MySQL", "MongoDB"],
  },
  {
    title: "Foundations",
    skills: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    title: "AI / GenAI",
    skills: ["Machine Learning", "Neural Networks", "LLMs", "Prompt Engineering", "RAG"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-950 py-28 px-6 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Technical Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-slate-800 rounded-3xl p-8 shadow-lg border border-slate-700 hover:border-blue-500 transition duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-6">{group.title}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="bg-blue-600/20 text-blue-200 border border-blue-500/20 px-4 py-2 rounded-full text-sm md:text-base">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
