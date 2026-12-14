import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-lg border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-2xl font-bold text-blue-500">
          Manaswitha
        </h1>

        <ul className="hidden md:flex gap-8 font-medium">

          <li>
            <a href="#about" className="hover:text-blue-400">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-blue-400">
              Skills
            </a>
          </li>

          <li><a href="#exploring" className="hover:text-blue-400">Exploring</a></li>
          <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
          <li><a href="#certifications" className="hover:text-blue-400">Certifications</a></li>

          <li>
            <a href="#contact" className="hover:text-blue-400">
              Contact
            </a>
          </li>

        </ul>

        <div className="flex gap-5 text-2xl">

          <a
            href="https://github.com/Manaswitha26"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub className="hover:text-blue-400" />
          </a>

          <a
            href="https://www.linkedin.com/in/palivela-manaswitha"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin className="hover:text-blue-400" />
          </a>

        </div>

      </div>
    </nav>
  );
}