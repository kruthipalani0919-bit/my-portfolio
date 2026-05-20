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
    <section id="home" className="relative min-h-screen overflow-hidden px-6 pb-16 pt-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-6rem] top-[-6rem] h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-[-4rem] h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]"
      >
        <div className="text-center lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-300">
            <Sparkles size={14} />
            Open to internships
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Hi, I’m <span className="text-blue-400">P B S Kruthi</span>
          </h1>

          <h2 className="mt-5 min-h-8 text-lg text-gray-300 md:text-2xl">
            {text}
            <span className="ml-1 animate-pulse text-blue-400">|</span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            I’m a Third-Year Computer Science and Information Technology Student passionate about full stack development, modern web technologies, and building practical software solutions through real-world projects and hackathons.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:items-center lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              View Projects
              <ArrowRight size={16} />
            </a>

            <a
              href="/resume/Kruthi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-500/10"
            >
              <Download size={16} />
              Resume Download
            </a>

            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com/kruthipalani0919-bit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition hover:border-blue-400/30 hover:text-white hover:bg-blue-500/10"
                aria-label="GitHub profile"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/kruthi-palani-340573339/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition hover:border-blue-400/30 hover:text-white hover:bg-blue-500/10"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-10 rounded-full bg-blue-500/20 blur-3xl"
          />

          <motion.div
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="relative rounded-[2.25rem] border border-white/10 bg-white/5 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-400/10" />
            <div className="relative flex aspect-square items-center justify-center">
              <div className="absolute inset-6 rounded-full border border-blue-400/20" />
              <div className="absolute inset-10 rounded-full border border-white/10" />
              <img
                src="/images/profile.jpg"
                alt="P B S Kruthi profile"
                className="relative h-[82%] w-[82%] rounded-full object-cover shadow-[0_0_60px_rgba(59,130,246,0.35)] transition duration-300 hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
