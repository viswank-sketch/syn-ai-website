import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: "Developer",
    price: "Free",
    features: ["100K API requests / month", "Standard neural models", "Community support", "1GB Holographic storage"],
    buttonText: "Start Building",
    isPopular: false
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/mo",
    features: ["Unlimited API requests", "Custom quantum models", "24/7 dedicated support", "Unlimited storage", "SLA guarantee"],
    buttonText: "Upgrade to Pro",
    isPopular: true
  },
  {
    name: "Singularity",
    price: "Custom",
    features: ["Full source code access", "On-premise deployment", "Dedicated engineering team", "Custom hardware integration"],
    buttonText: "Contact Sales",
    isPopular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Scale with <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">Intelligence</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose the computational tier that fits your needs. Upgrade anytime seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card rounded-3xl p-8 relative ${tier.isPopular ? 'border-neon-purple/50 shadow-[0_0_30px_rgba(188,19,254,0.2)]' : 'border-white/10'}`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-neon-blue to-neon-purple text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider">
                  MOST POPULAR
                </div>
              )}
              
              <h3 className="text-2xl font-semibold mb-2">{tier.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{tier.price}</span>
                {tier.period && <span className="text-gray-400">{tier.period}</span>}
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <Check className={`w-5 h-5 ${tier.isPopular ? 'text-neon-purple' : 'text-neon-blue'}`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-bold transition-all ${
                tier.isPopular 
                  ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:opacity-90 neon-shadow-purple' 
                  : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}>
                {tier.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
