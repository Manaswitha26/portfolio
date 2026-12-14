import { FaArrowLeft, FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";

const caseStudies = {
  "placement-round-planner": {
    problem: "Students may receive multiple interview rounds whose time slots overlap. They need a way to choose the highest-priority set of rounds they can attend.",
    approach: "The planner combines dynamic programming with binary search to identify compatible earlier rounds and reconstruct the selected schedule. A must-attend round can be pinned so the resulting schedule and total score can be compared.",
    implementation: ["Sort interview rounds by end time.", "Use binary search to locate the latest compatible round.", "Apply dynamic programming to calculate the best achievable score.", "Reconstruct the selected rounds and support the pinned-round mode."],
    results: ["O(n log n) time and O(n) space.", "Both scheduling modes were checked against exhaustive search on 500 generated schedules.", "All 1,000 scores matched, and every selection satisfied time and attendance constraints."],
    note: "The benchmark in the portfolio compares end-time checks for 2,000 fully overlapping rounds: 1,999,000 for a backward scan versus 19,953 for binary search."
  },
  "ai-research-assistant-for-pdfs": {
    problem: "Readers need a way to locate useful information in lengthy PDF documents and check where an answer came from.",
    approach: "The project is being developed as a Python question-answering assistant using retrieval-augmented generation (RAG). It retrieves passages relevant to a reader's question and is being extended with source references.",
    implementation: ["Accept an uploaded PDF as the source document.", "Retrieve passages relevant to the reader's question.", "Use the retrieved context to support question answering.", "Add source references so readers can verify answers against the original document."],
    results: ["Currently in development.", "Source references are a work in progress.", "No performance metrics are claimed yet."],
    note: "This case study describes the current project scope; implementation details and evaluation results can be expanded as the project progresses."
  }
};

export default function ProjectCaseStudy({ slug }) {
  const project = projects.find((item) => item.slug === slug);
  const details = caseStudies[slug];
  if (!project || !details) return <main className="min-h-screen bg-slate-950 px-6 py-32 text-white"><div className="mx-auto max-w-3xl"><h1 className="mb-4 text-3xl font-bold">Project not found</h1><a href="/#projects" className="text-blue-400 hover:underline">Back to projects</a></div></main>;

  return (
    <main className="min-h-screen bg-slate-950 px-6 pb-20 pt-32 text-white">
      <article className="mx-auto max-w-4xl">
        <a href="/#projects" className="mb-10 inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"><FaArrowLeft /> Back to projects</a>
        <p className="mb-4 font-semibold uppercase tracking-widest text-blue-400">Project case study · {project.status}</p>
        <h1 className="mb-6 text-4xl font-bold md:text-6xl">{project.title}</h1>
        <p className="mb-10 text-lg leading-8 text-slate-300">{project.description}</p>
        <div className="mb-12 flex flex-wrap gap-3">{project.tech.map((tech) => <span key={tech} className="rounded-full border border-blue-500/20 bg-blue-600/20 px-4 py-2 text-sm text-blue-200">{tech}</span>)}</div>
        <div className="space-y-10">
          <section><h2 className="mb-4 text-2xl font-bold">The problem</h2><p className="leading-8 text-slate-300">{details.problem}</p></section>
          <section><h2 className="mb-4 text-2xl font-bold">Approach</h2><p className="leading-8 text-slate-300">{details.approach}</p></section>
          <section><h2 className="mb-4 text-2xl font-bold">Implementation</h2><ol className="list-inside list-decimal space-y-3 text-slate-300">{details.implementation.map((item) => <li key={item} className="leading-7">{item}</li>)}</ol></section>
          <section><h2 className="mb-4 text-2xl font-bold">Results and validation</h2><ul className="list-inside list-disc space-y-3 text-slate-300">{details.results.map((item) => <li key={item} className="leading-7">{item}</li>)}</ul><p className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5 leading-7 text-slate-400">{details.note}</p></section>
        </div>
        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-3 hover:bg-slate-700"><FaGithub /> View source code</a>}
      </article>
    </main>
  );
}
