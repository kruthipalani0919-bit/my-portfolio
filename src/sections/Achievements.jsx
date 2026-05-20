import { motion } from "framer-motion";
import { Award, BadgeCheck, Cloud, Trophy } from "lucide-react";

const achievements = [
  {
    title: "2nd Place - 24 Hour Hackathon",
    description: "Secured second place by building a functional sports equipment booking portal under a tight deadline.",
    icon: Trophy,
    accent: "text-yellow-300",
  },
  {
    title: "CGPA: 9.59",
    description: "Strong academic consistency backed by disciplined learning and application.",
    icon: Award,
    accent: "text-blue-300",
  },
  {
    title: "Google Cloud Generative AI Virtual Internship",
    description: "Completed an internship experience focused on cloud and generative AI fundamentals.",
    icon: Cloud,
    accent: "text-cyan-300",
  },
  {
    title: "Certifications and Workshops",
    description: "Participated in technical workshops and certification programs to strengthen practical knowledge.",
    icon: BadgeCheck,
    accent: "text-emerald-300",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="relative px-6 py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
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
            Achievements
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Milestones that add credibility
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-400 md:text-base">
            A quick view of the outcomes, recognition, and learning milestones that support an internship-ready profile.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -5 }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.3)] backdrop-blur-xl transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/20 ${item.accent}`}>
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Achievement
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Achievements;
