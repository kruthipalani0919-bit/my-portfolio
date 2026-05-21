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
        <div className="relative mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-gray-800 bg-gray-900 p-8 shadow-xl md:p-10">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-[#0B0F19] px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-gray-400">
              About Me
            </p>

            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
              Building clean, practical, and recruiter-friendly web experiences.
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
              I’m a Third-Year Computer Science and Information Technology Student with a strong interest in full stack development, modern web technologies, and AI-driven applications. I like turning ideas into polished interfaces and reliable features that solve real problems.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
              My experience spans frontend, backend, hackathon projects, and college website work, with a focus on responsiveness, clarity, and strong engineering habits.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-gray-800 bg-gray-900 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-800 bg-[#0B0F19] text-blue-500">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.description}</p>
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
