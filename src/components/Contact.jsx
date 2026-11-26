import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  ExternalLink, 
  MessageSquare, 
  Sparkles,
  PhoneCall,
  User
} from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { developerInfo } from '../data/projectData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(developerInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 bg-slatebg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold mb-3 border border-blue-200/60">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect & Inquire</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy tracking-tight">
            Interested in This Project?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-textmuted leading-relaxed">
            Have questions about the Health Coach Application System or want to discuss the implementation? Feel free to connect with me.
          </p>
        </div>

        {/* Contact Container Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-soft-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Direct Info (7 cols) */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
                  Primary Developer
                </span>
                <h3 className="text-2xl font-heading font-bold text-navy">
                  {developerInfo.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Department of Computer Science and Engineering <br />
                  Sri Krishna College of Technology, Coimbatore
                </p>
              </div>

              {/* Email Address with Copy Button */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-semibold text-slate-400 block">Direct Email</span>
                    <a 
                      href={`mailto:${developerInfo.email}`}
                      className="text-sm font-mono font-bold text-navy hover:text-primary transition-colors truncate block"
                    >
                      {developerInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-navy hover:bg-slate-100 transition-colors shadow-sm shrink-0 flex items-center gap-1.5"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Profile</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={developerInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3 h-3 text-blue-200" />
                </a>
              </div>
            </div>

            {/* Right Column: Prominent Email Action Box (5 cols) */}
            <div className="md:col-span-5 bg-gradient-to-br from-navy to-slate-900 rounded-2xl p-6 sm:p-7 text-white text-center space-y-4 shadow-soft">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 text-cyan-400 mx-auto flex items-center justify-center border border-primary/30">
                <Send className="w-7 h-7" />
              </div>
              
              <h4 className="text-lg font-heading font-bold text-white">
                Start a Conversation
              </h4>
              
              <p className="text-xs text-slate-300 leading-relaxed">
                Click below to launch your default mail client and send an inquiry or evaluation feedback directly to Anslin.
              </p>

              <div className="pt-2">
                <a
                  href={`mailto:${developerInfo.email}?subject=Inquiry regarding Health Coach Application System`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-primary text-white text-sm font-semibold shadow-glow-primary hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an Email</span>
                </a>
              </div>

              <span className="text-[11px] text-slate-400 block pt-1">
                Typical response time: Within 24-48 hours
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
