import React from 'react';
import { 
  Database, 
  Key, 
  Table, 
  Layers, 
  CheckCircle2, 
  Server, 
  ShieldCheck, 
  Binary,
  Cpu
} from 'lucide-react';
import { databaseSchema } from '../data/projectData';

export default function DatabaseDesign() {
  return (
    <section id="database" className="py-20 bg-slatebg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <span>Persistence Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Database Design
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted">
            Organizing and storing health coach information in MySQL via Spring Data JPA.
          </p>
        </div>

        {/* Database ER & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left: Entity Table Representation (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-soft">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-100 gap-2 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-primary flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-navy">
                    Table: {databaseSchema.tableName}
                  </h3>
                  <span className="text-xs text-textmuted">MySQL 8.x Relational Engine</span>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
                Engine: InnoDB (UTF-8)
              </span>
            </div>

            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-mono text-[11px] uppercase">
                    <th className="pb-3 font-semibold">Column</th>
                    <th className="pb-3 font-semibold">Data Type</th>
                    <th className="pb-3 font-semibold">Key</th>
                    <th className="pb-3 font-semibold">Extra</th>
                    <th className="pb-3 font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {databaseSchema.columns.map((col) => (
                    <tr key={col.name} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 font-bold text-navy flex items-center gap-1.5">
                        {col.key === 'PK' && <Key className="w-3.5 h-3.5 text-amber-500" />}
                        <span>{col.name}</span>
                      </td>
                      <td className="py-3 text-primary font-semibold">{col.type}</td>
                      <td className="py-3">
                        {col.key === 'PK' ? (
                          <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                            PRIMARY
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="py-3 text-slate-500 text-xs">{col.extra}</td>
                      <td className="py-3 font-sans text-xs text-slate-600">{col.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
              * The table is automatically mapped through Hibernate DDL (<code>update</code> mode) defined in <code>application.properties</code>.
            </div>
          </div>

          {/* Right: ORM & JPA Insights (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft space-y-4">
              <h4 className="text-base font-heading font-bold text-navy flex items-center gap-2">
                <Layers className="w-4 h-4 text-secondary" />
                <span>Object-Relational Mapping (ORM)</span>
              </h4>

              <div className="space-y-3">
                {databaseSchema.ormDetails.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-xs font-bold text-navy block mb-1">
                      {item.title}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ER Entity Box */}
            <div className="bg-navy rounded-2xl p-6 text-white shadow-soft">
              <div className="flex items-center justify-between pb-3 border-b border-slate-700 text-xs font-mono text-cyan-400">
                <span>ENTITY SCHEMA</span>
                <span>com.examly.springapp.entity</span>
              </div>
              <div className="py-4 space-y-1.5 font-mono text-xs">
                <div className="text-teal-400 font-bold">@Entity: HealthCoach</div>
                <div className="text-slate-300 pl-4">├── [PK] int id</div>
                <div className="text-slate-300 pl-4">├── String name</div>
                <div className="text-slate-300 pl-4">├── String specialization</div>
                <div className="text-slate-300 pl-4">├── String certification</div>
                <div className="text-slate-300 pl-4">├── int experience</div>
                <div className="text-slate-300 pl-4">└── String phoneNumber</div>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                Guarantees ACID transactional compliance across all write operations.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
