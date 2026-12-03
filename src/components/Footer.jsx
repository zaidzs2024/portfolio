import {
  GitBranch,
  Link,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: GitBranch,
      href: "https://github.com/zaidzs2024",
    },

    {
      icon: Link,
      href: "https://www.linkedin.com/in/zaid-z-s-2652a62a6/",
    },

    {
      icon: Mail,
      href: "mailto:zaidshah.2023@gmail.com",
    },
  ];

  return (
    <footer className="relative mt-32 border-t border-white/10 bg-[#030712]/80 backdrop-blur-2xl overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[300px] bg-cyan-500/10 blur-[120px] -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-20">

        {/* TOP */}
        <div className="grid lg:grid-cols-3 gap-14">

          {/* BRANDING */}
          <div>

            <a
              href="#home"
              className="inline-flex items-center text-4xl font-black mb-6"
            >

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                ZAID
              </span>

              <span className="text-white">
                .
              </span>

            </a>

            <p className="text-gray-400 leading-relaxed max-w-md mb-8">
              Building intelligent systems and scalable AI-powered
              applications using modern technologies,
              LLMs, and backend engineering.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-4">

              {socialLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all"
                  >

                    <Icon
                      size={20}
                      className="text-gray-300 group-hover:text-cyan-300 transition"
                    />

                  </a>
                );
              })}

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="text-2xl font-bold text-white mb-8">
              Navigation
            </h3>

            <div className="space-y-4">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex items-center gap-2 text-gray-400 hover:text-cyan-300 transition-all"
                >

                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />

                  {link.name}

                </a>
              ))}

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-2xl font-bold text-white mb-8">
              Let’s Connect
            </h3>

            <div className="space-y-5">

              <div>
                <p className="text-gray-500 text-sm mb-1">
                  Email
                </p>

                <a
                  href="mailto:zaidshah.2023@gmail.com"
                  className="text-gray-300 hover:text-cyan-300 transition"
                >
                  zaidshah.2023@gmail.com
                </a>
              </div>

              <div>
                <p className="text-gray-500 text-sm mb-1">
                  Phone
                </p>

                <p className="text-gray-300">
                  +91 97XXXXXXXX
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm mb-1">
                  Location
                </p>

                <p className="text-gray-300">
                  Bengaluru, India
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-500 text-sm">
            © {currentYear} ZAID Z S. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm text-center">
            Built with React, Tailwind CSS, Framer Motion & AI-driven design.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
