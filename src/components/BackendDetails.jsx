import React, { useState } from 'react';
import { 
  Server, 
  Layers, 
  Copy, 
  Check, 
  FolderTree, 
  ShieldCheck, 
  Database, 
  CheckCircle2,
  Cpu,
  Key
} from 'lucide-react';
import { codeSnippets } from '../data/projectData';

export default function BackendDetails() {
  const [activeTab, setActiveTab] = useState('entity');
  const [copied, setCopied] = useState(false);

  const tabs = [
    { key: 'entity', name: 'HealthCoach.java (Entity)', desc: 'JPA entity mapping' },
    { key: 'controller', name: 'HealthCoachController.java', desc: 'REST endpoints & @CrossOrigin' },
    { key: 'webConfig', name: 'WebConfig.java (CORS)', desc: 'WebMvcConfigurer setup' },
  ];

  const getCode = () => {
    if (activeTab === 'entity') return codeSnippets.healthCoachEntity;
    if (activeTab === 'controller') return codeSnippets.controller;
    return codeSnippets.webConfig;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-slatebg relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3 border border-emerald-200/60">
            <span>Server Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Backend Development
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Implementing robust RESTful APIs using Spring Boot, Spring Data JPA, and Hibernate.
          </p>
        </div>

        {/* Layer Responsibilities & Package Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left: Layered Responsibilities (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-heading font-bold text-navy mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              <span>Layered Enterprise Architecture</span>
            </h3>

            <div className="space-y-3">
              
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  C
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy">Controller Layer (HealthCoachController)</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Exposes RESTful endpoints (<code>POST /addCoach</code> and <code>GET /getAllCoaches</code>), handles request mapping, serializes Java models into JSON, and enforces CORS policies.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  S
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy">Service Layer (HealthCoachService)</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Encapsulates the core business logic, validation rules, and transactional boundaries, decoupling the HTTP controller from data persistence operations.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  R
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy">Repository Layer (HealthCoachRepository)</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Extends <code>JpaRepository&lt;HealthCoach, Integer&gt;</code>, offering built-in persistence methods (<code>save</code>, <code>findAll</code>) without writing repetitive SQL queries.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  E
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy">Entity Layer (HealthCoach)</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Annotated with <code>@Entity</code> and <code>@Table(name="health_coach")</code>. Maps Java fields (id, name, specialization, certification, experience, phoneNumber) to relational database columns.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  W
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy">Configuration Layer (WebConfig)</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Implements <code>WebMvcConfigurer</code> to configure Cross-Origin Resource Sharing (CORS), granting safe API access to the React frontend running on port <code>8081</code>.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Package Structure Tree (5 cols) */}
          <div className="lg:col-span-5 bg-navy rounded-2xl p-6 text-white shadow-soft">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-emerald-400" />
                Backend Package Structure
              </span>
              <span className="text-[11px] text-emerald-400 font-mono">Maven • Spring Boot 3</span>
            </div>

            {/* Tree */}
            <div className="py-6 font-mono text-xs space-y-2">
              <div className="text-emerald-300 font-bold">com.examly.springapp</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 text-slate-300">├── SpringappApplication.java</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 text-slate-300">├── controller/</div>
              <div className="pl-8 text-emerald-400 font-semibold">└── HealthCoachController.java</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 text-slate-300">├── service/</div>
              <div className="pl-8 text-blue-400 font-semibold">└── HealthCoachService.java</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 text-slate-300">├── repository/</div>
              <div className="pl-8 text-indigo-400 font-semibold">└── HealthCoachRepository.java</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 text-slate-300">├── entity/</div>
              <div className="pl-8 text-amber-400 font-semibold">└── HealthCoach.java</div>
              <div className="pl-4 text-slate-400">│</div>
              <div className="pl-4 text-slate-300">└── configuration/</div>
              <div className="pl-8 text-purple-400 font-semibold">└── WebConfig.java</div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
              Standard Maven directory layout under <code>src/main/java</code> configured for production packaging.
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
                      ? 'bg-emerald-600 text-white'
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
