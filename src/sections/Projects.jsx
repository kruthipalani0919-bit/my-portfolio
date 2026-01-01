import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Student Registration System",
    description:
      "A full-stack web application to manage student registrations with CRUD operations.",
    tech: "HTML, CSS, PHP, MySQL",
    github: "https://github.com/kruthipalani0919-bit/student-registration-system",
    demo: "",
  },
  {
    title: "Sports Equipment Booking Portal",
    description:
      "Hackathon project that allows users to book sports equipment online. Secured 2nd place in a 24-hour hackathon.",
    tech: "HTML, CSS, JavaScript, PHP, MySQL",
    github: "https://github.com/kruthipalani0919-bit/sports-equipment-booking",
    demo: "",
    highlight: true,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive and animated personal portfolio website to showcase skills and projects.",
    tech: "React, Tailwind CSS, Framer Motion",
    github: "https://github.com/your-username/portfolio",
    demo: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl w-full"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          My <span className="text-blue-500">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                  {project.highlight && (
                    <span className="ml-2 text-sm text-yellow-400">
                      🏆 Hackathon
                    </span>
                  )}
                </h3>

                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                <p className="text-sm text-gray-500 mb-4">
                  <span className="font-semibold">Tech:</span> {project.tech}
                </p>
              </div>

              <div className="flex gap-4 mt-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm hover:text-blue-400"
                  >
                    <Github size={18} />
                    GitHub
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm hover:text-blue-400"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
