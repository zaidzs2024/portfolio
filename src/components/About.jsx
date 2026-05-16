import { motion } from "framer-motion";

import {
  GraduationCap,
  Briefcase,
  BrainCircuit,
  Award,
  Download,
  ExternalLink,
} from "lucide-react";

const certifications = [
  {
    title: "Google Cloud Career Launchpad – Generative AI",
    link: "https://www.skills.google/public_profiles/3274333f-68c5-42ac-8e8d-2aafa1f42d4e",
  },
  {
    title: "Claude 101 – Anthropic Academy",
    link: "https://verify.skilljar.com/c/d3au89abn486",
  },
  {
    title: "IBM AI Fundamentals – SkillsBuild",
    link: "https://www.credly.com/badges/91175d4c-a285-47e7-9d41-e2223458ce36/public_url",
  },
  {
    title: "Google Data Analytics",
    link: "https://www.coursera.org/account/accomplishments/verify/K25P3NOP10UM?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32"
    >
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <p className="text-cyan-400 font-semibold tracking-[0.25em] uppercase mb-5">
          About Me
        </p>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-8 max-w-6xl mx-auto">
          Building AI-Powered{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Digital Systems
          </span>
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-8">
          Passionate about AI-native engineering, scalable backend
          architectures, and intelligent systems powered by
          LLMs, RAG pipelines, and multi-agent workflows.
        </p>
      </motion.div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* PROFILE CARD */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-4xl font-black text-white shadow-xl">
                Z
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  ZAID Z S
                </h3>

                <p className="text-cyan-300 text-xl">
                  CS Undergrad
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-lg leading-9 mb-8">
              Final-year Computer Science undergraduate with experience
              building AI-powered systems using LLMs, FastAPI,
              RAG pipelines, and multi-agent architectures.
            </p>

            <p className="text-gray-400 text-lg leading-9 mb-10">
              Focused on creating scalable intelligent workflows,
              backend infrastructures, and real-world AI solutions
              with modern technologies and clean architecture.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">
              <a
                href="/ZAID_Z_S_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl shadow-cyan-500/20 hover:scale-105 transition-all duration-300"
              >
                Resume

                <Download size={18} />
              </a>

              <a
                href="https://chiacai.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all duration-300"
              >
                Chiac ASI

                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-cyan-400" size={28} />

              <h3 className="text-3xl font-bold text-white">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-gray-300 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
                >
                  <span className="group-hover:text-white transition">
                    {cert.title}
                  </span>

                  <ExternalLink
                    size={18}
                    className="text-cyan-400 opacity-70 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* EXPERIENCE */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-10">
              <Briefcase className="text-cyan-400" size={28} />

              <h3 className="text-3xl font-bold text-white">
                Experience
              </h3>
            </div>

            <div className="relative border-l border-cyan-500/30 pl-10">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />

              <h4 className="text-4xl font-bold text-white mb-3">
                AI/ML Research Intern
              </h4>

              <a
                href="https://chiacai.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-300 text-xl mb-5 hover:text-cyan-200 transition"
              >
                Chiac ASI

                <span className="text-gray-400">
                  • Feb 2026 – May 2026
                </span>
              </a>

              <p className="text-gray-400 text-lg leading-9">
                Worked on LLM-based applications, RAG pipelines,
                FastAPI backend systems, and AI workflow automation.
                Contributed to intelligent documentation systems
                and multi-agent AI newsroom architectures.
              </p>
            </div>
          </div>

          {/* EDUCATION */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-10">
              <GraduationCap className="text-cyan-400" size={28} />

              <h3 className="text-3xl font-bold text-white">
                Education
              </h3>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h4 className="text-3xl font-bold text-white mb-4 leading-snug">
                Bachelor of Engineering – Computer Science
              </h4>

              <a
                href="https://gat.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-300 text-xl mb-4 hover:text-cyan-200 transition"
              >
                Global Academy of Technology, Bengaluru

                <ExternalLink size={18} />
              </a>

              <p className="text-gray-400 text-lg mb-6">
                2022 – 2026
              </p>

              <div className="inline-flex px-5 py-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-semibold text-lg">
                GPA: 9.2 / 10
              </div>
            </div>
          </div>

          {/* CURRENT FOCUS */}
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <BrainCircuit className="text-cyan-400" size={28} />

              <h3 className="text-3xl font-bold text-white">
                Current Focus
              </h3>
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                "LLMs",
                "RAG Pipelines",
                "Multi-Agent Systems",
                "FastAPI",
                "AI Workflows",
                "Prompt Engineering",
                "Backend Systems",
                "Scalable AI Apps",
              ].map((item) => (
                <span
                  key={item}
                  className="px-5 py-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;