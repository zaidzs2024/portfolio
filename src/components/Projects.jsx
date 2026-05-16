import { motion } from "framer-motion";

import {
  GitBranch,
  ExternalLink,
  BrainCircuit,
  ShieldCheck,
  FileCode2,
  Newspaper,
} from "lucide-react";

const projects = [
  {
    title: "GST Evasion Detection System",
    icon: ShieldCheck,
    description:
      "AI-powered fraud detection system for identifying fake invoices, ITC mismatches, and suspicious transaction patterns using anomaly detection and blockchain-enabled auditing.",

    tech: [
      "Python",
      "Flask",
      "React",
      "Ethereum",
      "MySQL",
      "Machine Learning",
    ],

    features: [
      "AI-based GST fraud detection",
      "Blockchain audit layer",
      "Graph-based transaction analysis",
      "Fraud risk visualization dashboard",
    ],

    gitHub: "https://github.com/zaidzs2024/GSTraX",
    live: "#",
  },

  {
    title: "Multi-Agent AI Newsroom",
    icon: Newspaper,
    description:
      "Intelligent newsroom workflow powered by multiple AI agents for article processing, fact-checking, structured analysis, and automated reporting pipelines.",

    tech: [
      "Python",
      "FastAPI",
      "Streamlit",
      "JSON",
      "AI Agents",
      "LLMs",
    ],

    features: [
      "Multi-agent architecture",
      "Fact-checking workflow",
      "Structured AI outputs",
      "Automated newsroom pipeline",
    ],

    gitHub: "https://github.com/zaidzs2024/multi-agent-newsroom",
    live: "#",
  },

  {
    title: "CodeDoc AI",
    icon: FileCode2,
    description:
      "AI-based code documentation platform that analyzes source code using Python AST parsing and generates structured documentation automatically.",

    tech: [
      "Python",
      "FastAPI",
      "Streamlit",
      "AST",
      "Pandas",
      "JSON",
    ],

    features: [
      "AST-based code analysis",
      "AI-generated documentation",
      "FastAPI backend APIs",
      "Structured output generation",
    ],

    gitHub: "https://github.com/zaidzs2024/CodeDocAI",
    live: "#",
  },

  {
    title: "DigiCast AI Voting System",
    icon: BrainCircuit,
    description:
      "Secure AI-enabled online voting system with authentication, audit logging, candidate insights, and real-time election management.",

    tech: [
      "Python",
      "Django",
      "MySQL",
      "REST APIs",
      "Authentication",
    ],

    features: [
      "Secure voting workflow",
      "Role-based access control",
      "AI-generated candidate insights",
      "Real-time admin dashboard",
    ],

    gitHub: "https://github.com/zaidzs2024/DigiCast",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-32">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >

        <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-4">
          Featured Work
        </p>

        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
          Real-World
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}AI Projects
          </span>
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed">
          A collection of intelligent systems, AI workflows,
          scalable backend architectures, and modern applications
          built using cutting-edge technologies.
        </p>

      </motion.div>

      {/* PROJECT GRID */}
      <div className="grid lg:grid-cols-2 gap-10">

        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl"
            >

              {/* GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />

              {/* CONTENT */}
              <div className="relative z-10">

                {/* TOP */}
                <div className="flex items-start justify-between mb-8">

                  <div
                    className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-xl"
                  >
                    <Icon className="text-white" size={30} />
                  </div>

                  {/* LINKS */}
                  <div className="flex items-center gap-3">

                    <a
                      href={project.gitHub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
                    >
                      <GitBranch className="text-gray-300" size={20} />
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
                    >
                      <ExternalLink className="text-gray-300" size={20} />
                    </a>

                  </div>

                </div>

                {/* TITLE */}
                <h3 className="text-3xl font-bold text-white mb-4">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-gray-400 leading-relaxed mb-8">
                  {project.description}
                </p>

                {/* FEATURES */}
                <div className="space-y-3 mb-8">

                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-gray-300"
                    >

                      <div className="w-2 h-2 rounded-full bg-cyan-400" />

                      <span>{feature}</span>

                    </div>
                  ))}

                </div>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3">

                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            </motion.div>
          );
        })}

      </div>

      {/* BOTTOM CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-24 text-center"
      >

        <a
          href="https://github.com/zaidzs2024"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-all"
        >

          <GitBranch size={22} />

          Explore More Projects

        </a>

      </motion.div>

    </section>
  );
};

export default Projects;