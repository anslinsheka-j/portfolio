import React from 'react';
import { 
  ArrowRight, 
  Image as ImageIcon, 
  Cpu, 
  CheckCircle, 
  Database, 
  HeartPulse, 
  UserCheck, 
  FileText, 
  Sparkles, 
  Shield, 
  Stethoscope,
  Clock,
  Layers
} from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-medical-grid"
    >
      {/* Background ambient lighting glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Call-to-Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Introductory Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span className="w-2 h-2 rounded-full bg-primary -ml-4" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">
                FULL STACK DEVELOPMENT PROJECT
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy tracking-tight leading-[1.15]">
              Health Coach <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-primary via-blue-600 to-secondary bg-clip-text text-transparent">
                Application System
              </span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-lg sm:text-xl font-medium text-slate-700 leading-snug">
              Connecting Health Coach Applications with an Efficient Digital Management System.
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-textmuted max-w-2xl leading-relaxed">
              A full-stack web application developed using <strong className="text-navy font-semibold">React.js</strong>, <strong className="text-navy font-semibold">Spring Boot</strong>, and <strong className="text-navy font-semibold">MySQL</strong> to simplify health coach application submission and provide seamless access to registered coach information.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#overview"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white text-base font-semibold shadow-glow-primary hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#screenshots"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-navy text-base font-semibold shadow-soft hover:bg-slate-50 hover:border-slate-300 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <ImageIcon className="w-4 h-4 text-primary" />
                <span>View Screenshots</span>
              </a>

              <a
                href="#architecture"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-secondary/10 border border-secondary/30 text-secondary-700 text-base font-semibold hover:bg-secondary/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Cpu className="w-4 h-4 text-secondary" />
                <span>Explore Architecture</span>
              </a>
            </div>

            {/* Tech Badges */}
            <div className="pt-4 border-t border-slate-200/80">
              <span className="text-xs font-semibold text-textmuted uppercase tracking-wider block mb-2.5">
                Core Implemented Stack
              </span>
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-cyan-500" />
                  React.js 18 (Client)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Spring Boot 3 (REST API)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Java 17 (Enterprise)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  MySQL 8 (Relational DB)
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Conceptual Healthcare Management Dashboard Illustration */}
          <div className="lg:col-span-5 relative">
            
            {/* Conceptual Mockup Card */}
            <div className="relative rounded-2xl bg-white p-5 sm:p-6 shadow-soft-lg border border-slate-200/90 hover:shadow-xl transition-shadow duration-300">
              
              {/* Top Banner Notice */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-mono text-slate-400">system-overview.tsx</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Conceptual UI Illustration
                </span>
              </div>

              {/* Sub-header metric preview */}
              <div className="grid grid-cols-2 gap-3 my-4">
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100">
                  <div className="flex items-center gap-2 text-primary">
                    <UserCheck className="w-4 h-4" />
                    <span className="text-xs font-medium">Registered Coaches</span>
                  </div>
                  <div className="text-2xl font-bold text-navy mt-1">Live DB</div>
                  <span className="text-[11px] text-textmuted">Synced via MySQL</span>
                </div>

                <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-100">
                  <div className="flex items-center gap-2 text-secondary">
                    <HeartPulse className="w-4 h-4" />
                    <span className="text-xs font-medium">API Health</span>
                  </div>
                  <div className="text-2xl font-bold text-navy mt-1">200 OK</div>
                  <span className="text-[11px] text-textmuted">Spring Boot Port 8080</span>
                </div>
              </div>

              {/* Mini Application Form Wireframe Preview */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-navy">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    ApplyForm.jsx (Port 8081)
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium">POST /addCoach</span>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400">Name:</span>
                    <span className="font-medium text-slate-700">Sample Coach</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400">Specialization:</span>
                    <span className="font-semibold text-secondary">Nutrition & Wellness</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-slate-400">Experience:</span>
                    <span className="font-medium text-slate-700">3 Years</span>
                  </div>
                </div>

                <div className="pt-1">
                  <div className="w-full py-1.5 rounded-lg bg-primary text-white text-center text-xs font-semibold shadow-sm">
                    Submit Application (HTTP 200)
                  </div>
                </div>
              </div>

              {/* Coach Table Preview Card */}
              <div className="mt-4 p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-secondary" />
                    health_coach (MySQL Table)
                  </span>
                  <span className="text-[10px] text-slate-400">GET /getAllCoaches</span>
                </div>
                
                <div className="text-[11px] space-y-1">
                  <div className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="font-mono text-slate-500">#1</span>
                    <span className="font-medium text-slate-800">Sarah Jenkins</span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px]">Fitness</span>
                    <span className="text-slate-500">4 yrs</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="font-mono text-slate-500">#2</span>
                    <span className="font-medium text-slate-800">Michael Davis</span>
                    <span className="px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px]">Nutrition</span>
                    <span className="text-slate-500">6 yrs</span>
                  </div>
                </div>
              </div>

              {/* Floating Healthcare Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-soft-lg border border-slate-200 flex items-center gap-2.5 animate-bounce-slow">
                <div className="w-9 h-9 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-navy">Certified Healthcare</div>
                  <div className="text-[10px] text-textmuted">Application Pipeline</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
