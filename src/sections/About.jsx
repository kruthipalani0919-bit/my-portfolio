import SectionWrapper from "../components/SectionWrapper";

const About = () => {
  return (
    <SectionWrapper>
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-6"
      >
        <div className="max-w-4xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-lg text-center">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-300 leading-relaxed mb-4">
            I’m a second-year Computer Science and Information Technology student
            with a strong interest in building practical and impactful software
            solutions. I enjoy working on both frontend and backend technologies
            and continuously learning new tools to improve my skills.
          </p>

          <p className="text-gray-400 leading-relaxed mb-4">
            I have hands-on experience in PHP, MySQL, and React, and I’ve
            participated in hackathons where I worked in teams to solve real-world
            problems under time constraints.
          </p>

          <p className="text-gray-400 leading-relaxed">
            I’m passionate about full stack development and exploring AI-driven
            applications.
          </p>

        </div>
      </section>
    </SectionWrapper>
  );
};

export default About;
