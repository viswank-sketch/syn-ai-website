import React from 'react';
import { motion } from 'framer-motion';

const DashboardPreview = () => {
  return (
    <section id="platform" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Command <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink">Center</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A beautiful, intuitive interface for managing your neural networks and monitoring real-time data streams.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl glass-card border border-white/10 p-2 md:p-4 neon-shadow-purple mx-auto max-w-5xl"
        >
          {/* Top Bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Left Sidebar */}
            <div className="col-span-1 space-y-4">
              <div className="bg-dark-bg/60 rounded-xl p-4 border border-white/5">
                <div className="h-4 w-24 bg-white/10 rounded mb-4 animate-pulse" />
                <div className="space-y-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-8 bg-white/5 rounded w-full" />
                  ))}
                </div>
              </div>
              <div className="bg-dark-bg/60 rounded-xl p-4 border border-white/5 h-32 flex flex-col justify-end relative overflow-hidden">
                <div className="absolute top-4 left-4 text-xs text-gray-500">System Load</div>
                <div className="flex items-end gap-1 h-16">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-full bg-neon-blue/50 rounded-t"
                      animate={{ height: ['20%', '80%', '40%', '90%', '30%'][Math.floor(Math.random() * 5)] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Main Area */}
            <div className="col-span-1 md:col-span-2 bg-dark-bg/60 rounded-xl border border-white/5 p-4 md:p-8 min-h-[400px] relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-purple/10 via-transparent to-transparent pointer-events-none" />
              
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Neural Core Status</h3>
                  <p className="text-sm text-neon-blue">Optimized running state</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs border border-green-500/30 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  ONLINE
                </div>
              </div>

              {/* Mock Graph */}
              <div className="h-48 relative border-b border-l border-white/10 mt-8 flex items-end px-2 pb-2">
                <svg className="w-full h-full absolute bottom-0 left-0" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <motion.path
                    d="M0 100 Q 20 80, 40 90 T 80 40 T 100 20 L 100 100 Z"
                    fill="url(#grad)"
                    className="opacity-50"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.5 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="var(--color-neon-purple)" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="var(--color-neon-purple)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M0 100 Q 20 80, 40 90 T 80 40 T 100 20"
                    fill="none"
                    stroke="var(--color-neon-purple)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
