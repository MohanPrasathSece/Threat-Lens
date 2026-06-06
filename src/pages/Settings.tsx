import { useState } from 'react';
import { Key, Save, CheckCircle } from 'lucide-react';
import { useAppStore } from '../lib/store';

export function SettingsPage() {
  const { settings, updateSettings } = useAppStore();
  const [geminiKey, setGeminiKey] = useState(settings.geminiKey || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSettings({ geminiKey, useMockAi: !geminiKey });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-8 h-full animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold mb-2 tracking-tight">Platform Settings</h2>
        <p className="text-cyber-muted">Configure your API keys to enable real-time live AI Analysis.</p>
      </div>

      <div className="glass-card rounded-2xl p-8 border border-white/[0.05]">
        <div className="flex items-center gap-3 mb-6 border-b border-white/[0.05] pb-4">
          <div className="p-2 bg-cyber-accent/10 rounded-lg">
            <Key className="w-6 h-6 text-cyber-accent" />
          </div>
          <h3 className="text-xl font-semibold">AI Providers</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-cyber-muted mb-2">Gemini API Key (Primary)</label>
            <input 
              type="password" 
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="AIzaSy..." 
              className="w-full glass-input px-4 py-3"
            />
            <p className="text-xs text-cyber-muted mt-2">Required for live vulnerability analysis. Stored securely in your local browser state.</p>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              onClick={handleSave}
              className="px-6 py-3 bg-cyber-accent/20 hover:bg-cyber-accent text-cyber-accent hover:text-black font-semibold rounded-xl transition-all flex items-center gap-2 border border-cyber-accent/50 hover:shadow-[0_0_20px_rgba(0,229,160,0.4)]"
            >
              {saved ? <CheckCircle className="w-5 h-5" /> : <Save className="w-5 h-5" />}
              {saved ? 'Saved Successfully' : 'Save Configuration'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
