import React, { useEffect, useState } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Info, 
  CheckCircle2, 
  UploadCloud,
  FileCode2,
  FolderOpen
} from 'lucide-react';
import BlueprintRenderer from './BlueprintRenderer';

export default function LightboxModal({
  isOpen,
  onClose,
  items,
  currentIndex,
  onNext,
  onPrev
}) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imageError, setImageError] = useState(false);

  const currentItem = items[currentIndex];

  useEffect(() => {
    setImageError(false);
    setZoomLevel(1);
  }, [currentIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !currentItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200">
      
      {/* Container Card */}
      <div 
        className="bg-white rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-700/50 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              {currentItem.category} • Screenshot {currentIndex + 1} of {items.length}
            </span>
            <h3 className="text-lg font-heading font-bold text-white">
              {currentItem.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoomLevel(prev => (prev === 1 ? 1.4 : 1))}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="Toggle Zoom"
            >
              {zoomLevel === 1 ? <ZoomIn className="w-5 h-5" /> : <ZoomOut className="w-5 h-5" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Area (Image Preview + Details Split) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          
          {/* Left/Main: Screenshot or Blueprint Preview (7 or 8 cols) */}
          <div className="lg:col-span-8 p-6 flex flex-col justify-center items-center bg-slate-50 relative min-h-[340px] sm:min-h-[420px] overflow-hidden">
            
            {/* Prev / Next Floating Arrows */}
            <button
              onClick={onPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 shadow-soft text-navy hover:bg-white hover:scale-110 transition-all z-10"
              title="Previous Screenshot"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={onNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 shadow-soft text-navy hover:bg-white hover:scale-110 transition-all z-10"
              title="Next Screenshot"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Display Actual Image or Blueprint Fallback */}
            <div 
              className="w-full flex justify-center transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              {!imageError ? (
                <img
                  src={currentItem.src}
                  alt={currentItem.title}
                  onError={() => setImageError(true)}
                  className="max-h-[380px] w-auto rounded-xl object-contain shadow-soft border border-slate-200"
                />
              ) : (
                <div className="w-full max-w-lg">
                  <BlueprintRenderer 
                    blueprintType={currentItem.blueprintType} 
                    filename={currentItem.filename} 
                  />
                  <div className="mt-3 p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2.5 text-xs text-amber-800">
                    <UploadCloud className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Placeholder Preview:</strong> Add your real screenshot file <code className="bg-amber-100 px-1 py-0.5 rounded font-bold font-mono">{currentItem.filename}</code> into <code className="bg-amber-100 px-1 py-0.5 rounded font-bold font-mono">public/screenshots/</code> to automatically replace this technical blueprint.
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right: Technical Explanation & Highlights (4 cols) */}
          <div className="lg:col-span-4 p-6 bg-white space-y-5">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Overview & Context
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                {currentItem.description}
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Key Interface Elements
              </span>
              <ul className="space-y-2 text-xs text-slate-600">
                {currentItem.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Implementation Details
              </span>
              <p className="text-xs font-mono text-primary bg-blue-50 p-2.5 rounded-lg border border-blue-100">
                {currentItem.technicalContext}
              </p>
            </div>

            <div className="pt-2">
              <span className="text-[11px] text-slate-400 block mb-1">Target Screenshot Asset:</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-mono text-xs">
                <FolderOpen className="w-3.5 h-3.5 text-slate-500" />
                public/screenshots/{currentItem.filename}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
