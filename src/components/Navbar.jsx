import { useEffect, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  Moon,
  Sun,
  Download,
} from "lucide-react";

const Navbar = ({ darkMode, setDarkMode }) => {

  const [isScrolled, setIsScrolled] = useState(false);

  const [active, setActive] = useState("home");

  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {

    const handleScroll = () => {

      setIsScrolled(window.scrollY > 30);

      const sections = navItems.map((item) =>
        document.getElementById(item.id)
      );

      sections.forEach((section) => {

        if (!section) return;

        const top = section.offsetTop - 120;

        const height = section.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActive(section.id);
        }

      });
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? darkMode
              ? "bg-[#030712]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl"
              : "bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-lg"
            : "bg-transparent"
        }`}
      >

        <div className="max-w-7xl mx-auto px-6 md:px-10">

          <div className="flex items-center justify-between h-20">

            {/* LOGO */}
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-black tracking-tight"
            >

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                ZAID
              </span>

              <span className={darkMode ? "text-white" : "text-black"}>
                .
              </span>

            </motion.a>

            {/* DESKTOP */}
            <div className="hidden md:flex items-center gap-8">

              {navItems.map((item) => (

                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative text-sm font-medium transition-all duration-300 ${
                    active === item.id
                      ? "text-cyan-400"
                      : darkMode
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-700 hover:text-black"
                  }`}
                >

                  {item.name}

                  {active === item.id && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-cyan-400 rounded-full"
                    />
                  )}

                </a>

              ))}

              {/* RESUME */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/ZAID_Z_S_CV.pdf"
                target="_blank"
                className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
              >

                Resume

                <Download size={16} />

              </motion.a>

              {/* THEME */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition ${
                  darkMode
                    ? "border border-white/10 bg-white/5 hover:bg-white/10"
                    : "border border-gray-300 bg-white hover:bg-gray-100"
                }`}
              >

                {darkMode ? (
                  <Sun size={18} className="text-yellow-400" />
                ) : (
                  <Moon size={18} className="text-gray-800" />
                )}

              </button>

            </div>

            {/* MOBILE */}
            <div className="md:hidden flex items-center gap-4">

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition ${
                  darkMode
                    ? "border border-white/10 bg-white/5"
                    : "border border-gray-300 bg-white"
                }`}
              >

                {darkMode ? (
                  <Sun size={18} className="text-yellow-400" />
                ) : (
                  <Moon size={18} className="text-gray-800" />
                )}

              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={darkMode ? "text-white" : "text-black"}
              >

                {mobileOpen ? <X /> : <Menu />}

              </button>

            </div>

          </div>

        </div>

      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {mobileOpen && (

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-20 left-4 right-4 z-40 md:hidden rounded-3xl p-6 shadow-2xl ${
              darkMode
                ? "border border-white/10 bg-[#0b1120]/95 backdrop-blur-2xl"
                : "border border-gray-200 bg-white/95 backdrop-blur-2xl"
            }`}
          >

            <div className="flex flex-col gap-5">

              {navItems.map((item) => (

                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`text-lg transition ${
                    darkMode
                      ? "text-gray-300 hover:text-cyan-400"
                      : "text-gray-700 hover:text-cyan-500"
                  }`}
                >

                  {item.name}

                </a>

              ))}

              <a
                href="/ZAID_Z_S_CV.pdf"
                target="_blank"
                className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-3 font-semibold text-white"
              >

                Download Resume

                <Download size={18} />

              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
};

export default Navbar;