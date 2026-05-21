import { motion } from "framer-motion";
import {
  Atom,
  BookOpen,
  Boxes,
  Braces,
  Code,
  Code2,
  Coffee,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Paintbrush,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  Workflow,
} from "lucide-react";

const categories = [
  {
    title: "Languages",
    icon: Code2,
    description: "Strong programming foundation for logic, problem-solving, and web development.",
    items: ["C", "Python", "Java", "JavaScript", "PHP", "HTML", "CSS"],
  },
  {
    title: "Frameworks",
    icon: Atom,
    description: "Modern frontend and backend technologies for building production-ready interfaces and APIs.",
    items: ["React.js", "Node.js", "Express.js"],
  },
  {
    title: "Tools",
    icon: Wrench,
    description: "Daily workflow tools used to collaborate, test, and ship work efficiently.",
    items: ["Git", "GitHub", "Postman"],
  },
  {
    title: "Databases",
    icon: Database,
    description: "Relational and NoSQL storage systems used for data modeling and persistence.",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Core Concepts",
    icon: BookOpen,
    description: "Fundamentals that support maintainable, secure, and scalable applications.",
    items: ["Data Structures", "REST APIs", "Authentication (JWT, OAuth)", "DBMS"],
  },
];

const techIcons = {
  C: Code2,
  Python: Sparkles,
  Java: Coffee,
  JavaScript: Braces,
  PHP: FileCode2,
  HTML: Code,
  CSS: Paintbrush,
  "React.js": Atom,
  "Node.js": Server,
  "Express.js": Workflow,
  Git: GitBranch,
  GitHub: Github,
  Postman: Send,
  MySQL: Database,
  MongoDB: Boxes,
  PostgreSQL: Database,
  "Data Structures": Boxes,
  "REST APIs": Workflow,
  "Authentication (JWT, OAuth)": ShieldCheck,
  DBMS: BookOpen,
};

const Skills = () => {
  return (
    <section id="skills" className="relative px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-400">
            Skills
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            A focused stack for full stack development
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-400 md:text-base">
            Organized around languages, frameworks, tools, databases, and core concepts used in practical project work.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                className="group rounded-3xl border border-gray-800 bg-gray-900 p-6 shadow-md transition hover:border-gray-700 hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-800 bg-[#0B0F19] text-blue-500 transition group-hover:border-blue-500">
                      <CategoryIcon size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-400">{category.description}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const ItemIcon = techIcons[item] || Code2;

                    return (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-[#0B0F19] px-3 py-1.5 text-sm text-gray-300 transition group-hover:border-gray-700"
                      >
                        <ItemIcon size={14} className="text-blue-500" />
                        {item}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
