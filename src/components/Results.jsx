import React from 'react';
import { 
  Trophy, 
  CheckCircle2, 
  Sparkles, 
  Monitor, 
  Server, 
  Database, 
  Network, 
  Layers, 
  ArrowUpRight 
} from 'lucide-react';

export default function Results() {
  const achievements = [
    {
      title: "User-Friendly Application Interface",
      metric: "100% Responsive UI",
      desc: "Delivered an intuitive, single-page client interface with React Router, ensuring instant component mounting and responsive navigation.",
      icon: Monitor,
      color: "blue"
    },
    {
      title: "Structured Health Coach Data Collection",
      metric: "5 Core Data Attributes",
      desc: "Streamlined registration collecting Name, Specialization, Certification, Experience, and Phone with comprehensive client-side validation.",
      icon: CheckCircle2,
      color: "emerald"
    },
    {
      title: "Decoupled REST API Communication",
      metric: "Standard HTTP Protocol",
      desc: "Established a robust JSON API layer between React and Spring Boot using standard POST and GET verbs with CORS preflight support.",
      icon: Network,
      color: "cyan"
    },
    {
      title: "Relational MySQL Persistence",
      metric: "ACID Compliant Storage",
      desc: "Mapped data through Spring Data JPA and Hibernate, generating relational tables with primary key auto-incrementation.",
      icon: Database,
      color: "amber"
    },
    {
      title: "Instant Roster Retrieval & Display",
      metric: "Dynamic Data Binding",
      desc: "Implemented live asynchronous querying to fetch and render all submitted health coach applications in a formatted table.",
      icon: Layers,
      color: "purple"
    },
    {
      title: "Layered Backend Architecture",
      metric: "Enterprise Clean Code",
      desc: "Structured the Spring Boot server into clean Controller, Service, and Repository tiers, adhering to enterprise separation of concerns.",
      icon: Server,
      color: "teal"
    }
  ];

  return (
    <section className="py-20 bg-slatebg relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <Trophy className="w-3.5 h-3.5 text-primary" />
            <span>Academic & Technical Outcomes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Project Results
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted leading-relaxed">
            The Health Coach Application System successfully demonstrates the integration of a React frontend, Spring Boot backend, and MySQL database to support health coach application submission and information retrieval.
          </p>
        </div>

        {/* 6 Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {achievements.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-soft hover:shadow-soft-lg hover:border-primary/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-secondary">
                  <span>Demonstrated Competency</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Metric Callout */}
        <div className="p-8 rounded-2xl bg-navy text-white shadow-soft-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
              Final System Assessment
            </span>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Complete Full-Stack Application Delivery
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              From user experience and client validation to enterprise Spring Boot microservices and MySQL persistence, the system fulfills all foundational academic requirements.
            </p>
          </div>
          <a
            href="#developer"
            className="px-6 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors shadow-glow-primary whitespace-nowrap self-stretch md:self-auto text-center"
          >
            Review Developer Profile
          </a>
        </div>

      </div>
    </section>
  );
}
