import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

const roles = [
  "Aspiring Full Stack Developer",
  "Computer Science and Information Technology Student",
];

const Home = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[index];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentRole.charAt(charIndex));
        setCharIndex(charIndex + 1);
      }, 100);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setIndex((index + 1) % roles.length);
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, index]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I’m <span className="text-blue-500">Kruthi</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-400 mb-8 h-8">
          {text}
          <span className="animate-pulse">|</span>
        </h2>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-gray-500 rounded-lg hover:bg-gray-800 transition"
          >
            Contact Me
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/kruthipalani0919-bit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Github size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/kruthi-palani-340573339/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Linkedin size={22} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
