import { useAppStore } from './store';

export interface ParsedVulnerability {
  id: string;
  cve?: string;
  cvss?: number;
  severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
  host: string;
  port?: string;
  service?: string;
  pluginName: string;
  description: string;
  riskFactor?: string;
}

export const parseWithAI = async (fileText: string): Promise<ParsedVulnerability[]> => {
  const settings = useAppStore.getState().settings;
  
  if (!settings.geminiKey) {
    throw new Error('Gemini API Key is required for AI Parsing. Please set it in Settings or in your .env.local file.');
  }

  const prompt = `You are an elite cybersecurity parser for ThreatLens AI. Extract all vulnerabilities from the following raw report text. 
  Output ONLY a valid JSON array of objects. Do not include markdown formatting, backticks, or the word "json".
  Each object MUST have these EXACT keys:
  "cve" (string, default "N/A"),
  "cvss" (number),
  "severity" (string, must be one of: "Critical", "High", "Medium", "Low", "Info"),
  "host" (string),
  "port" (string),
  "pluginName" (string, short title of the vulnerability),
  "description" (string, detailed explanation of the issue)
  
  Raw Report Data:
  ${fileText.substring(0, 40000)}
  `;

  console.log('Sending raw file to Gemini Flash for intelligent extraction...');

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${settings.geminiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1, // Keep it deterministic
      }
    })
  });
  
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  
  let resultText = data.candidates[0].content.parts[0].text;
  
  // Strip any markdown code blocks if the LLM hallucinated them despite instructions
  resultText = resultText.replace(/```json/g, '').replace(/```/g, '').trim();
  
  try {
    const parsed = JSON.parse(resultText);
    return parsed.map((v: any) => ({
      ...v,
      id: crypto.randomUUID()
    }));
  } catch (e) {
    console.error("Failed to parse Gemini output as JSON:", resultText);
    throw new Error('AI returned an invalid data format. Please try again.');
  }
};
