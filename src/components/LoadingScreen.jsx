import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 4;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#030712]"
    >

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="absolute bottom-20 right-20 w-72 h-72 rounded-full bg-purple-500/20 blur-[120px]" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center">

        {/* LOGO */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-10"
        >

          <div className="relative w-32 h-32 flex items-center justify-center">

            {/* OUTER RING */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 8,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-cyan-500/20"
            />

            {/* MIDDLE RING */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                repeat: Infinity,
                duration: 6,
                ease: "linear",
              }}
              className="absolute inset-3 rounded-full border border-purple-500/20"
            />

            {/* INNER CORE */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-2xl shadow-cyan-500/30">

              <span className="text-3xl font-black text-white">
                Z
              </span>

            </div>

          </div>

        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.6,
          }}
          className="text-4xl md:text-5xl font-black mb-4"
        >

          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            ZAID
          </span>

          <span className="text-white">
            .
          </span>

        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.4,
          }}
          className="text-gray-400 mb-10 tracking-widest uppercase text-sm"
        >

          Initializing AI Portfolio System...

        </motion.p>

        {/* PROGRESS BAR */}
        <div className="w-[280px] h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              ease: "easeOut",
            }}
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
          />

        </div>

        {/* PERCENTAGE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-cyan-300 text-sm font-medium"
        >

          {progress}% Loaded

        </motion.p>

        {/* TERMINAL TEXT */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 text-left text-sm text-gray-400 font-mono w-[320px]">

          <p>{">"} Booting AI Modules...</p>

          <p>{">"} Loading Neural Interface...</p>

          <p>{">"} Initializing Projects...</p>

          <p className="text-cyan-300">
            {">"} Portfolio Ready
          </p>

        </div>

      </div>

    </motion.div>
  );
};

export default LoadingScreen;