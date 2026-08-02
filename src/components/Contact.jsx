import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";
import { personalInfo } from "../constants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-5"
        >
          Let's Connect
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
          className="text-slate-400 text-lg max-w-2xl mx-auto mb-16"
        >
          I'm actively looking for Software Engineering Internship
          opportunities and always excited to collaborate on meaningful
          projects. Feel free to reach out!
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}

          <motion.a
            whileHover={{ scale: 1.05 }}
            href={`mailto:${personalInfo.email}`}
            className="bg-slate-900 border border-slate-700 rounded-3xl p-8 flex items-center gap-5 hover:border-blue-500 transition"
          >
            <FaEnvelope className="text-4xl text-blue-400" />

            <div className="text-left">
              <h3 className="text-xl font-bold">
                Email
              </h3>

              <p className="text-slate-400 break-all">
                {personalInfo.email}
              </p>
            </div>
          </motion.a>

          {/* Resume */}

          <motion.a
            whileHover={{ scale: 1.05 }}
            href={personalInfo.resume}
            target="_blank"
            rel="noreferrer"
            className="bg-slate-900 border border-slate-700 rounded-3xl p-8 flex items-center gap-5 hover:border-blue-500 transition"
          >
            <FaDownload className="text-4xl text-blue-400" />

            <div className="text-left">
              <h3 className="text-xl font-bold">
                Resume
              </h3>

              <p className="text-slate-400">
                Download PDF
              </p>
            </div>
          </motion.a>

        </div>

        {/* Social Icons */}

        <div className="flex justify-center gap-8 mt-16">

          <motion.a
            whileHover={{ scale: 1.25, rotate: 10 }}
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-5 rounded-full hover:bg-blue-600 transition"
          >
            <FaGithub size={28} />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.25, rotate: -10 }}
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-5 rounded-full hover:bg-blue-600 transition"
          >
            <FaLinkedin size={28} />
          </motion.a>

        </div>

      </div>
    </section>
  );
}