import { motion } from "framer-motion";
import { FaCode, FaBrain, FaGlobe, FaRobot, FaLightbulb } from "react-icons/fa";

const topics = [
  { title: "Advanced DSA", description: "Java, algorithms and problem solving", icon: FaCode, color: "text-blue-400" },
  { title: "Generative AI", description: "LLMs, prompt engineering and RAG", icon: FaBrain, color: "text-purple-400" },
  { title: "Full-Stack Development", description: "React, Node.js and Express", icon: FaGlobe, color: "text-emerald-400" },
  { title: "AI Engineering", description: "Python and practical AI applications", icon: FaRobot, color: "text-amber-400" },
];

export default function CurrentlyExploring() {
  return (
    <section id="exploring" className="bg-slate-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <p className="mb-3 font-semibold tracking-widest text-blue-400">MY LEARNING JOURNEY</p>
          <h2 className="mb-5 text-4xl font-bold md:text-5xl">Currently Exploring</h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">Always learning, building and improving my engineering skills.</p>
        </motion.div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map(({ title, description, icon: Icon, color }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -7 }} className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:border-blue-500">
              <Icon className={`mb-6 text-4xl ${color}`} />
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className="leading-7 text-slate-400">{description}</p>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-7 text-center">
          <FaLightbulb className="mx-auto mb-3 text-2xl text-yellow-400" />
          <p className="text-slate-300">Turning concepts into practical projects and continuously strengthening my foundations.</p>
        </div>
      </div>
    </section>
  );
}
