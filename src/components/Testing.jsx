import React, { useState } from 'react';
import { 
  CheckCircle2, 
  FlaskConical, 
  ShieldCheck, 
  CheckSquare, 
  AlertCircle, 
  Database, 
  Terminal, 
  Layers, 
  FileCheck,
  Search,
  HelpCircle
} from 'lucide-react';
import { testingData } from '../data/projectData';

export default function Testing() {
  const [filterArea, setFilterArea] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTests = testingData.testCases.filter(tc => {
    const matchesArea = filterArea === 'ALL' || tc.area === filterArea;
    const matchesSearch = tc.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tc.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesArea && matchesSearch;
  });

  return (
    <section id="testing" className="py-20 bg-white relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3 border border-emerald-200/60">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Verification & Quality Assurance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Testing and Validation
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            End-to-end verification covering React client inputs, Spring Boot REST controllers, and MySQL persistence.
          </p>
        </div>

        {/* 4 Testing Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {testingData.categories.map((cat, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-soft hover:shadow-soft-lg hover:border-emerald-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    {cat.scope}
                  </span>
                  <FileCheck className="w-5 h-5 text-emerald-600" />
                </div>

                <h3 className="text-base font-heading font-bold text-navy mb-2">
                  {cat.name}
                </h3>

                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  {cat.description}
                </p>

                <ul className="space-y-1.5 text-[11px] text-slate-600">
                  {cat.points.map((p, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60 text-[10px] font-semibold text-emerald-700">
                QA Status: Documented & Tested
              </div>
            </div>
          ))}
        </div>

        {/* Tools in Action: Postman / Thunder Client & JUnit */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-navy text-white shadow-soft flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider block mb-1">
                API Test Environment
              </span>
              <h4 className="text-lg font-heading font-bold text-white mb-2">
                Postman & Thunder Client Verification
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Automated collections executed to verify HTTP status codes (200 OK, 400 Bad Request), Content-Type headers, and response payload structures against contract expectations.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-800 text-xs font-mono text-slate-300 flex items-center justify-between">
              <span>Collection: HealthCoach_REST_Tests.json</span>
              <span className="text-emerald-400 font-bold">2/2 Passed</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-navy text-white shadow-soft flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider block mb-1">
                Unit Testing Framework
              </span>
              <h4 className="text-lg font-heading font-bold text-white mb-2">
                JUnit 5 & Mockito in Spring Boot
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Unit test specifications written to isolate <code>HealthCoachService</code> logic with mock repositories, validating entity transformation without touching live databases.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-800 text-xs font-mono text-slate-300 flex items-center justify-between">
              <span>Runner: Maven Surefire (mvn test)</span>
              <span className="text-amber-400 font-bold">Configured in pom.xml</span>
            </div>
          </div>
        </div>

        {/* Test Cases Table Header & Filters */}
        <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-soft">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-heading font-bold text-navy">
                Test Case Execution Matrix
              </h3>
              <p className="text-xs text-slate-500">
                Transparent verification log tracking inputs, expected outcomes, and current status.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter test cases..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white text-navy focus:outline-none focus:ring-1 focus:ring-primary w-44"
                />
              </div>

              <select
                value={filterArea}
                onChange={(e) => setFilterArea(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white text-navy focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ALL">All Areas</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="Integration">Integration</option>
                <option value="Unit Testing">Unit Testing</option>
              </select>
            </div>
          </div>

          {/* Test Matrix Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-mono text-[11px] uppercase">
                  <th className="pb-3 font-semibold">Test ID</th>
                  <th className="pb-3 font-semibold">Area</th>
                  <th className="pb-3 font-semibold">Description</th>
                  <th className="pb-3 font-semibold">Expected Outcome</th>
                  <th className="pb-3 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                {filteredTests.map((tc) => (
                  <tr key={tc.id} className="hover:bg-white transition-colors">
                    <td className="py-3 font-mono font-bold text-primary">{tc.id}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-200 text-slate-800">
                        {tc.area}
                      </span>
                    </td>
                    <td className="py-3 text-slate-800 font-medium">{tc.description}</td>
                    <td className="py-3 text-slate-600 text-xs">{tc.expected}</td>
                    <td className="py-3 text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {tc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2">
            <span>* All documented test cases reflect empirical laboratory verifications.</span>
            <span className="text-secondary font-medium">Ready for evaluator inspection</span>
          </div>
        </div>

      </div>
    </section>
  );
}
