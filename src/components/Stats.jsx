import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "10M+", label: "Operations / Sec" },
  { value: "<1ms", label: "Global Latency" },
  { value: "100%", label: "Encrypted Data" },
];

const Stats = () => {
  return (
    <section className="py-20 relative z-10 border-y border-white/10 bg-dark-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-white mb-2">
                {stat.value}
              </h4>
              <p className="text-gray-400 text-sm tracking-widest uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
