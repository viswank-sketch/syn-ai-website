import React from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b-0 py-4 px-6 md:px-12 flex items-center justify-between"
    >
      <div className="flex items-center gap-2 cursor-pointer">
        <Cpu className="text-neon-blue w-8 h-8 animate-pulse" />
        <span className="text-2xl font-bold tracking-wider text-white">
          SYN<span className="text-neon-blue neon-text-blue">AI</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
        <a href="#features" className="hover:text-neon-blue transition-colors">Features</a>
        <a href="#platform" className="hover:text-neon-purple transition-colors">Platform</a>
        <a href="#pricing" className="hover:text-neon-pink transition-colors">Pricing</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden md:block text-gray-300 hover:text-white transition-colors">
          Login
        </button>
        <button className="px-5 py-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold hover:opacity-90 transition-opacity neon-shadow-blue">
          Get Early Access
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
