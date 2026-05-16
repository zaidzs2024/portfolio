import { motion } from "framer-motion";

import {
  BrainCircuit,
  Code2,
  Database,
  Cloud,
  Wrench,
  Server,
} from "lucide-react";

const skillCategories = [
  {
    title: "AI & LLM Engineering",
    icon: BrainCircuit,
    color: "from-cyan-500 to-blue-600",
    skills: [
      "LLMs",
      "RAG Pipelines",
      "Prompt Engineering",
      "Multi-Agent Systems",
      "AI Workflows",
      "OpenAI APIs",
    ],
  },

  {
    title: "Backend Development",
    icon: Server,
    color: "from-purple-500 to-pink-600",
    skills: [
      "FastAPI",
      "Flask",
      "Django",
      "REST APIs",
      "Python",
      "Authentication Systems",
    ],
  },

  {
    title: "Frontend Development",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    skills: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Responsive UI",
    ],
  },

  {
    title: "Databases & Cloud",
    icon: Database,
    color: "from-green-500 to-emerald-600",
    skills: [
      "MongoDB",
      "MySQL",
      "Firebase",
      "Google Cloud",
      "Microsoft Azure",
      "SQL",
    ],
  },

  {
    title: "Developer Tools",
    icon: Wrench,
    color: "from-orange-500 to-red-500",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Vite",
      "Streamlit",
    ],
  },

  {
    title: "Currently Exploring",
    icon: Cloud,
    color: "from-pink-500 to-purple-600",
    skills: [
      "Agentic AI",
      "Scalable AI Systems",
      "Advanced RAG",
      "LLMOps",
      "AI Infrastructure",
      "AI Automation",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-32">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >

        <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-4">
          Technical Expertise
        </p>

        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
          Skills &
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Technologies
          </span>
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed">
          Building modern AI-powered systems using scalable backend
          technologies, intelligent workflows, and responsive interfaces.
        </p>

      </motion.div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

        {skillCategories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl transition-all"
            >

              {/* GLOW */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${category.color} blur-3xl`}
              />

              {/* CONTENT */}
              <div className="relative z-10">

                {/* ICON */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 shadow-xl`}
                >
                  <Icon className="text-white" size={30} />
                </div>

                {/* TITLE */}
                <h3 className="text-2xl font-bold text-white mb-6">
                  {category.title}
                </h3>

                {/* SKILLS */}
                <div className="flex flex-wrap gap-3">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 hover:border-cyan-500/30 hover:text-cyan-300 transition-all"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>

            </motion.div>
          );
        })}

      </div>

      {/* BOTTOM SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-24 rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-2xl p-10 text-center"
      >

        <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
          Building Scalable AI Systems
        </h3>

        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          Focused on creating intelligent applications powered by
          modern AI architectures, backend engineering,
          and seamless user experiences.
        </p>

      </motion.div>

    </section>
  );
};

export default Skills;