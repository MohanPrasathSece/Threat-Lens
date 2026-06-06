import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Search, Activity, Database, Lock, Server, CheckCircle2, ChevronRight, FileText, Bot } from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
};

export function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden font-sans">
      
      {/* 1. Minimalist Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/5 transition-all">
        <div className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xl font-bold tracking-tighter uppercase text-white/90">
            <img src="/threatlens_logo.png" alt="ThreatLens Logo" className="w-8 h-8 object-contain" 
                 onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
            <Shield className="w-6 h-6 hidden text-white" />
            ThreatLens <span className="text-white/40">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest font-bold text-white/50">
            <a href="#platform" className="hover:text-white transition-colors">Platform</a>
            <a href="#intelligence" className="hover:text-white transition-colors">Intelligence</a>
            <a href="#features" className="hover:text-white transition-colors">Capabilities</a>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="hidden md:block text-[10px] uppercase tracking-widest font-bold hover:text-white/70 transition-colors">
              Sign In
            </Link>
            <Link to="/dashboard" className="px-6 py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-white/80 transition-all">
              Initialize System
            </Link>
          </div>
        </div>
      </nav>

      {/* 2. Abstract Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-32 pb-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
        <div className="absolute top-[20%] left-0 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-[120px] -z-10"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            
            <motion.div variants={reveal} className="inline-flex items-center gap-3 px-4 py-2 border border-white/10 bg-white/[0.02] mb-12 backdrop-blur-md">
              <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Gemini Flash Integration Live</span>
            </motion.div>
            
            <motion.h1 variants={reveal} className="text-5xl md:text-8xl lg:text-[140px] font-medium tracking-tighter mb-8 leading-[0.85] max-w-6xl">
              Silence <br/>
              <span className="text-white/30">The Noise.</span>
            </motion.h1>
            
            <motion.p variants={reveal} className="text-lg md:text-2xl text-white/50 max-w-2xl leading-relaxed font-light mb-16">
              Autonomous vulnerability prioritization. We ingest raw scans and output pure, actionable truth using live LLM analysis. Engineered for high-performance security teams.
            </motion.p>
            
            <motion.div variants={reveal} className="flex flex-col sm:flex-row gap-6">
              <Link to="/dashboard" className="group flex items-center justify-between w-full sm:w-auto px-8 py-5 bg-white text-black font-bold tracking-widest uppercase text-xs hover:bg-white/90 transition-all min-w-[280px]">
                Deploy ThreatLens 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#platform" className="flex items-center justify-center w-full sm:w-auto px-8 py-5 border border-white/20 text-white font-bold tracking-widest uppercase text-xs hover:bg-white/[0.02] transition-all min-w-[280px]">
                Explore Architecture
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Social Proof / Logo Cloud */}
      <section className="py-12 border-y border-white/10 bg-white/[0.01] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[10px] uppercase tracking-widest font-bold text-white/30 text-center mb-8">Trusted by Elite Security Operations Centers</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
            {['Acme Corp', 'GlobalTech', 'CyberSec Inc', 'Stark Industries', 'Wayne Enterprises'].map((logo, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold tracking-tighter uppercase">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Platform Workflow (How it Works) */}
      <section id="platform" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="mb-24">
            <motion.h2 variants={reveal} className="text-4xl md:text-6xl font-light tracking-tighter mb-6">The Autonomous <br/>Resolution Protocol.</motion.h2>
            <motion.p variants={reveal} className="text-white/50 max-w-xl text-lg leading-relaxed font-light">From raw, unstructured data dumps to prioritized, actionable remediation plans in milliseconds.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] w-[66%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {[
              { num: "01", title: "Universal Ingestion", desc: "Drag and drop Nessus, CSV, Nmap, or OpenVAS data. The AI engine structures it instantly.", icon: Database },
              { num: "02", title: "LLM Synthesis", desc: "Gemini 1.5 Flash analyzes every vulnerability, removing false positives and mapping true risk.", icon: Bot },
              { num: "03", title: "Execution Matrix", desc: "Push verified issues to the Kanban board, generate CLI patches, and export Executive PDFs.", icon: Activity }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative glass-card p-10 border border-white/10 group hover:bg-white/[0.02] transition-colors"
              >
                <div className="w-24 h-24 bg-white/[0.03] border border-white/10 flex items-center justify-center mb-8 relative overflow-hidden group-hover:border-white/30 transition-colors">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <step.icon className="w-10 h-10 text-white/80" />
                </div>
                <div className="text-[100px] font-bold tracking-tighter text-white/[0.03] absolute top-4 right-4 pointer-events-none">{step.num}</div>
                <h3 className="text-2xl font-light tracking-tight mb-4 relative z-10">{step.title}</h3>
                <p className="text-white/40 leading-relaxed font-light relative z-10">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive UI Showcase */}
      <section id="intelligence" className="py-32 px-6 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
             <motion.div variants={reveal} className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-6">Live AI Capabilities</motion.div>
             <motion.h2 variants={reveal} className="text-4xl md:text-5xl font-light tracking-tighter mb-8 leading-tight">Interact directly with <br/>your attack surface.</motion.h2>
             <motion.p variants={reveal} className="text-white/50 text-lg leading-relaxed font-light mb-12">
               Stop manually researching CVEs. ThreatLens integrates an elite Chat AI that possesses full context of your uploaded environment. Ask it to prioritize your tasks or write specific mitigation scripts.
             </motion.p>
             <motion.ul variants={reveal} className="space-y-6">
               {[
                 "Context-Aware Analysis",
                 "Automated Business Impact Scoring",
                 "CLI & Patch Script Generation"
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-4 text-white/80 font-light">
                   <CheckCircle2 className="w-5 h-5 text-white/30" /> {item}
                 </li>
               ))}
             </motion.ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="glass-card border border-white/10 p-2 overflow-hidden shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.05] to-transparent pointer-events-none"></div>
            {/* Fake Chat UI */}
            <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-sm p-6 flex flex-col gap-6 h-[400px]">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded bg-white text-black flex items-center justify-center shrink-0">U</div>
                <div className="bg-white/5 p-4 rounded-sm border border-white/10 text-sm font-light text-white/80">
                  Which vulnerability should I patch first across all servers?
                </div>
              </div>
              <div className="flex gap-4 flex-row-reverse">
                <div className="w-8 h-8 rounded bg-white/10 text-white flex items-center justify-center shrink-0"><Bot className="w-4 h-4" /></div>
                <div className="p-4 rounded-sm text-sm font-light text-white/90 leading-relaxed">
                  <p className="mb-4">Based on your current exposure matrix, you must prioritize:</p>
                  <div className="border-l-2 border-white pl-4 space-y-2 mb-4">
                    <p className="font-bold">Apache Log4j RCE (CVE-2021-44228)</p>
                    <p className="text-white/50">Host: 10.0.0.5 | CVSS: 10.0</p>
                  </div>
                  <p className="text-white/60 text-xs">Run: <code className="bg-white/10 px-1 py-0.5">apt update && apt install --only-upgrade log4j2</code></p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Comprehensive Features Grid */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light tracking-tighter mb-6">Engineered for Scale.</h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto font-light">Every tool required to manage, mitigate, and report on enterprise infrastructure risk.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {[
              { title: "Risk Scoring Engine", desc: "Custom algorithms calculate true risk based on CVSS, severity, and asset exposure.", icon: Activity },
              { title: "Asset Inventory", desc: "Automatically groups and ranks hosts by aggregate risk, pinpointing compromised infrastructure.", icon: Server },
              { title: "Remediation Kanban", desc: "Track patching workflows dynamically. Queue vulnerabilities, mark in progress, and resolve.", icon: CheckCircle2 },
              { title: "Executive Reporting", desc: "Export professional PDF briefs with automated C-level summaries instantly via jsPDF.", icon: FileText },
              { title: "Vulnerability Explorer", desc: "Deep search, filtering, and detailed inspection drawers for every single CVE.", icon: Search },
              { title: "Zero Data Lock-in", desc: "Export to JSON, CSV, or PDF. We run strictly in your browser using secure local state.", icon: Lock }
            ].map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="w-12 h-12 rounded border border-white/20 flex items-center justify-center shrink-0 text-white/50">
                  <feat.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-medium tracking-tight mb-2">{feat.title}</h4>
                  <p className="text-white/40 font-light text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonial */}
      <section className="py-32 px-6 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-4xl mx-auto text-center">
          <Zap className="w-8 h-8 text-white/20 mx-auto mb-12" />
          <h2 className="text-3xl md:text-5xl font-light tracking-tighter leading-tight mb-12">
            "ThreatLens transformed our weekly Nessus dumps from an unmanageable spreadsheet nightmare into a streamlined, AI-driven action plan. It paid for itself on day one."
          </h2>
          <div className="text-[10px] uppercase tracking-widest font-bold text-white/60">
            — Director of Security Operations, GlobalTech
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="py-32 px-6 border-t border-white/10 bg-white text-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-none">Ready to deploy?</h2>
          <p className="text-xl text-black/60 font-light mb-12 max-w-2xl mx-auto">
            Experience the future of vulnerability management. No credit card required. Initializes entirely in your browser.
          </p>
          <Link to="/dashboard" className="inline-flex items-center gap-4 px-10 py-6 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-black/80 transition-all">
            Access The Platform <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* 9. Comprehensive Footer */}
      <footer className="py-16 px-6 border-t border-white/10 text-white/40 font-light text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-3 text-lg font-bold tracking-tighter uppercase text-white mb-6">
                <img src="/threatlens_logo.png" alt="Logo" className="w-6 h-6 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                ThreatLens AI
             </div>
             <p className="max-w-sm leading-relaxed mb-8">Next-generation vulnerability prioritization engine powered by advanced Large Language Models.</p>
             <div className="flex gap-4">
               {['SOC2', 'GDPR', 'ISO27001'].map(badge => (
                 <span key={badge} className="px-3 py-1 border border-white/20 text-[10px] font-bold tracking-widest">{badge}</span>
               ))}
             </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 tracking-tight">Platform</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Vulnerability Parser</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Risk Scoring Matrix</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Chatbot Assistant</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PDF Report Generator</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 tracking-tight">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Enterprise Security</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs">
          <p>&copy; 2026 ThreatLens AI Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
