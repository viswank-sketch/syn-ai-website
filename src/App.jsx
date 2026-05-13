import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import { Cpu } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-dark-bg flex items-center justify-center flex-col"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Cpu className="text-neon-blue w-16 h-16" />
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="h-1 bg-neon-purple mt-8 rounded-full shadow-[0_0_10px_#bc13fe]"
            />
            <p className="mt-4 text-neon-blue text-sm tracking-[0.2em] animate-pulse">
              INITIALIZING NEURAL CORE...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-grid font-sans selection:bg-neon-purple/30 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <DashboardPreview />
          <Stats />
          <Pricing />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
