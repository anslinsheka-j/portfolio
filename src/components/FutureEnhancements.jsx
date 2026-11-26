import React from 'react';
import { 
  ShieldAlert, 
  Search, 
  Calendar, 
  UserCheck, 
  Sliders, 
  BellRing, 
  CloudUpload, 
  Sparkles, 
  Clock, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { futureEnhancements } from '../data/futureFeatures';

const iconMap = {
  ShieldAlert,
  Search,
  Calendar,
  UserCheck,
  Sliders,
  BellRing,
  CloudUpload
};

export default function FutureEnhancements() {
  return (
    <section className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold mb-3 border border-amber-200">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Project Roadmap & Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Future Enhancements
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Strategic improvements planned for future iterations. These items represent upcoming milestones beyond the baseline academic implementation.
          </p>
        </div>

        {/* Informational Scope Boundary Alert */}
        <div className="max-w-4xl mx-auto mb-12 p-4 rounded-xl bg-amber-50/70 border border-amber-200/90 text-xs text-amber-900 flex items-start gap-3 shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Architectural Scope Notice:</strong> To ensure complete academic honesty, the items in this section are designated as <strong>Planned Future Work</strong>. They are not represented as currently active features in the baseline v1.0 codebase.
          </div>
        </div>

        {/* Planned Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {futureEnhancements.map((feat) => {
            const IconComponent = iconMap[feat.icon] || Sparkles;

            return (
              <div
                key={feat.id}
                className="rounded-2xl p-6 bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-soft transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100/70 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                        {feat.timeline}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                        {feat.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-amber-800 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {feat.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {feat.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs text-amber-700 font-semibold">
                  <span>Planned Architecture</span>
                  <span className="font-mono text-[11px]">Milestone {feat.id}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
