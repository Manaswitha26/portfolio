import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-slate-900 text-white px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-20"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-xl"
            >
              <img src={project.image} alt="" className="w-full h-56 object-cover" />
              <div className="p-7 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${project.status === "Completed" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-slate-300 leading-7 mb-6">{project.description}</p>

                <ul className="space-y-3 mb-7 text-slate-300">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 leading-6">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {project.benchmark && (
                  <div className="bg-slate-900/80 rounded-2xl p-5 mb-7">
                    <h4 className="font-semibold text-slate-200 mb-4">{project.benchmark.label}</h4>
                    <div className="space-y-4 text-sm">
                      <div>
                        <div className="flex justify-between gap-4 mb-2 text-slate-300">
                          <span>Backward scan</span>
                          <strong>{project.benchmark.backwardScan.toLocaleString("en-IN")}</strong>
                        </div>
                        <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                          <div className="h-full rounded-full bg-slate-400 w-full" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between gap-4 mb-2 text-slate-300">
                          <span>Binary search</span>
                          <strong>{project.benchmark.binarySearch.toLocaleString("en-IN")}</strong>
                        </div>
                        <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                          <div className="h-full rounded-full bg-emerald-400" style={{ width: `${(project.benchmark.binarySearch / project.benchmark.backwardScan) * 100}%`, minWidth: "4px" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((tech) => (
                    <span key={tech} className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full text-sm">{tech}</span>
                  ))}
                </div>

                <div className="mb-5">
                  <a href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700">
                    View Case Study <FaExternalLinkAlt />
                  </a>
                </div>

                {(project.github || project.live) && (
                  <div className="flex flex-wrap gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl transition">
                        <FaGithub /> GitHub
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
