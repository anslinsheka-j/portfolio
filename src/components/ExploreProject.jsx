import React from 'react';
import { 
  FolderGit2, 
  BookOpen, 
  ExternalLink, 
  Code2, 
  Mail, 
  FileCode, 
  AlertCircle,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Github } from './SocialIcons';
import { developerInfo } from '../data/projectData';

export default function ExploreProject() {
  const resources = [
    {
      title: "Frontend Source Code",
      type: "React.js Application",
      description: "Complete single-page client architecture containing Home, NavBar, ApplyForm, and DisplayHealthCoach components with CSS styling.",
      actionText: "Inspect Repository",
      url: developerInfo.github,
      status: "Verified On Profile",
      icon: Code2
    },
    {
      title: "Backend Source Code",
      type: "Spring Boot Microservice",
      description: "Layered Spring Boot application containing Controller, Service, Repository, Entity, and WebMvcConfigurer CORS configuration.",
      actionText: "Inspect Repository",
      url: developerInfo.github,
      status: "Verified On Profile",
      icon: Layers
    },
    {
      title: "GitHub Developer Profile",
      type: "Git Version Control",
      description: "Official GitHub account of Anslin Sheka J featuring academic repositories, open-source commits, and technical projects.",
      actionText: "Visit GitHub Profile",
      url: developerInfo.github,
      status: "Direct Link",
      icon: Github
    },
    {
      title: "Software Specifications (SRS)",
      type: "Project Documentation",
      description: "Comprehensive 24-page SRS document detailing functional requirements, logical MySQL database constraints, and user classes.",
      actionText: "Review Architecture",
      url: "#architecture",
      status: "Documentation",
      icon: BookOpen
    }
  ];

  return (
    <section id="explore" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Artifacts & Codebase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Explore the Project
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Access source repositories, software documentation, and engineering artifacts.
          </p>
        </div>

        {/* Transparent Repository Notice */}
        <div className="max-w-4xl mx-auto mb-12 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <strong>Repository Accessibility Note:</strong> Direct source code repositories are linked to developer Anslin Sheka J's official GitHub profile (<a href={developerInfo.github} target="_blank" rel="noopener noreferrer" className="text-primary font-bold underline">github.com/anslinsheka-j</a>). If an academic repository is currently private or being graded by evaluators, please reach out directly for authorized access.
          </div>
        </div>

        {/* 4 Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {resources.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-soft hover:shadow-soft-lg hover:border-primary/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                      {item.status}
                    </span>
                  </div>

                  <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider block mb-1">
                    {item.type}
                  </span>
                  
                  <h3 className="text-base font-heading font-bold text-navy mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80">
                  <a
                    href={item.url}
                    target={item.url.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-primary group-hover:text-primary-dark"
                  >
                    <span>{item.actionText}</span>
                    {item.url.startsWith('http') ? (
                      <ExternalLink className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Action Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={developerInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-soft"
          >
            <Github className="w-4 h-4" />
            <span>View Source Code on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          <a
            href="#technology"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 text-navy text-sm font-semibold hover:bg-slate-50 transition-colors shadow-soft"
          >
            <BookOpen className="w-4 h-4 text-primary" />
            <span>View Architecture & Code</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors shadow-glow-primary"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Developer</span>
          </a>
        </div>

      </div>
    </section>
  );
}
