import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import crypto from 'crypto';

// Load .env.local from project root
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

export interface ParsedVuln {
  cve: string;
  severity: string;
  cvss: number;
  host: string;
  port: string;
  service: string;
  pluginName: string;
  description: string;
}

export const parseReport = async (filePath: string): Promise<ParsedVuln[]> => {
  const fullPath = path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(fullPath)) throw new Error(`File not found: ${fullPath}`);
  
  const key = process.env.VITE_GEMINI_API_KEY;
  if (!key) throw new Error('VITE_GEMINI_API_KEY not found in .env.local');

  const fileText = fs.readFileSync(fullPath, 'utf8');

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

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key.trim()}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1, // Keep extraction deterministic
      }
    })
  });
  
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  
  let resultText = data.candidates[0].content.parts[0].text;
  
  // Clean markdown blocks if Gemini returns them
  resultText = resultText.replace(/```json/g, '').replace(/```/g, '').trim();
  
  try {
    const parsed = JSON.parse(resultText);
    return parsed.map((v: any) => ({
      ...v,
      id: crypto.randomUUID()
    }));
  } catch (e) {
    console.error("Failed to parse Gemini output as JSON:", resultText);
    throw new Error('AI returned an invalid data format during parsing.');
  }
};
