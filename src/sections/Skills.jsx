import { motion } from "framer-motion";
import {
  Code,
  Database,
  Layout,
  Wrench,
} from "lucide-react";

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl w-full"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          My <span className="text-blue-500">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Programming Languages */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Code className="text-blue-500" />
              <h3 className="text-xl font-semibold">Programming Languages</h3>
            </div>
            <p className="text-gray-400">
              C, Python, Java
            </p>
          </div>

          {/* Frontend */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Layout className="text-blue-500" />
              <h3 className="text-xl font-semibold">Frontend</h3>
            </div>
            <p className="text-gray-400">
              HTML, CSS, JavaScript, React
            </p>
          </div>

          {/* Backend */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Database className="text-blue-500" />
              <h3 className="text-xl font-semibold">Backend & Database</h3>
            </div>
            <p className="text-gray-400">
              PHP, MySQL
            </p>
          </div>

          {/* Tools */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Wrench className="text-blue-500" />
              <h3 className="text-xl font-semibold">Tools & Platforms</h3>
            </div>
            <p className="text-gray-400">
              Git, GitHub, VS Code
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
