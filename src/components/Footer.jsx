import React from 'react';
import { Cpu } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-dark-bg pt-16 pb-8 relative z-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[200px] bg-neon-blue/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="text-neon-blue w-6 h-6" />
              <span className="text-xl font-bold tracking-wider text-white">
                SYN<span className="text-neon-blue">AI</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Architecting the future through advanced neural networks and quantum computing interfaces. We build the tools for tomorrow's creators.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-neon-blue transition-colors">Neural Engine</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">Quantum Compute</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-neon-purple transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-neon-purple transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-neon-purple transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-neon-purple transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-neon-pink transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-neon-pink transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-neon-pink transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SynAI Corporation. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-gray-500 text-sm">
            <span>System Status: <span className="text-green-400">Operational</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
