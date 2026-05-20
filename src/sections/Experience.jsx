import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer",
    organization: "S.R.K.R Engineering College",
    icon: Briefcase,
    period: "Technical Experience",
    bullets: [
      "Contributed to the development and maintenance of the official college website",
      "Improved user experience through responsive and structured web design",
      "Collaborated with content teams to maintain consistent branding across pages",
      "Enhanced website functionality using modern web technologies",
    ],
  },
  {
    title: "Digital Marketing & Design Intern",
    organization: "Bhimavaram Digitals (College Startup)",
    icon: GraduationCap,
    period: "Completed during 1st year of B.Tech",
    bullets: [
      "Designed engaging marketing creatives for social media campaigns",
      "Supported brand visibility and audience engagement initiatives",
      "Gained practical experience with digital marketing and design tools in a startup environment",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative px-6 py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-12 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-300">
            Technical Experience
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Experience that reflects practical delivery
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-400 md:text-base">
            Hands-on roles that show collaboration, ownership, and execution across web development and creative support.
          </p>
        </div>

        <div className="relative mx-auto grid max-w-5xl gap-6">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-blue-500/60 via-white/10 to-transparent md:block" />
          {experiences.map((experience, index) => {
            const Icon = experience.icon;

            return (
              <motion.article
                key={experience.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -4 }}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl md:pl-16"
              >
                <div className="absolute left-0 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border border-blue-400/40 bg-blue-500 shadow-[0_0_24px_rgba(59,130,246,0.35)] md:block" />

                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
                      <Icon size={14} />
                      {experience.period}
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white md:text-2xl">{experience.title}</h3>
                      <p className="mt-1 text-sm text-blue-200/90">{experience.organization}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-xs uppercase tracking-[0.22em] text-gray-400">
                    Practical impact
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 text-sm leading-7 text-gray-300 md:grid-cols-2">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 rounded-2xl border border-white/5 bg-black/20 px-4 py-3">
                      <span className="mt-2 h-2 w-2 flex-none rounded-full bg-blue-400 shadow-[0_0_16px_rgba(59,130,246,0.4)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
