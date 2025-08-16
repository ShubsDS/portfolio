// Removed framer-motion to eliminate initial loading animations
import { Github, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-8 text-center bg-primary text-white">
      <div className="max-w-4xl mx-auto">
        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-6">
          <a
            href="https://github.com/shubhrangshu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/shubhrangshu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Divider */}
        <div className="w-24 h-px bg-white/20 mx-auto mb-6"></div>

        {/* Copyright */}
        <div className="space-y-2">
          <p className="text-white/80 text-sm">
            © {currentYear} Shubhrangshu Debsarkar. All rights reserved.
          </p>
          <p className="text-white/60 text-xs flex items-center justify-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-400" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 