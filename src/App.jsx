import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="bg-[#030712] min-h-screen overflow-x-hidden text-white">

      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Contact />

      </main>

      <Footer />

    </div>
  );
}

export default App;