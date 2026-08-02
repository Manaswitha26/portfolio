import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Card */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-slate-800 rounded-3xl p-8 shadow-xl"
          >

            <h3 className="text-3xl font-bold mb-6 text-blue-400">
              Who Am I?
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              I am a passionate Software Engineering student with strong
              foundations in Java, Spring Boot, React, Node.js,
              MongoDB, SQL and Data Structures & Algorithms.

              <br /><br />

              I enjoy developing scalable applications,
              solving real-world problems and continuously
              learning modern technologies.
            </p>

          </motion.div>

          {/* Right Side */}

          <div className="space-y-8">

            {/* Education */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-slate-800 rounded-3xl p-8 shadow-xl"
            >

              <div className="flex items-center gap-4">

                <FaGraduationCap
                  className="text-4xl text-blue-400"
                />

                <h3 className="text-3xl font-bold">
                  Education
                </h3>

              </div>

              <div className="mt-6">

                <h4 className="text-xl font-semibold">
                  B.Tech Computer Science
                </h4>

                <p className="text-slate-400">
                  Malla Reddy College of Engineering &
                  Technology
                </p>

                <p className="mt-3 text-blue-400 font-semibold">
                  CGPA : 9.12
                </p>

              </div>

            </motion.div>

            {/* Certifications */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="bg-slate-800 rounded-3xl p-8 shadow-xl"
            >

              <div className="flex items-center gap-4">

                <FaCertificate
                  className="text-4xl text-blue-400"
                />

                <h3 className="text-3xl font-bold">
                  Certifications
                </h3>

              </div>

              <ul className="mt-6 space-y-4 text-slate-300">

                <li>AWS Cloud Foundations</li>

                <li>AWS Generative AI Foundations</li>

                <li>RedHat OpenShift DO188</li>

                <li>Salesforce Developer</li>

              </ul>

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}