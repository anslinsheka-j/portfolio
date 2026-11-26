import React from 'react';
import { 
  User, 
  GraduationCap, 
  Building2, 
  Mail, 
  ExternalLink, 
  Code2, 
  MapPin, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { developerInfo } from '../data/projectData';

export default function Developer() {
  return (
    <section id="developer" className="py-20 bg-slatebg relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <User className="w-3.5 h-3.5 text-primary" />
            <span>Engineering Credits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Project Developer
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            The software engineer behind the Health Coach Application System.
          </p>
        </div>

        {/* Minimal Developer Profile Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-soft-lg relative overflow-hidden">
          
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
            
            {/* Avatar / Monogram */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-heading font-extrabold text-3xl shadow-glow-primary shrink-0">
              AS
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left space-y-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-50 text-primary text-xs font-semibold mb-1 border border-blue-100">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Student Developer</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-navy">
                  {developerInfo.name}
                </h3>
                <p className="text-sm font-semibold text-secondary mt-0.5">
                  {developerInfo.department}
                </p>
              </div>

              {/* Institution */}
              <div className="flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm text-slate-600">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{developerInfo.institution}</span>
              </div>

              {/* Bio summary */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                {developerInfo.bio}
              </p>

              {/* Social / Contact Links */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Profile</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={developerInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-blue-200" />
                </a>

                <a
                  href={`mailto:${developerInfo.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 hover:text-navy transition-colors border border-slate-200"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  <span>{developerInfo.email}</span>
                </a>
              </div>

            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center sm:text-left text-xs text-slate-400 font-mono">
            {developerInfo.academicContext}
          </div>

        </div>

      </div>
    </section>
  );
}
