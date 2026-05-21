import { useState } from "react";
import { Download, Github, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Achievements", "#achievements"],
    ["Contact", "#contact"],
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-800 bg-[#0B0F19]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-semibold tracking-[0.24em] text-white">
          P B S Kruthi
        </a>

        <div className="hidden items-center gap-4 lg:flex">
          <ul className="flex items-center gap-6 text-sm text-gray-400">
            {navLinks.map(([label, href]) => (
              <li key={label}>
                <a className="transition hover:text-white" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/resume/Kruthi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white"
          >
            <Download size={16} />
            Resume
          </a>

          <a
            href="https://github.com/kruthipalani0919-bit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 bg-gray-900 text-gray-300 transition hover:border-blue-500 hover:text-white"
            aria-label="GitHub profile"
          >
            <Github size={18} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-800 bg-gray-900 text-gray-300 transition hover:border-blue-500 hover:text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
        <div className="mx-4 mb-4 rounded-3xl border border-gray-800 bg-[#0B0F19] p-4 shadow-xl">
          <div className="grid gap-2 text-sm text-gray-400">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={handleNavClick}
                className="rounded-2xl border border-transparent px-4 py-3 transition hover:border-gray-800 hover:bg-gray-900 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <a
              href="/resume/Kruthi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-transparent bg-blue-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
            >
              <Download size={16} />
              Resume
            </a>

            <a
              href="https://github.com/kruthipalani0919-bit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gray-800 bg-gray-900 text-gray-300 transition hover:border-blue-500 hover:text-white"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
