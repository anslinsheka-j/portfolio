import React from 'react';
import { 
  Target, 
  AlertTriangle, 
  Lightbulb, 
  Server, 
  Layers, 
  Monitor, 
  Database, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';
import { projectOverview } from '../data/projectData';

export default function Overview() {
  return (
    <section id="overview" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <span>Executive Summary</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Project Overview
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Understanding the purpose and functionality of the system.
          </p>
        </div>

        {/* Three Core Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Project Objective */}
          <div className="rounded-2xl p-7 bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:shadow-soft transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-primary tracking-wider uppercase block mb-1">
                Foundational Goal
              </span>
              <h3 className="text-xl font-heading font-bold text-navy mb-3">
                Project Objective
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {projectOverview.objective}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs text-textmuted font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Full lifecycle application handling</span>
            </div>
          </div>

          {/* Card 2: Problem Statement */}
          <div className="rounded-2xl p-7 bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-soft transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-amber-700 tracking-wider uppercase block mb-1">
                The Challenge
              </span>
              <h3 className="text-xl font-heading font-bold text-navy mb-3">
                Problem Statement
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {projectOverview.problemStatement}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs text-textmuted font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Eliminates manual application bottlenecks</span>
            </div>
          </div>

          {/* Card 3: Proposed Solution */}
          <div className="rounded-2xl p-7 bg-slate-50 border border-slate-200/80 hover:border-teal-300 hover:shadow-soft transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Lightbulb className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-secondary tracking-wider uppercase block mb-1">
                Technical Strategy
              </span>
              <h3 className="text-xl font-heading font-bold text-navy mb-3">
                Proposed Solution
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {projectOverview.proposedSolution}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs text-textmuted font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Modular 3-tier client-server structure</span>
            </div>
          </div>

        </div>

        {/* Project Information Panel */}
        <div className="rounded-2xl bg-gradient-to-r from-navy via-slate-900 to-navy text-white p-8 shadow-soft-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-700/60">
            
            <div className="pt-4 md:pt-0 md:pr-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Project Category
              </span>
              <h4 className="text-lg font-bold text-white mt-1">
                Full Stack Web App
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">Academic Engineering</p>
            </div>

            <div className="pt-4 md:pt-0 md:px-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Frontend Tier
              </span>
              <h4 className="text-lg font-bold text-cyan-400 mt-1">
                React.js (SPA)
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">Runs on Port 8081</p>
            </div>

            <div className="pt-4 md:pt-0 md:px-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Backend API
              </span>
              <h4 className="text-lg font-bold text-teal-400 mt-1">
                Spring Boot (REST)
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">Runs on Port 8080</p>
            </div>

            <div className="pt-4 md:pt-0 md:px-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Database Engine
              </span>
              <h4 className="text-lg font-bold text-amber-400 mt-1">
                MySQL 8.x
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">JPA / Hibernate ORM</p>
            </div>

            <div className="pt-4 md:pt-0 md:pl-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                System Model
              </span>
              <h4 className="text-lg font-bold text-blue-400 mt-1">
                Client-Server
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">Decoupled REST Protocol</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
