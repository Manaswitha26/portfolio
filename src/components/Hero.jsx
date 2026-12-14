import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { personalInfo } from "../constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20">
      <div className="absolute w-[500px] h-[500px] bg-blue-600 rounded-full blur-[180px] opacity-20 top-10 left-10" />
      <div className="absolute w-[400px] h-[400px] bg-purple-600 rounded-full blur-[180px] opacity-20 bottom-10 right-10" />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6"
      >
        <p className="text-blue-400 text-xl mb-5">Hello, I'm</p>
        <h1 className="text-5xl md:text-8xl font-black bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>

        <div className="mt-8 text-2xl md:text-4xl font-semibold text-gray-300">
          <TypeAnimation
            sequence={[
              "Software Engineering Student", 2000,
              "AI & Machine Learning", 2000,
              "Java | Python | JavaScript", 2000,
              "Building with RAG and LLMs", 2000,
            ]}
            speed={40}
            repeat={Infinity}
          />
        </div>

        <p className="max-w-3xl mx-auto mt-8 text-gray-400 leading-8 text-lg">
          {personalInfo.description}
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-12">
          <a href="#projects" className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 transition duration-300 font-semibold">
            View Projects
          </a>
          <a
            href={personalInfo.resume}
            download="Manaswitha_Palivela_Resume.pdf"
            className="flex items-center gap-2 px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-600 transition duration-300 font-semibold"
          >
            <HiDownload /> Download Resume
          </a>
        </div>

        <div className="flex justify-center gap-8 mt-12 text-3xl">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub className="hover:text-blue-400 transition duration-300 hover:scale-125" />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin className="hover:text-blue-400 transition duration-300 hover:scale-125" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
