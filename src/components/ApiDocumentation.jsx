import React, { useState } from 'react';
import { 
  Network, 
  Copy, 
  Check, 
  Send, 
  Download, 
  AlertCircle, 
  ShieldCheck, 
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { restEndpoints } from '../data/projectData';

export default function ApiDocumentation() {
  const [copiedEndpoint, setCopiedEndpoint] = useState(null);
  const [copiedJson, setCopiedJson] = useState(null);

  const handleCopyEndpoint = (url, index) => {
    navigator.clipboard.writeText(url);
    setCopiedEndpoint(index);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const handleCopyJson = (jsonObj, index) => {
    navigator.clipboard.writeText(JSON.stringify(jsonObj, null, 2));
    setCopiedJson(index);
    setTimeout(() => setCopiedJson(null), 2000);
  };

  return (
    <section id="api" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <span>REST API Contracts</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            REST API Integration
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            The actual project RESTful endpoints exposed by the Spring Boot server for application management.
          </p>
        </div>

        {/* Accuracy Notice */}
        <div className="max-w-4xl mx-auto mb-12 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <strong>Verified Technical Endpoints:</strong> These two endpoints represent the exact REST contracts implemented in the project. No simulated or fictitious endpoints are documented.
          </div>
        </div>

        {/* API Endpoint Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {restEndpoints.map((ep, idx) => {
            const isPost = ep.method === 'POST';

            return (
              <div 
                key={ep.path}
                className="rounded-2xl border border-slate-200 bg-white shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden"
              >
                {/* Header bar */}
                <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold font-mono ${
                      isPost 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : 'bg-emerald-600 text-white shadow-sm'
                    }`}>
                      {ep.method}
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold text-navy">
                      {ep.path}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500 bg-white px-2.5 py-1 rounded border border-slate-200 truncate max-w-xs">
                      {ep.fullUrl}
                    </span>
                    <button
                      onClick={() => handleCopyEndpoint(ep.fullUrl, idx)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-navy hover:bg-slate-100 transition-colors shadow-sm shrink-0"
                      title="Copy URL"
                    >
                      {copiedEndpoint === idx ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 space-y-5">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                      Purpose
                    </span>
                    <p className="text-sm text-slate-700">
                      {ep.purpose}
                    </p>
                  </div>

                  {/* Headers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Request Headers
                      </span>
                      <div className="font-mono text-xs text-slate-700">
                        {Object.entries(ep.requestHeaders).map(([k, v]) => (
                          <div key={k}>{k}: {v}</div>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Expected Status
                      </span>
                      <div className="font-mono text-xs text-emerald-700 font-semibold">
                        {ep.responseSuccess.status}
                      </div>
                    </div>
                  </div>

                  {/* Request Body if POST */}
                  {ep.requestBody && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Sample Request Payload (JSON)
                        </span>
                        <button
                          onClick={() => handleCopyJson(ep.requestBody, idx)}
                          className="inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline"
                        >
                          {copiedJson === idx ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">Copied Payload</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy JSON</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="rounded-xl bg-slate-900 p-4 font-mono text-xs text-cyan-300 overflow-x-auto shadow-inner">
                        <pre><code>{JSON.stringify(ep.requestBody, null, 2)}</code></pre>
                      </div>
                    </div>
                  )}

                  {/* Response Body Sample */}
                  <div>
                    <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
                      Sample Response Body (JSON)
                    </span>
                    <div className="rounded-xl bg-slate-900 p-4 font-mono text-xs text-emerald-300 overflow-x-auto shadow-inner max-h-56">
                      <pre><code>{JSON.stringify(ep.responseSuccess.body, null, 2)}</code></pre>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
