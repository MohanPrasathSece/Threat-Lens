import { useAppStore } from './store';
import type { ParsedVulnerability } from './parser';

export interface AIResponse {
  summary: string;
  remediation: string;
  source: 'Gemini' | 'OpenRouter' | 'Groq' | 'Local Mock';
}

export const analyzeVulnerability = async (vulnerabilityData: any): Promise<AIResponse> => {
  const settings = useAppStore.getState().settings;
  const prompt = `You are a Principal Cybersecurity Architect. Analyze this vulnerability: 
  CVE: ${vulnerabilityData.cve || 'N/A'}
  Name: ${vulnerabilityData.pluginName}
  Host: ${vulnerabilityData.host}
  Description: ${vulnerabilityData.description}
  
  Provide:
  1. A brief executive summary explaining the risk.
  2. A concrete, step-by-step technical remediation plan.`;

  if (settings.geminiKey) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${settings.geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.candidates[0].content.parts[0].text;
      const parts = text.split(/\d\./);
      return {
        summary: parts[0].trim() || text,
        remediation: parts.slice(1).map((p: string, i: number) => `${i + 1}. ${p.trim()}`).join('\n') || "See summary.",
        source: 'Gemini'
      };
    } catch (e: any) {
      return { summary: `API Error: ${e.message}`, remediation: 'Failed.', source: 'Gemini' };
    }
  }
  return { summary: "Mock summary.", remediation: "1. Mock fix.", source: 'Local Mock' };
};

export const chatWithAI = async (messageHistory: {role: 'user'|'model', parts: {text: string}[]}[], currentVulns: ParsedVulnerability[]) => {
  const settings = useAppStore.getState().settings;
  if (!settings.geminiKey) throw new Error("Gemini API Key required for Chat.");

  // Create a context summary of the vulnerabilities to inject as a system instruction
  const contextSummary = currentVulns.slice(0, 50).map(v => 
    `- ${v.severity} Risk on ${v.host}: ${v.pluginName} (CVE: ${v.cve})`
  ).join('\n');

  const systemInstruction = `You are ThreatLens AI, an elite cybersecurity assistant. 
  You are helping a security engineer analyze their vulnerability report.
  Here is the current context of their highest risks (up to 50 items):
  ${contextSummary}
  
  Answer their questions accurately, professionally, and concisely. If they ask how to fix something, give specific CLI commands or patch steps.`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${settings.geminiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: messageHistory
    })
  });

  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.candidates[0].content.parts[0].text;
};
