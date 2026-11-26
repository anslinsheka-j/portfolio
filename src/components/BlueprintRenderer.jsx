import React from 'react';
import { 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Database, 
  Server, 
  Table, 
  HelpCircle,
  UploadCloud,
  Terminal,
  Navigation
} from 'lucide-react';

export default function BlueprintRenderer({ blueprintType, filename }) {
  switch (blueprintType) {
    case 'home':
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-4 flex flex-col justify-between border border-slate-200/90 font-sans">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-navy">Health Coach Application</span>
            <div className="flex gap-2 text-[10px] text-slate-500 font-medium">
              <span className="text-primary font-bold">Home</span>
              <span>Health Coach Details</span>
            </div>
          </div>
          <div className="my-auto text-center space-y-2 py-2">
            <h4 className="text-sm font-bold text-slate-800">Welcome to the Health Coach Application</h4>
            <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
              Join our community of skilled health coaches and help individuals improve their health and wellness!
            </p>
            <div className="inline-block px-4 py-1.5 rounded-lg bg-primary text-white text-[11px] font-semibold shadow-sm">
              Become a Health Coach
            </div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400 pt-2 border-t border-slate-200">
            <span>Component: Home.jsx</span>
            <span className="font-mono text-primary">Route: /</span>
          </div>
        </div>
      );

    case 'navbar':
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-4 flex flex-col justify-between border border-slate-200 font-sans">
          <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs font-bold text-navy">Health Coach Application</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="px-2 py-1 rounded bg-blue-50 text-primary font-bold">Home</span>
              <span className="text-slate-600">Health Coach Details</span>
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/70 text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-700">Navbar State Active Detection:</div>
            <div className="font-mono text-[10px] text-slate-500">
              location.pathname === '/' ? 'active' : ''
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Component: NavBar.jsx</span>
            <span className="font-mono text-secondary">Sticky Navigation</span>
          </div>
        </div>
      );

    case 'form':
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-3 flex flex-col justify-between border border-slate-200 font-sans text-xs">
          <div className="font-bold text-navy pb-1 border-b border-slate-200 flex justify-between">
            <span>Apply to Become a Health Coach</span>
            <span className="text-[10px] text-slate-400">ApplyForm.jsx</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="bg-white p-1 rounded border border-slate-200 text-slate-600 flex justify-between">
              <span className="text-slate-400">Name:</span>
              <span>Sample Coach</span>
            </div>
            <div className="bg-white p-1 rounded border border-slate-200 text-slate-600 flex justify-between">
              <span className="text-slate-400">Specialization:</span>
              <span>Nutrition & Fitness</span>
            </div>
            <div className="bg-white p-1 rounded border border-slate-200 text-slate-600 flex justify-between">
              <span className="text-slate-400">Certification:</span>
              <span>Certified Health Coach</span>
            </div>
            <div className="bg-white p-1 rounded border border-slate-200 text-slate-600 flex justify-between">
              <span className="text-slate-400">Experience:</span>
              <span>3 Years</span>
            </div>
          </div>
          <div className="py-1 rounded bg-primary text-white text-center font-bold text-[11px]">
            Submit Application
          </div>
        </div>
      );

    case 'validation':
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-3 flex flex-col justify-between border border-slate-200 font-sans text-xs">
          <div className="font-bold text-navy pb-1 border-b border-slate-200 flex justify-between items-center">
            <span>Form Validation Feedback</span>
            <span className="text-[10px] text-rose-600 font-semibold">Errors Triggered</span>
          </div>
          <div className="space-y-1.5 text-[11px]">
            <div className="bg-white p-1.5 rounded border border-rose-300">
              <span className="text-slate-400 block text-[10px]">Name:</span>
              <span className="text-rose-500 font-medium text-[10px]">Name is required</span>
            </div>
            <div className="bg-white p-1.5 rounded border border-rose-300">
              <span className="text-slate-400 block text-[10px]">Phone Number:</span>
              <span className="text-rose-500 font-medium text-[10px]">Invalid phone number format</span>
            </div>
          </div>
          <div className="p-1.5 bg-rose-50 rounded text-[10px] text-rose-700 border border-rose-200">
            Submission halted until all validation checks evaluate to true.
          </div>
        </div>
      );

    case 'submission':
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-4 flex flex-col justify-between border border-slate-200 font-sans text-xs">
          <div className="font-bold text-navy pb-1 border-b border-slate-200">
            Application Submission Lifecycle
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-1 my-auto">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
            <div className="text-xs font-bold text-emerald-800">
              Application submitted successfully!
            </div>
            <div className="text-[10px] text-emerald-600">
              Redirecting to /getAllCoaches in 1.2s...
            </div>
          </div>
          <div className="text-[10px] text-slate-400 flex justify-between">
            <span>Status: HTTP 200 OK</span>
            <span className="font-mono text-emerald-700">POST /addCoach</span>
          </div>
        </div>
      );

    case 'table':
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-3 flex flex-col justify-between border border-slate-200 font-sans text-xs">
          <div className="font-bold text-navy pb-1 border-b border-slate-200 flex justify-between">
            <span>Submitted Health Coach Applications</span>
            <span className="text-[10px] text-slate-400">DisplayHealthCoach.jsx</span>
          </div>
          <div className="bg-white rounded border border-slate-200 overflow-hidden text-[10px]">
            <div className="grid grid-cols-4 font-bold bg-slate-100 p-1 text-slate-600 border-b">
              <span>ID</span>
              <span>Name</span>
              <span>Specialization</span>
              <span>Experience</span>
            </div>
            <div className="grid grid-cols-4 p-1 text-slate-700 border-b">
              <span className="font-mono">#1</span>
              <span>Sarah Jenkins</span>
              <span className="text-secondary font-medium">Nutrition</span>
              <span>4 yrs</span>
            </div>
            <div className="grid grid-cols-4 p-1 text-slate-700">
              <span className="font-mono">#2</span>
              <span>Michael Davis</span>
              <span className="text-primary font-medium">Fitness</span>
              <span>6 yrs</span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 flex justify-between">
            <span>Source: MySQL health_coach</span>
            <span className="font-mono text-secondary">GET /getAllCoaches</span>
          </div>
        </div>
      );

    case 'api':
      return (
        <div className="w-full h-56 bg-slate-900 rounded-xl p-3 flex flex-col justify-between font-mono text-[11px] text-slate-200">
          <div className="flex items-center justify-between pb-1 border-b border-slate-800 text-xs">
            <span className="text-emerald-400 font-bold">POST http://localhost:8080/addCoach</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px]">200 OK</span>
          </div>
          <div className="text-[10px] text-slate-400 space-y-0.5 py-1">
            <div>{'{'}</div>
            <div className="pl-3">"name": "Sample Coach",</div>
            <div className="pl-3">"specialization": "Nutrition",</div>
            <div className="pl-3">"experience": 3</div>
            <div>{'}'}</div>
          </div>
          <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-800 flex justify-between">
            <span>Tool: Postman / Thunder Client</span>
            <span className="text-emerald-400">Response &lt; 45ms</span>
          </div>
        </div>
      );

    case 'database':
      return (
        <div className="w-full h-56 bg-slate-900 rounded-xl p-3 flex flex-col justify-between font-mono text-[11px] text-slate-200">
          <div className="flex items-center justify-between pb-1 border-b border-slate-800 text-xs">
            <span className="text-amber-400 font-bold">mysql&gt; SELECT * FROM health_coach;</span>
            <span className="text-[10px] text-slate-400">InnoDB</span>
          </div>
          <div className="text-[10px] text-slate-300 space-y-0.5 py-1 overflow-x-auto">
            <div className="text-slate-500">+----+--------------+----------------+</div>
            <div>| id | name         | specialization |</div>
            <div className="text-slate-500">+----+--------------+----------------+</div>
            <div>|  1 | Sample Coach | Nutrition      |</div>
            <div>|  2 | Dr. Adams    | Wellness       |</div>
          </div>
          <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-800 flex justify-between">
            <span>Engine: MySQL 8.x</span>
            <span className="text-amber-400">2 rows in set</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-56 bg-slate-100 rounded-xl p-4 flex flex-col items-center justify-center text-center border border-slate-200">
          <HelpCircle className="w-8 h-8 text-slate-400 mb-2" />
          <span className="text-xs font-semibold text-slate-600">Application Screen Preview</span>
        </div>
      );
  }
}
