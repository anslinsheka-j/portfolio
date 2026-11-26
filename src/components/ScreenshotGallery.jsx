import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Maximize2, 
  UploadCloud, 
  Info, 
  CheckCircle2, 
  ArrowRight,
  Filter,
  Layers,
  Sparkles
} from 'lucide-react';
import { screenshotsData } from '../data/screenshots';
import LightboxModal from './LightboxModal';
import BlueprintRenderer from './BlueprintRenderer';

export default function ScreenshotGallery() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Track images that failed to load
  const [failedImages, setFailedImages] = useState({});

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const categories = ['ALL', 'Home Page', 'Navigation Bar', 'Health Coach Application Form', 'Form Validation', 'Application Submission', 'Display Health Coach Details', 'Backend API Testing', 'Database Records'];

  const filteredItems = selectedCategory === 'ALL'
    ? screenshotsData
    : screenshotsData.filter(item => item.category === selectedCategory);

  const openLightbox = (index) => {
    // Find index in master screenshotsData
    const masterIndex = screenshotsData.findIndex(item => item.id === filteredItems[index].id);
    setLightboxIndex(masterIndex !== -1 ? masterIndex : 0);
    setLightboxOpen(true);
  };

  return (
    <section id="screenshots" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Visual Gallery & Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Application Screenshots
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Explore the user interface, form validation states, database persistence, and API testing.
          </p>
        </div>

        {/* Informational Guidance Banner */}
        <div className="max-w-5xl mx-auto mb-12 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-teal-50/80 border border-blue-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy">
                Screenshot Organization & Fallback System
              </h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Screenshots are configured to load from <code className="bg-white px-1.5 py-0.5 rounded border border-blue-200 font-mono text-primary font-semibold">public/screenshots/</code>. In their absence, pixel-accurate engineering wireframe blueprints are rendered automatically.
              </p>
            </div>
          </div>
          <a
            href="#developer"
            className="text-xs font-semibold text-primary hover:text-primary-dark whitespace-nowrap self-end sm:self-auto"
          >
            Guide for Evaluators →
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-soft scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => {
            const hasError = failedImages[item.id];

            return (
              <div
                key={item.id}
                onClick={() => openLightbox(idx)}
                className="group cursor-pointer rounded-2xl bg-slate-50 border border-slate-200/90 shadow-soft hover:shadow-soft-lg hover:border-primary/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
              >
                {/* Media Container */}
                <div className="relative p-3 bg-white border-b border-slate-100 overflow-hidden">
                  
                  {!hasError ? (
                    <div className="relative overflow-hidden rounded-xl h-48 bg-slate-100 flex items-center justify-center">
                      <img
                        src={item.src}
                        alt={item.title}
                        onError={() => handleImageError(item.id)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3 py-1.5 rounded-lg bg-white/95 text-navy text-xs font-bold shadow-md flex items-center gap-1.5">
                          <Maximize2 className="w-3.5 h-3.5 text-primary" />
                          Enlarge
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden group-hover:ring-2 group-hover:ring-primary/30 transition-all">
                      <BlueprintRenderer 
                        blueprintType={item.blueprintType} 
                        filename={item.filename} 
                      />
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-navy/80 text-white text-[10px] font-mono backdrop-blur-sm">
                        Wireframe Fallback
                      </div>
                    </div>
                  )}

                </div>

                {/* Card Description */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {item.filename}
                      </span>
                    </div>

                    <h3 className="text-base font-heading font-bold text-navy group-hover:text-primary transition-colors mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-primary">
                    <span>View Inspection</span>
                    <Maximize2 className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={screenshotsData}
        currentIndex={lightboxIndex}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % screenshotsData.length)}
        onPrev={() => setLightboxIndex((prev) => (prev - 1 + screenshotsData.length) % screenshotsData.length)}
      />
    </section>
  );
}
