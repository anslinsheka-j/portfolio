import React, { useState } from 'react';
import { 
  Monitor, 
  Server, 
  Database, 
  ArrowDown, 
  ArrowUp, 
  ArrowRight, 
  Layers, 
  Cpu, 
  RefreshCw, 
  Send, 
  Download, 
  CheckCircle2,
  FileCode2,
  Globe
} from 'lucide-react';

export default function Architecture() {
  const [activeFlow, setActiveFlow] = useState('SUBMIT'); // 'SUBMIT' (POST) or 'RETRIEVE' (GET)

  return (
    <section id="architecture" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <span>System Design</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            System Architecture
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Understanding how the frontend, backend, and database communicate.
          </p>
        </div>

        {/* Flow Selector Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              onClick={() => setActiveFlow('SUBMIT')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeFlow === 'SUBMIT'
                  ? 'bg-primary text-white shadow-soft'
                  : 'text-slate-600 hover:text-navy'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Flow 1: Application Submission (POST /addCoach)</span>
            </button>
            <button
              onClick={() => setActiveFlow('RETRIEVE')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeFlow === 'RETRIEVE'
                  ? 'bg-secondary text-white shadow-soft'
                  : 'text-slate-600 hover:text-navy'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>Flow 2: Health Coach Retrieval (GET /getAllCoaches)</span>
            </button>
          </div>
        </div>

        {/* Architecture Diagram Visualization */}
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* LAYER 1: FRONTEND TIER */}
          <div className={`rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
            activeFlow === 'SUBMIT' 
              ? 'bg-blue-50/50 border-blue-300 shadow-soft-lg' 
              : 'bg-white border-slate-200 shadow-soft'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200/70 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500 text-white flex items-center justify-center shadow-md">
                  <Monitor className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider">Layer 1</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 font-mono font-medium">Port 8081</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-navy">
                    Frontend Tier: React.js Application
                  </h3>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm self-start sm:self-auto">
                http://localhost:8081
              </div>
            </div>

            {/* Components Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <div className="text-xs font-semibold text-slate-400 uppercase">Component</div>
                <div className="text-sm font-bold text-navy mt-1">NavBar.jsx</div>
                <p className="text-[11px] text-textmuted mt-0.5">Top brand & route links</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <div className="text-xs font-semibold text-slate-400 uppercase">Component</div>
                <div className="text-sm font-bold text-navy mt-1">Home.jsx</div>
                <p className="text-[11px] text-textmuted mt-0.5">Landing & CTA banner</p>
              </div>

              <div className={`p-3.5 rounded-xl border transition-colors shadow-sm ${
                activeFlow === 'SUBMIT' 
                  ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-200' 
                  : 'bg-white border-slate-200/90'
              }`}>
                <div className="text-xs font-semibold text-primary uppercase">Active Form</div>
                <div className="text-sm font-bold text-navy mt-1">ApplyForm.jsx</div>
                <p className="text-[11px] text-textmuted mt-0.5">Inputs, validation & POST</p>
              </div>

              <div className={`p-3.5 rounded-xl border transition-colors shadow-sm ${
                activeFlow === 'RETRIEVE' 
                  ? 'bg-teal-50 border-teal-400 ring-2 ring-teal-200' 
                  : 'bg-white border-slate-200/90'
              }`}>
                <div className="text-xs font-semibold text-secondary uppercase">Active Table</div>
                <div className="text-sm font-bold text-navy mt-1">DisplayHealthCoach.jsx</div>
                <p className="text-[11px] text-textmuted mt-0.5">GET query & records table</p>
              </div>
            </div>
          </div>

          {/* CONNECTOR 1: HTTP REQUEST / RESPONSE FLOW */}
          <div className="flex flex-col items-center justify-center py-1">
            <div className="relative flex flex-col items-center">
              
              {/* Animated Network Pipe */}
              <div className="px-6 py-3 rounded-2xl bg-slate-900 text-white shadow-soft flex items-center gap-3 border border-slate-700">
                {activeFlow === 'SUBMIT' ? (
                  <>
                    <Send className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-xs font-mono font-semibold text-cyan-300">
                      HTTP POST /addCoach
                    </span>
                    <span className="text-[11px] text-slate-400">
                      [JSON Payload: name, spec, cert, exp, phone]
                    </span>
                    <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 text-teal-400 animate-spin" />
                    <span className="text-xs font-mono font-semibold text-teal-300">
                      HTTP GET /getAllCoaches
                    </span>
                    <span className="text-[11px] text-slate-400">
                      [Returns JSON Array of Coaches]
                    </span>
                    <ArrowUp className="w-4 h-4 text-teal-400 animate-bounce" />
                  </>
                )}
              </div>

              <div className="text-[11px] text-slate-500 font-medium mt-1.5 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-secondary" />
                <span>CORS Allowed Origin: http://localhost:8081</span>
              </div>
            </div>
          </div>

          {/* LAYER 2: BACKEND REST API TIER */}
          <div className={`rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
            activeFlow === 'SUBMIT' || activeFlow === 'RETRIEVE'
              ? 'bg-slate-50/80 border-slate-300 shadow-soft-lg'
              : 'bg-white border-slate-200'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200/70 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                  <Server className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Layer 2</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-medium">Port 8080</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-navy">
                    Backend Tier: Spring Boot REST API
                  </h3>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm self-start sm:self-auto">
                com.examly.springapp
              </div>
            </div>

            {/* Spring Boot Layered Architecture Pipeline */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-6">
              
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">1. Controller</div>
                <div className="text-xs font-bold text-navy mt-1">HealthCoachController</div>
                <p className="text-[11px] text-textmuted mt-0.5">Maps HTTP requests & CORS</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">2. Service Layer</div>
                <div className="text-xs font-bold text-navy mt-1">HealthCoachService</div>
                <p className="text-[11px] text-textmuted mt-0.5">Application business logic</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">3. Repository Layer</div>
                <div className="text-xs font-bold text-navy mt-1">HealthCoachRepository</div>
                <p className="text-[11px] text-textmuted mt-0.5">Extends JpaRepository</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">4. Entity Model</div>
                <div className="text-xs font-bold text-navy mt-1">HealthCoach.java</div>
                <p className="text-[11px] text-textmuted mt-0.5">@Entity mapped to table</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold text-purple-600 uppercase tracking-wider">5. Configuration</div>
                <div className="text-xs font-bold text-navy mt-1">WebConfig.java</div>
                <p className="text-[11px] text-textmuted mt-0.5">WebMvcConfigurer (CORS)</p>
              </div>

            </div>
          </div>

          {/* CONNECTOR 2: JPA / HIBERNATE ORM BRIDGE */}
          <div className="flex flex-col items-center justify-center py-1">
            <div className="px-5 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-mono flex items-center gap-3 border border-slate-700 shadow-sm">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Spring Data JPA / Hibernate ORM (JDBC Driver)</span>
              {activeFlow === 'SUBMIT' ? (
                <span className="text-emerald-400 font-semibold">[INSERT INTO health_coach ...]</span>
              ) : (
                <span className="text-cyan-400 font-semibold">[SELECT * FROM health_coach]</span>
              )}
            </div>
          </div>

          {/* LAYER 3: DATABASE TIER */}
          <div className="rounded-2xl p-6 sm:p-8 bg-blue-50/30 border border-slate-200/90 shadow-soft">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200/70 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center shadow-md">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Layer 3</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono font-medium">Port 3306</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-navy">
                    Database Tier: MySQL Relational Database
                  </h3>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm self-start sm:self-auto">
                Table: health_coach
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200 overflow-x-auto">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Stored Schema: health_coach
              </div>
              <div className="font-mono text-xs text-slate-700 flex flex-wrap gap-3">
                <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200"><strong>id</strong>: INT (PK, AI)</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200"><strong>name</strong>: VARCHAR</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200"><strong>specialization</strong>: VARCHAR</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200"><strong>certification</strong>: VARCHAR</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200"><strong>experience</strong>: INT</span>
                <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200"><strong>phoneNumber</strong>: VARCHAR</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
