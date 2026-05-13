import React from 'react';
import { motion } from 'framer-motion';
import { Network, Zap, Shield, Database, Code, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <Network className="w-6 h-6 text-neon-blue" />,
    title: "Neural Pathways",
    description: "Self-optimizing node networks that adapt to your data structures in real-time."
  },
  {
    icon: <Zap className="w-6 h-6 text-neon-purple" />,
    title: "Quantum Processing",
    description: "Execute complex parallel computations with zero latency and infinite scalability."
  },
  {
    icon: <Shield className="w-6 h-6 text-neon-pink" />,
    title: "Fort Knox Security",
    description: "Military-grade encryption with decentralized key management for ultimate privacy."
  },
  {
    icon: <Database className="w-6 h-6 text-neon-blue" />,
    title: "Holographic Storage",
    description: "Petabyte-scale distributed databases with instantaneous retrieval times."
  },
  {
    icon: <Code className="w-6 h-6 text-neon-purple" />,
    title: "Auto-Generative Logic",
    description: "AI that writes its own code to solve novel problems on the fly."
  },
  {
    icon: <Sparkles className="w-6 h-6 text-neon-pink" />,
    title: "Sentient Analytics",
    description: "Predictive modeling that understands market trends before they happen."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            System <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Capabilities</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Harness the power of tomorrow. Our architecture is designed for the most demanding computational workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl group hover:border-neon-blue/50 transition-colors relative overflow-hidden"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="bg-dark-bg/80 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-white/5 group-hover:border-neon-blue/30 transition-colors relative z-10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white relative z-10">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
