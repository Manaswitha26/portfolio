import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaPaperPlane } from "react-icons/fa";
import { personalInfo } from "../constants";

// Create a form at https://formspree.io and replace YOUR_FORM_ID with its form ID.
const FORMSPREE_ENDPOINT =
  "https://formspree.io/f/xqpbqgwn";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const formConfigured = !FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!formConfigured) {
      setError("The contact form is not connected yet. Add your Formspree form ID in Contact.jsx first.");
      return;
    }
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Message could not be sent. Please try again.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="bg-slate-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-14 text-center">
          <h2 className="mb-5 text-4xl font-bold md:text-5xl">Let's Connect</h2>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-400">I'm seeking a software engineering internship or a 2027 graduate role. I'd love to connect and collaborate on meaningful projects.</p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-5 rounded-3xl border border-slate-700 bg-slate-900 p-7 transition hover:border-blue-500"><FaEnvelope className="text-3xl text-blue-400" /><div><h3 className="text-lg font-bold">Email</h3><p className="break-all text-slate-400">{personalInfo.email}</p></div></a>
            <a href={personalInfo.resume} target="_blank" rel="noreferrer" className="flex items-center gap-5 rounded-3xl border border-slate-700 bg-slate-900 p-7 transition hover:border-blue-500"><FaDownload className="text-3xl text-blue-400" /><div><h3 className="text-lg font-bold">Resume</h3><p className="text-slate-400">View / download PDF</p></div></a>
            <div className="flex gap-5 pt-3"><a aria-label="GitHub" href={personalInfo.github} target="_blank" rel="noreferrer" className="rounded-full bg-slate-800 p-4 transition hover:bg-blue-600"><FaGithub size={25} /></a><a aria-label="LinkedIn" href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="rounded-full bg-slate-800 p-4 transition hover:bg-blue-600"><FaLinkedin size={25} /></a></div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-800 bg-slate-900 p-7 md:p-8">
            <h3 className="mb-6 text-2xl font-bold">Send me a message</h3>
            <div className="space-y-5">
              <label className="block text-sm font-medium text-slate-300">Name<input name="name" required maxLength="100" autoComplete="name" placeholder="Your name" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500" /></label>
              <label className="block text-sm font-medium text-slate-300">Email<input name="email" type="email" required maxLength="150" autoComplete="email" placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500" /></label>
              <label className="block text-sm font-medium text-slate-300">Subject<input name="subject" required maxLength="150" placeholder="What would you like to discuss?" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500" /></label>
              <label className="block text-sm font-medium text-slate-300">Message<textarea name="message" required minLength="10" maxLength="3000" rows="5" placeholder="Write your message..." className="mt-2 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500" /></label>
              <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"><FaPaperPlane /> {status === "sending" ? "Sending..." : "Send Message"}</button>
              {status === "sent" && <p role="status" className="text-sm text-emerald-400">Your message was sent successfully. Thank you!</p>}
              {error && <p role="alert" className="text-sm text-amber-300">{error}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
