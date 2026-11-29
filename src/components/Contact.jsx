import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  GitBranch,
  Link,
  Send,
  Code2,
  Trophy,
} from "lucide-react";

const contactLinks = [
  {
    title: "GitHub",
    icon: GitBranch,
    link: "https://github.com/zaidzs2024",
  },

  {
    title: "LinkedIn",
    icon: Link,
    link: "https://www.linkedin.com/in/zaid-z-s-2652a62a6/",
  },

  {
    title: "LeetCode",
    icon: Code2,
    link: "https://leetcode.com/",
  },

  {
    title: "HackerRank",
    icon: Trophy,
    link: "https://www.hackerrank.com/profile/zaidzs_2024",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="relative py-32">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >

        <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-4">
          Contact
        </p>

        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
          Let’s Build Something
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Amazing
          </span>
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed">
          Open to internships, collaborations, AI engineering roles,
          and innovative projects involving intelligent systems
          and scalable applications.
        </p>

      </motion.div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-2 gap-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >

          {/* CONTACT CARD */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl">

            <h3 className="text-3xl font-bold text-white mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              {/* EMAIL */}
              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <Mail className="text-cyan-400" />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <a
                    href="mailto:zaidshah.2023@gmail.com"
                    className="text-white text-lg hover:text-cyan-400 transition"
                  >
                    zaidshah.2023@gmail.com
                  </a>
                </div>

              </div>

              {/* PHONE */}
              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <Phone className="text-cyan-400" />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Phone
                  </p>

                  <p className="text-white text-lg">
                    +91 97XXXXXXXX
                  </p>
                </div>

              </div>

              {/* LOCATION */}
              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <MapPin className="text-cyan-400" />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <p className="text-white text-lg">
                    Bengaluru, India
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* SOCIAL LINKS */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8">

            <h3 className="text-2xl font-bold text-white mb-8">
              Connect With Me
            </h3>

            <div className="grid grid-cols-2 gap-4">

              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all"
                  >

                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-all">
                      <Icon className="text-cyan-300" size={22} />
                    </div>

                    <span className="text-gray-300 group-hover:text-white transition">
                      {item.title}
                    </span>

                  </a>
                );
              })}

            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl"
        >

          <h3 className="text-3xl font-bold text-white mb-8">
            Send a Message
          </h3>

          <form className="space-y-6">

            {/* NAME */}
            <div>
              <label className="block text-gray-300 mb-2">
                Name
              </label>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/40"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-gray-300 mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/40"
              />
            </div>

            {/* SUBJECT */}
            <div>
              <label className="block text-gray-300 mb-2">
                Subject
              </label>

              <input
                type="text"
                placeholder="Project Collaboration"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/40"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label className="block text-gray-300 mb-2">
                Message
              </label>

              <textarea
                rows={6}
                placeholder="Write your message here..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/40 resize-none"
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="group w-full flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-4 text-white font-semibold shadow-2xl shadow-cyan-500/20 hover:scale-[1.02] transition-all"
            >

              Send Message

              <Send
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />

            </button>

          </form>

        </motion.div>

      </div>

    </section>
  );
};

export default Contact;
