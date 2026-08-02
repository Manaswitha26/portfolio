import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaPython,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiJavascript,
  SiMysql,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava size={45} />, color: "text-red-500" },
  { name: "Spring Boot", icon: <SiSpringboot size={45} />, color: "text-green-500" },
  { name: "React", icon: <FaReact size={45} />, color: "text-cyan-400" },
  { name: "Node.js", icon: <FaNodeJs size={45} />, color: "text-green-400" },
  { name: "JavaScript", icon: <SiJavascript size={45} />, color: "text-yellow-400" },
  { name: "Python", icon: <FaPython size={45} />, color: "text-blue-400" },
  { name: "MySQL", icon: <SiMysql size={45} />, color: "text-blue-500" },
  { name: "MongoDB", icon: <SiMongodb size={45} />, color: "text-green-500" },
  { name: "HTML5", icon: <FaHtml5 size={45} />, color: "text-orange-500" },
  { name: "CSS3", icon: <FaCss3Alt size={45} />, color: "text-blue-400" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={45} />, color: "text-cyan-300" },
  { name: "Git", icon: <FaGitAlt size={45} />, color: "text-orange-600" },
  { name: "GitHub", icon: <FaGithub size={45} />, color: "text-white" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 py-28 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Tech Stack
        </motion.h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .5,
                delay: index * .05,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                rotate: 2,
              }}
              className="bg-slate-800 rounded-3xl p-8 shadow-lg border border-slate-700 hover:border-blue-500 transition duration-300"
            >

              <div className={`${skill.color} flex justify-center`}>
                {skill.icon}
              </div>

              <h3 className="text-center mt-5 text-xl font-semibold">
                {skill.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}