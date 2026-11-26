import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  FolderTree, 
  Layers, 
  ExternalLink, 
  Navigation, 
  Layout, 
  FileCode, 
  FileSpreadsheet,
  CheckCircle2
} from 'lucide-react';
import { codeSnippets } from '../data/projectData';

export default function FrontendDetails() {
  const [activeTab, setActiveTab] = useState('applyForm');
  const [copied, setCopied] = useState(false);

  const tabs = [
    { key: 'applyForm', name: 'ApplyForm.jsx', desc: 'Form state, validation & POST' },
    { key: 'displayCoach', name: 'DisplayHealthCoach.jsx', desc: 'GET data fetching & table' },
    { key: 'app', name: 'App.jsx & Routes', desc: 'React Router v6 routing' },
  ];

  const appCode = `// App.jsx - Main Application Routing Structure
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './components/Home';
import ApplyForm from './components/ApplyForm';
import DisplayHealthCoach from './components/DisplayHealthCoach';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="app-container">
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apply" element={<ApplyForm />} />
            <Route path="/getAllCoaches" element={<DisplayHealthCoach />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;`;

  const getCode = () => {
    if (activeTab === 'applyForm') return codeSnippets.applyForm;
    if (activeTab === 'displayCoach') return codeSnippets.displayCoach;
    return appCode;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="technology" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-semibold mb-3 border border-cyan-200/60">
            <span>Client Implementation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Frontend Development
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Building the user interface with React.js and client-side routing.
          </p>
        </div>

        {/* Component Overview & Hierarchy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left: Component Breakdown (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-heading font-bold text-navy mb-4 flex items-center gap-2">
              <Layout className="w-5 h-5 text-primary" />
              <span>Frontend Components & Routing</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-primary">Home.jsx</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono">/</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Welcoming interface with introductory copy and action link routing prospective health coaches directly to apply.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-secondary">NavBar.jsx</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-mono">Global</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Persistent navigation bar providing seamless client-side page transitions via React Router without page reloads.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-emerald-600">ApplyForm.jsx</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">/apply</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Controlled form collecting Name, Specialization, Certification, Experience, and Phone with client validation and POST dispatch.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-indigo-600">DisplayHealthCoach.jsx</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-mono">/getAllCoaches</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Asynchronous GET request executor rendering registered health coach records into a responsive data table.
                </p>
              </div>

            </div>

            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <strong>Asynchronous Client-Server Integration:</strong> The React frontend runs locally on port <code>8081</code>, using modern native <code>fetch()</code> with <code>application/json</code> payloads and error handling.
              </div>
            </div>
          </div>

          {/* Right: Component Hierarchy Tree (5 cols) */}
          <div className="lg:col-span-5 bg-navy rounded-2xl p-6 text-white shadow-soft">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-cyan-400" />
                Component Hierarchy
              </span>
              <span className="text-[11px] text-cyan-400 font-mono">React 18</span>
            </div>

            {/* Tree representation */}
            <div className="py-6 font-mono text-xs space-y-2">
              <div className="text-cyan-300 font-bold">App.jsx</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 flex items-center gap-2 text-slate-200">
                <span>├──</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-teal-300 font-semibold">NavBar.jsx</span>
                <span className="text-[10px] text-slate-400">(Always Mounted)</span>
              </div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 flex items-center gap-2 text-slate-200">
                <span>└──</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-blue-300 font-semibold">&lt;Routes&gt;</span>
              </div>
              <div className="pl-12 text-slate-500">├── &lt;Route path="/" element=&#123;&lt;Home /&gt;&#125; /&gt;</div>
              <div className="pl-12 text-slate-500">├── &lt;Route path="/apply" element=&#123;&lt;ApplyForm /&gt;&#125; /&gt;</div>
              <div className="pl-12 text-slate-500">└── &lt;Route path="/getAllCoaches" element=&#123;&lt;DisplayHealthCoach /&gt;&#125; /&gt;</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 flex items-center gap-2 text-slate-200">
                <span>└──</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Footer.jsx</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
              React Router <code>v6</code> manages single-page client transitions without full browser refreshes.
            </div>
          </div>

        </div>

        {/* Code Snippet Viewer */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-soft-lg overflow-hidden">
          
          {/* Header & Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-950 px-4 py-3 border-b border-slate-800 gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    activeTab === tab.key
                      ? 'bg-primary text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800 text-slate-200 text-xs hover:bg-slate-700 transition-colors self-end sm:self-auto"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Code Box */}
          <div className="p-4 sm:p-6 overflow-x-auto max-h-[420px] overflow-y-auto">
            <pre className="text-xs sm:text-sm font-mono text-slate-200 leading-relaxed">
              <code>{getCode()}</code>
            </pre>
          </div>

        </div>

      </div>
    </section>
  );
}
