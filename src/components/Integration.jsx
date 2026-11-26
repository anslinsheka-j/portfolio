import React, { useState } from 'react';
import { 
  Network, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  RefreshCw, 
  Send, 
  Database, 
  Monitor, 
  Server, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  FileJson
} from 'lucide-react';

export default function Integration() {
  const [activeTab, setActiveTab] = useState('cors');

  return (
    <section className="py-20 bg-slatebg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-secondary text-xs font-semibold mb-3 border border-teal-200/60">
            <span>Inter-Tier Communication</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Frontend-Backend Integration
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Orchestrating cross-port HTTP traffic and CORS security between React and Spring Boot.
          </p>
        </div>

        {/* Development Ports Banner */}
        <div className="max-w-4xl mx-auto mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold">
                <Monitor className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase">Client Application</span>
                <div className="text-base font-bold text-navy">React.js Frontend</div>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono font-bold text-primary px-3 py-1 rounded-lg bg-blue-50 border border-blue-200">
                Port 8081
              </span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase">Server REST API</span>
                <div className="text-base font-bold text-navy">Spring Boot Backend</div>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono font-bold text-emerald-700 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200">
                Port 8080
              </span>
            </div>
          </div>
        </div>

        {/* Deep Dive Cards */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card 1: Cross-Origin Resource Sharing (CORS) */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-soft space-y-4">
            <div className="flex items-center gap-2.5 text-navy font-heading font-bold text-lg">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <span>CORS Policy & Configuration</span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Because browsers enforce the <strong>Same-Origin Policy (SOP)</strong>, web requests from <code>http://localhost:8081</code> to <code>http://localhost:8080</code> are blocked by default due to mismatched port numbers.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-navy block">Resolution in Spring Boot:</span>
              <ul className="space-y-1.5 text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Configured <code>WebMvcConfigurer</code> bean in <code>WebConfig.java</code>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Whitelisted <code>http://localhost:8081</code> in <code>allowedOrigins()</code>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Enabled <code>GET, POST, OPTIONS</code> with <code>allowCredentials(true)</code>.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: Asynchronous Network Lifecycle */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-soft space-y-4">
            <div className="flex items-center gap-2.5 text-navy font-heading font-bold text-lg">
              <RefreshCw className="w-6 h-6 text-secondary" />
              <span>HTTP Request-Response Lifecycle</span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              The React client relies on standard <code>fetch()</code> APIs with JSON serialization, utilizing promises and async/await syntax to guarantee non-blocking UI behavior.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-navy block">Data Serialization Protocol:</span>
              <ul className="space-y-1.5 text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Payloads encoded via <code>JSON.stringify()</code> on outbound POSTs.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Spring Boot Jackson maps JSON into <code>HealthCoach</code> POJO.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Responses parsed using <code>response.json()</code> in React state hooks.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
