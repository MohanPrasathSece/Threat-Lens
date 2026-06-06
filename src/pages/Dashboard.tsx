import { ShieldAlert, Target, ShieldCheck, Activity, Play } from 'lucide-react';
import { SeverityChart } from '../components/charts/SeverityChart';
import { UploadArea } from '../components/UploadArea';
import { useAppStore } from '../lib/store';
import { useMemo } from 'react';

import { parseWithAI } from '../lib/parser';

function StatCard({ title, value, subtitle, icon: Icon, colorClass }: any) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-40 border-l-2 border-l-white/20 hover:border-l-white transition-colors">
      <div className="flex justify-between items-start">
        <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">{title}</p>
        <Icon className={`w-5 h-5 ${colorClass}`} />
      </div>
      <div>
        <h3 className="text-5xl font-light tracking-tighter">{value}</h3>
        {subtitle && <p className="text-xs text-white/30 mt-2 tracking-wide">{subtitle}</p>}
      </div>
    </div>
  );
}

export function DashboardPage() {
  const vulnerabilities = useAppStore(state => state.vulnerabilities);
  const addReport = useAppStore(state => state.addReport);

  // Auto-Load Demo Data Function using AI
  const loadDemoData = async () => {
    try {
      console.log('Fetching sample CSV...');
      const response = await fetch('/sample_scan_report.csv');
      const text = await response.text();
      console.log('Sending text to AI...');
      const vulns = await parseWithAI(text);
      addReport('sample_scan_report.csv', vulns);
    } catch (e) {
      console.error('Failed to load demo data via AI', e);
      alert('AI Parsing Failed: ' + (e as Error).message);
    }
  };

  const stats = useMemo(() => {
    let critical = 0, high = 0, medium = 0, low = 0;
    const uniqueAssets = new Set<string>();

    vulnerabilities.forEach(v => {
      if (v.host) uniqueAssets.add(v.host);
      if (v.severity === 'Critical') critical++;
      else if (v.severity === 'High') high++;
      else if (v.severity === 'Medium') medium++;
      else if (v.severity === 'Low') low++;
    });

    const totalScore = (critical * 10) + (high * 7) + (medium * 3) + (low * 1);
    const maxPossible = vulnerabilities.length * 10;
    const riskIndex = maxPossible === 0 ? 0 : Math.round((totalScore / maxPossible) * 100);

    return { critical, high, medium, low, total: vulnerabilities.length, assets: uniqueAssets.size, riskIndex };
  }, [vulnerabilities]);

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">

      {vulnerabilities.length === 0 && (
        <div className="mb-8 space-y-4">
          <UploadArea />
          <div className="flex justify-center">
            <button
              onClick={loadDemoData}
              className="flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-white/80 transition-all rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <Play className="w-4 h-4" /> Initialize Demo Data
            </button>
          </div>
        </div>
      )}

      {vulnerabilities.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Global Risk Index" value={`${stats.riskIndex}`} subtitle="Out of 100" icon={Activity} colorClass={stats.riskIndex > 75 ? "text-cyber-critical" : "text-white"} />
            <StatCard title="Total Exposures" value={stats.total} subtitle={`${stats.assets} unique assets`} icon={Target} colorClass="text-white" />
            <StatCard title="Critical Priority" value={stats.critical} subtitle="Immediate action required" icon={ShieldAlert} colorClass="text-cyber-critical" />
            <StatCard title="High Priority" value={stats.high} subtitle="Schedule for patching" icon={ShieldCheck} colorClass="text-cyber-high" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card p-8">
              <h3 className="text-sm uppercase tracking-widest text-cyber-muted font-semibold mb-8">Severity Distribution</h3>
              <SeverityChart data={[
                { name: 'Critical', value: stats.critical, color: '#ef4444' },
                { name: 'High', value: stats.high, color: '#f97316' },
                { name: 'Medium', value: stats.medium, color: '#eab308' },
                { name: 'Low', value: stats.low, color: '#22c55e' },
              ]} />
            </div>

            <div className="glass-card p-8 flex flex-col">
              <h3 className="text-sm uppercase tracking-widest text-cyber-muted font-semibold mb-6">Live AI Insights</h3>
              <div className="flex-1 space-y-6 overflow-y-auto pr-2">
                {vulnerabilities.slice(0, 4).map((v, i) => (
                  <div key={i} className="flex gap-4 items-start border-b border-white/5 pb-4 last:border-0">
                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${v.severity === 'Critical' ? 'bg-cyber-critical' : v.severity === 'High' ? 'bg-cyber-high' : 'bg-white'}`}></div>
                    <div>
                      <p className="text-sm text-white font-medium mb-1 truncate">{v.cve || v.pluginName}</p>
                      <p className="text-xs text-cyber-muted">Detected on {v.host}:{v.port}. Prioritize resolution.</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full py-3 bg-white/[0.05] hover:bg-white text-cyber-muted hover:text-black border border-white/10 uppercase tracking-widest text-xs font-bold transition-all">
                Export Analysis
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
