import SectionWrapper from "../components/SectionWrapper";
import { Briefcase, GraduationCap, Sparkles, Target } from "lucide-react";

const About = () => {
  const highlights = [
    {
      title: "Student Focus",
      description: "Third-Year Computer Science and Information Technology Student.",
      icon: GraduationCap,
    },
    {
      title: "Development Mindset",
      description: "Enjoy building practical full stack solutions with clean UI and solid logic.",
      icon: Briefcase,
    },
    {
      title: "Hackathon Exposure",
      description: "Experience working under time constraints and delivering measurable results.",
      icon: Sparkles,
    },
    {
      title: "Career Goal",
      description: "Seeking internship opportunities that strengthen product thinking and engineering fundamentals.",
      icon: Target,
    },
  ];

  return (
    <SectionWrapper>
      <section id="about" className="relative px-6 py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-6 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_70px_rgba(0,0,0,0.3)] backdrop-blur-xl md:p-10">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-300">
              About Me
            </p>

            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
              Building clean, practical, and recruiter-friendly web experiences.
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
              I’m a Third-Year Computer Science and Information Technology Student with a strong interest in full stack development, modern web technologies, and AI-driven applications. I like turning ideas into polished interfaces and reliable features that solve real problems.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
              My experience spans frontend, backend, hackathon projects, and college website work, with a focus on responsiveness, clarity, and strong engineering habits.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-400">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
};

export default About;
