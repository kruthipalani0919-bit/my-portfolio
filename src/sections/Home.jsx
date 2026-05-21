import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Sparkles } from "lucide-react";

const roles = [
  "Aspiring Full Stack Developer",
  "Computer Science and Information Technology Student",
  "AI and Web Development Enthusiast",
];

const Home = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[index];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setText((prevText) => prevText + currentRole.charAt(charIndex));
        setCharIndex(charIndex + 1);
      }, 100);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setText("");
      setCharIndex(0);
      setIndex((currentIndex) => (currentIndex + 1) % roles.length);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [charIndex, index]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-6 pb-16 pt-32">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]"
      >
        <div className="text-center lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-400">
            <Sparkles size={14} />
            Open to internships
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Hi, I’m <span className="text-blue-500">P B S Kruthi</span>
          </h1>

          <h2 className="mt-5 min-h-8 text-lg font-medium text-gray-400 md:text-2xl">
            {text}
            <span className="ml-1 animate-pulse text-blue-500">|</span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
            I’m a Third-Year Computer Science and Information Technology Student passionate about full stack development, modern web technologies, and building practical software solutions through real-world projects and hackathons.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:items-center lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-600"
            >
              View Projects
              <ArrowRight size={16} />
            </a>

            <a
              href="/resume/Kruthi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-6 py-3 text-sm font-medium text-gray-300 transition hover:-translate-y-0.5 hover:border-blue-500 hover:text-white"
            >
              <Download size={16} />
              Resume Download
            </a>

            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com/kruthipalani0919-bit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-800 bg-gray-900 text-gray-400 transition hover:border-blue-500 hover:text-white"
                aria-label="GitHub profile"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/kruthi-palani-340573339/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-800 bg-gray-900 text-gray-400 transition hover:border-blue-500 hover:text-white"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <motion.div
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="relative rounded-[2.25rem] border border-gray-800 bg-gray-900 p-5 shadow-2xl"
          >
            <div className="relative flex aspect-square items-center justify-center">
              <div className="absolute inset-6 rounded-full border border-gray-800" />
              <div className="absolute inset-10 rounded-full border border-gray-800/50" />
              <img
                src="/images/profile.jpg"
                alt="P B S Kruthi profile"
                className="relative h-[82%] w-[82%] rounded-full object-cover shadow-2xl transition duration-300 hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
