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
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-400">
            Achievements
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Milestones that add credibility
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-400 md:text-base">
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
                whileHover={{ y: -4 }}
                className="group rounded-3xl border border-gray-800 bg-gray-900 p-6 shadow-md transition hover:border-gray-700 hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-800 bg-[#0B0F19] text-blue-500`}>
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full border border-gray-800 bg-[#0B0F19] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Achievement
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Achievements;
