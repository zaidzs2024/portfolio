import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";

import {
  GitBranch,
  Link,
  Mail,
  ArrowRight,
  Download,
  Sparkles,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* BADGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 backdrop-blur-md mb-6"
            >
              <Sparkles className="text-cyan-400" size={16} />
              <span className="text-sm text-cyan-300 font-medium">
                CS undergrad passionate about building AI-native applications
              </span>
            </motion.div>

            {/* TITLE */}
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">

              <span className="text-white">
                Building
              </span>

              <br />

              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Intelligent
              </span>

              <br />

              <span className="text-white">
                Systems.
              </span>

            </h1>

            {/* TYPING ANIMATION */}
            <div className="text-xl md:text-2xl text-gray-300 font-medium mb-8 h-16">

              <TypeAnimation
                sequence={[
                  "LLM Applications",
                  2000,
                  "RAG Pipelines",
                  2000,
                  "Multi-Agent Systems",
                  2000,
                  "AI Workflows",
                  2000,
                  "FastAPI Backends",
                  2000,
                  "Scalable AI Systems",
                  2000,
                ]}
                wrapper="span"
                speed={40}
                repeat={Infinity}
              />

            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mb-10">
              Final-year Computer Science undergraduate passionate about
              building AI-native applications using LLMs, RAG pipelines,
              FastAPI, and Multi-Agent Systems. Focused on creating
              scalable intelligent workflows and real-world AI solutions.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-5 mb-10">

              {/* PROJECT BUTTON */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="group flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl shadow-cyan-500/20"
              >
                View Projects

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.a>

              {/* RESUME BUTTON */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/ZAID_Z_S_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10 transition-all"
              >
                Resume
                <Download size={18} />
              </motion.a>

            </div>

            {/* SOCIAL LINKS */}
            <div className="flex items-center gap-5">

              {/* GITHUB */}
              <a
                href="https://github.com/zaidzs2024/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all"
              >
                <GitBranch className="text-gray-300" size={22} />
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/zaid-z-s-2652a62a6/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all"
              >
                <Link className="text-gray-300" size={22} />
              </a>

              {/* EMAIL */}
              <a
                href="mailto:zaidshah.2023@gmail.com"
                className="p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all"
              >
                <Mail className="text-gray-300" size={22} />
              </a>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center"
          >

            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              scale={1.02}
              transitionSpeed={1500}
              gyroscope={true}
              className="w-full max-w-md"
            >

              {/* MAIN CARD */}
              <div className="relative rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl overflow-hidden">

                {/* INNER GLOW */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />

                {/* CONTENT */}
                <div className="relative z-10">

                  {/* PROFILE CIRCLE */}
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 p-1 mb-6">

                    <div className="w-full h-full rounded-full bg-[#0B1120] flex items-center justify-center text-4xl font-black text-white">
                      Z
                    </div>

                  </div>

                  {/* NAME */}
                  <h3 className="text-2xl font-bold text-center text-white mb-2">
                    ZAID Z S
                  </h3>

                  {/* ROLE */}
                  <p className="text-cyan-300 text-center mb-8">
                    AI/ML Research Intern @ Chiac ASI
                  </p>

                  {/* STATS */}
                  <div className="grid grid-cols-2 gap-4">

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">

                      <h4 className="text-3xl font-black text-white">
                        9.2
                      </h4>

                      <p className="text-sm text-gray-400">
                        GPA
                      </p>

                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">

                      <h4 className="text-3xl font-black text-white">
                        5+
                      </h4>

                      <p className="text-sm text-gray-400">
                        AI Projects
                      </p>

                    </div>

                  </div>

                  {/* TECH STACK */}
                  <div className="mt-8 flex flex-wrap gap-3 justify-center">

                    {[
                      "Python",
                      "FastAPI",
                      "React",
                      "LLMs",
                      "RAG",
                      "AI Agents",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </Tilt>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;