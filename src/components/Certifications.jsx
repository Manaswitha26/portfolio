import { motion } from "framer-motion";
import { FaAward, FaFilePdf } from "react-icons/fa";

const certifications = [
  {
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
    issued: "November 19, 2025",
    duration: "20 hours",
    file: "/certificates/aws-cloud-foundations.pdf",
    verification: "https://www.credly.com/go/wi8vmgzO",
  },
  {
    title: "AWS Academy Graduate – Generative AI Foundations",
    issuer: "AWS Academy",
    issued: "November 19, 2025",
    duration: "12 hours",
    file: "/certificates/aws-generative-ai-foundations.pdf",
    verification: "https://www.credly.com/badges/55b0439f-0fba-4f87-9d5d-ff6598ad973c",
  },
  {
    title: "Machine Learning with ChatGPT: Image Classification Model",
    issuer: "Coursera Project Network",
    issued: "June 14, 2025",
    duration: "Online non-credit project",
    file: "/certificates/machine-learning-with-chatgpt.pdf",
    verification: "https://coursera.org/verify/NU5V4RT1WVCE",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="bg-slate-900 px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center">
          <p className="mb-3 font-semibold tracking-widest text-blue-400">CONTINUOUS LEARNING</p>
          <h2 className="text-4xl font-bold md:text-5xl">Certifications</h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((certificate, index) => (
            <motion.article key={certificate.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="rounded-3xl border border-slate-700 bg-slate-800 p-7">
              <FaAward className="mb-6 text-3xl text-blue-400" />
              <h3 className="mb-3 text-xl font-bold">{certificate.title}</h3>
              <p className="mb-6 text-slate-400">{certificate.issuer}</p>
              <p className="mb-2 text-sm text-slate-400">Issued: {certificate.issued}</p>
              <p className="mb-6 text-sm text-slate-400">{certificate.duration}</p>
              <div className="flex flex-wrap gap-3">
                <a href={certificate.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold transition hover:bg-blue-700"><FaFilePdf /> View PDF</a>
                <a href={certificate.verification} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-3 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-300">Verify credential ↗</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
