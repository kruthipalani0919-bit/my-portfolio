import { motion } from "framer-motion";
import { Github, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive and animated portfolio website showcasing projects, technical skills, achievements, and contact functionality with modern UI/UX practices.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/kruthipalani0919-bit/my-portfolio.git",
  },
  {
    title: "Sports Equipment Booking Portal",
    description:
      "A web-based sports equipment booking system developed during a 24-hour hackathon. Secured 2nd place by implementing efficient booking management and responsive UI design.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/NamalaThanusha/sports.git",
    highlight: true,
  },
  {
    title: "Student Registration System",
    description:
      "A full-stack web application with CRUD functionality for managing student registration records and database operations.",
    tech: ["HTML", "CSS", "PHP", "MySQL"],
    github: "https://github.com/kruthipalani0919-bit/student-registration-system.git",
  },
  {
    title: "LinkVault Website",
    description:
      "A modern link management platform for storing, organizing, and accessing important links efficiently with clean UI and backend integration.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/kruthipalani0919-bit/project1.git",
  },
  {
    title: "REVA AI - AI Powered Police Complaint System",
    description:
      "An AI-powered police complaint management system designed to streamline complaint registration and improve accessibility using modern web technologies and intelligent workflows.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/mohith1976/REVA-AI.git",
  },
  {
    title: "Mini Games Collection",
    description:
      "Interactive frontend mini-games developed using JavaScript focusing on game logic, DOM manipulation, and responsive UI interactions.",
    tech: ["Emoji Game", "Tic Tac Toe", "JavaScript"],
    github: "",
    extraLinks: [
      { label: "Emoji Game", url: "https://github.com/kruthipalani0919-bit/emoji_game.git" },
      { label: "Tic Tac Toe", url: "https://github.com/kruthipalani0919-bit/tic-tac-toe.git" },
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-300">
            Projects
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Selected work that shows range and execution
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-400 md:text-base">
            A mix of hackathon delivery, full stack applications, and frontend builds presented with clean, recruiter-friendly cards.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col justify-between rounded-3xl border p-6 shadow-[0_20px_70px_rgba(0,0,0,0.32)] backdrop-blur-xl transition ${
                project.highlight
                  ? "border-yellow-400/30 bg-gradient-to-b from-yellow-400/10 via-white/5 to-white/5"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.24em] text-gray-400">
                      Project
                    </p>

                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-300">
                    <Github size={18} />
                  </div>
                </div>

                {project.highlight && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-200">
                    <Sparkles size={14} />
                    Featured Hackathon Project
                  </div>
                )}

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs font-medium text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-blue-400/30 hover:bg-blue-500/10"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                )}

                {project.extraLinks?.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-blue-400/30 hover:bg-blue-500/10"
                  >
                    <Github size={16} />
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
