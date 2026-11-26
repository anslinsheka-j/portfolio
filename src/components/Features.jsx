import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  ShieldCheck, 
  Network, 
  Database, 
  Users, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Tag
} from 'lucide-react';
import { coreFeatures } from '../data/projectData';

const iconMap = {
  LayoutDashboard,
  ClipboardCheck,
  ShieldCheck,
  Network,
  Database,
  Users,
  Layers,
  CheckCircle2
};

export default function Features() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const categories = ['ALL', 'UI / UX', 'Form Processing', 'Validation', 'Networking', 'Persistence', 'Architecture', 'Quality Assurance'];

  const filteredFeatures = activeFilter === 'ALL' 
    ? coreFeatures 
    : coreFeatures.filter(f => f.tag === activeFilter);

  return (
    <section id="features" className="py-20 bg-slatebg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-secondary text-xs font-semibold mb-3 border border-teal-200/60">
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Key Features
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Core functionalities implemented in the Health Coach Application System.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-navy text-white shadow-soft scale-105'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFeatures.map((feature) => {
            const IconComponent = iconMap[feature.icon] || CheckCircle2;

            return (
              <div
                key={feature.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft hover:shadow-soft-lg hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                      {feature.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {feature.shortDesc}
                  </p>
                </div>

                {/* Footer Details */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-slate-500 font-medium">
                    {feature.component}
                  </span>
                  <span className="text-secondary font-semibold">
                    {feature.route}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
