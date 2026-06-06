import { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { parseWithAI } from '../lib/parser';
import { useAppStore } from '../lib/store';

export function UploadArea() {
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addReport = useAppStore(state => state.addReport);

  const handleFile = async (file: File) => {
    setStatus('processing');
    setMessage(`AI is extracting data from ${file.name}...`);
    try {
      const text = await file.text();
      const vulns = await parseWithAI(text);
      
      addReport(file.name, vulns);
      setStatus('success');
      setMessage(`AI successfully extracted ${vulns.length} vulnerabilities!`);
      setTimeout(() => setStatus('idle'), 3000);
    } catch (e: any) {
      setStatus('error');
      setMessage(e.message || 'Error processing file via AI.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div 
      className={`glass-card p-12 border border-dashed flex flex-col items-center justify-center transition-all ${
        isDragging ? 'border-white bg-white/[0.05]' : 'border-white/20'
      }`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
    >
      <input 
        type="file" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
      />
      
      {status === 'idle' && (
        <>
          <Upload className="w-12 h-12 text-white/40 mb-6 animate-pulse" />
          <h3 className="text-xl font-light mb-2 tracking-tight">Drop Report to Analyze</h3>
          <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-8 text-center max-w-sm">
            Gemini Flash will automatically extract vulnerabilities from any CSV, JSON, or Nessus XML file.
          </p>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-white/80 transition-all"
          >
            Select File
          </button>
        </>
      )}

      {status === 'processing' && (
        <div className="flex flex-col items-center">
          <FileText className="w-12 h-12 text-white mb-6 animate-ping" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{message}</h3>
          <p className="text-xs text-white/50 mt-2">Connecting to Gemini API...</p>
        </div>
      )}

      {status === 'success' && (
        <div className="flex flex-col items-center text-cyber-low">
          <CheckCircle className="w-12 h-12 mb-6" />
          <h3 className="text-sm font-bold uppercase tracking-widest">{message}</h3>
        </div>
      )}

      {status === 'error' && (
        <div className="flex flex-col items-center text-cyber-critical">
          <AlertCircle className="w-12 h-12 mb-6" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-center max-w-md leading-relaxed">{message}</h3>
        </div>
      )}
    </div>
  );
}
