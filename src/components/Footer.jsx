import { Activity, Mail, Heart, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { developerInfo } from '../data/projectData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Summary (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-glow-primary">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white block leading-tight">
                  Health Coach Application System
                </span>
                <span className="text-xs font-semibold text-secondary tracking-wider uppercase block">
                  Academic Project Showcase
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              A full-stack web application developed using React.js, Spring Boot, and MySQL to simplify health coach application submission and information retrieval.
            </p>

            <div className="pt-2 text-xs text-slate-400">
              <span className="text-slate-500 block">Developed by:</span>
              <strong className="text-white text-sm">{developerInfo.name}</strong> • {developerInfo.department}
            </div>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
              <a href="#overview" className="hover:text-cyan-300 transition-colors py-1">Overview</a>
              <a href="#features" className="hover:text-cyan-300 transition-colors py-1">Features</a>
              <a href="#architecture" className="hover:text-cyan-300 transition-colors py-1">Architecture</a>
              <a href="#technology" className="hover:text-cyan-300 transition-colors py-1">Technology</a>
              <a href="#screenshots" className="hover:text-cyan-300 transition-colors py-1">Screenshots</a>
              <a href="#testing" className="hover:text-cyan-300 transition-colors py-1">Testing</a>
              <a href="#developer" className="hover:text-cyan-300 transition-colors py-1">Developer</a>
              <a href="#contact" className="hover:text-cyan-300 transition-colors py-1">Contact</a>
            </div>
          </div>

          {/* Connect & Top Button (3 cols) */}
          <div className="lg:col-span-3 space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">
                Social & Profiles
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={developerInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${developerInfo.email}`}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © 2026 Health Coach Application System. Project Showcase Website.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with precision for Academic Evaluation</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
