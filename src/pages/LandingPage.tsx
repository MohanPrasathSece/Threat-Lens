import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

export function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-hidden font-sans">
      
      {/* Minimalist Navbar */}
      <nav className="absolute top-0 w-full z-50 mix-blend-difference">
        <div className="w-full px-8 md:px-16 h-24 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter uppercase text-white/90">
            ThreatLens
          </div>
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="text-sm font-medium tracking-widest uppercase text-white hover:opacity-70 transition-opacity">
              Platform Access
            </Link>
          </div>
        </div>
      </nav>

      {/* Abstract Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 pt-24 pb-12">
        {/* Giant Silver Abstract Typography Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-bold tracking-tighter text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0">
          INTELLIGENCE
        </div>
        
        <div className="max-w-7xl relative z-10 w-full mx-auto">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.2 } } }}>
            
            <motion.p variants={reveal} className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold mb-8">
              System 01 // Autonomous Resolution
            </motion.p>
            
            <motion.h1 variants={reveal} className="text-6xl md:text-8xl lg:text-9xl font-medium tracking-tighter mb-12 leading-[0.9] max-w-5xl">
              Silence <br/>
              <span className="text-white/30">The Noise.</span>
            </motion.h1>
            
            <motion.div variants={reveal} className="flex flex-col md:flex-row gap-12 md:gap-24 items-start md:items-center mt-16 md:mt-32 border-t border-white/10 pt-12">
              <p className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed font-light">
                ThreatLens is an autonomous vulnerability prioritization engine. We ingest raw scans and output pure, actionable truth using live LLM analysis.
              </p>
              
              <Link to="/dashboard" className="group flex items-center gap-4 text-xl font-medium tracking-tight hover:text-white/70 transition-colors">
                Initialize System 
                <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            </motion.div>
            
          </motion.div>
        </div>
      </section>

      {/* Silver Abstract Data Display */}
      <section className="py-32 px-8 md:px-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="aspect-square bg-gradient-to-br from-white/[0.05] to-transparent border border-white/[0.05] rounded-3xl relative overflow-hidden"
          >
            <div className="absolute inset-0 flex flex-col justify-between p-12">
              <div className="text-xs tracking-widest text-white/40 uppercase">Ingestion Matrix</div>
              <div className="space-y-4">
                {[40, 100, 60, 20, 80].map((w, i) => (
                  <div key={i} className="h-[1px] bg-white/20 relative">
                    <div className="absolute top-0 left-0 h-full bg-white transition-all duration-1000" style={{ width: `${w}%` }}></div>
                  </div>
                ))}
              </div>
              <div className="text-5xl font-light tracking-tighter text-white/30">Data.</div>
            </div>
          </motion.div>
          
          <div className="flex flex-col justify-center">
             <h2 className="text-4xl md:text-6xl tracking-tighter mb-8 font-light">Absolute <br/><span className="text-white/40">Clarity.</span></h2>
             <p className="text-white/50 text-lg leading-relaxed max-w-md font-light mb-12">
               No more staring at thousands of medium-severity vulnerabilities. The platform distills the data into specific, targeted remediation plans. Designed exclusively for high-performance security teams.
             </p>
             <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
               <div>
                 <div className="text-4xl font-light tracking-tight mb-2">99%</div>
                 <div className="text-xs text-white/40 uppercase tracking-widest">Noise Reduction</div>
               </div>
               <div>
                 <div className="text-4xl font-light tracking-tight mb-2">Instant</div>
                 <div className="text-xs text-white/40 uppercase tracking-widest">AI Synthesis</div>
               </div>
             </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
