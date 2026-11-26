import React, { useState } from 'react';
import { 
  CheckCircle, 
  ChevronRight, 
  Sparkles, 
  ArrowDown, 
  Terminal, 
  Monitor, 
  Server, 
  Database,
  User,
  FileText,
  Send,
  Eye
} from 'lucide-react';
import { systemWorkflow } from '../data/projectData';

export default function Workflow() {
  const [selectedStep, setSelectedStep] = useState(1);

  return (
    <section id="workflow" className="py-20 bg-slatebg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-secondary text-xs font-semibold mb-3 border border-teal-200/60">
            <span>Execution Lifecycle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            How the System Works
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            An interactive 8-step end-to-end workflow from application entry to database persistence.
          </p>
        </div>

        {/* Step Progress Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {systemWorkflow.map((item) => (
            <button
              key={item.step}
              onClick={() => setSelectedStep(item.step)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                selectedStep === item.step
                  ? 'bg-primary text-white shadow-soft scale-105'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{item.badge}</span>
              <span className="hidden md:inline">: {item.title}</span>
            </button>
          ))}
        </div>

        {/* Interactive Active Step Spotlight Card */}
        {(() => {
          const current = systemWorkflow.find(s => s.step === selectedStep) || systemWorkflow[0];
          return (
            <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-soft-lg mb-16 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-base shadow-sm">
                    {current.step}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                      {current.tier} • {current.actor}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-navy">
                      {current.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button 
                    disabled={selectedStep === 1}
                    onClick={() => setSelectedStep(prev => Math.max(1, prev - 1))}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button 
                    disabled={selectedStep === 8}
                    onClick={() => setSelectedStep(prev => Math.min(8, prev + 1))}
                    className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold shadow-sm hover:bg-primary-dark disabled:opacity-40"
                  >
                    Next Step
                  </button>
                </div>
              </div>

              <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed">
                {current.description}
              </p>
            </div>
          );
        })()}

        {/* 8-Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {systemWorkflow.map((item) => (
            <div
              key={item.step}
              onClick={() => setSelectedStep(item.step)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 relative group flex flex-col justify-between ${
                selectedStep === item.step
                  ? 'bg-blue-50/70 border-primary shadow-soft ring-2 ring-primary/20'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-soft'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                    selectedStep === item.step ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.badge}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    {item.tier}
                  </span>
                </div>

                <h4 className="text-base font-heading font-bold text-navy mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-textmuted">
                <span className="font-medium text-secondary">{item.actor}</span>
                <span className="group-hover:translate-x-1 transition-transform text-primary font-bold">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
