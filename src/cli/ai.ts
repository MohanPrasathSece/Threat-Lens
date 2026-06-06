import dotenv from 'dotenv';
import path from 'path';
import { getCachedIntel, setCachedIntel } from './cache.js';

// Load .env.local from project root
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

export const enrichFindings = async (vulns: any[], spinner: any) => {
  const key = process.env.VITE_GEMINI_API_KEY;
  if (!key) throw new Error('VITE_GEMINI_API_KEY not found in .env.local');

  const enriched = [];
  
  // Sort by CVSS natively to extract the Top 20 for AI analysis (Core Feature 5 requirement)
  const sortedVulns = vulns.sort((a, b) => b.cvss - a.cvss);
  const targetVulns = sortedVulns.slice(0, 20);
  const remainingVulns = sortedVulns.slice(20);

  for (const v of targetVulns) {
    spinner.text = `Fetching Threat Intel & AI Analysis for ${v.cve !== 'N/A' ? v.cve : v.pluginName}...`;
    let intel = v.cve !== 'N/A' ? getCachedIntel(v.cve) : null;
    
    // Core Feature 2: Fetch Threat Intelligence
    if (!intel && v.cve !== 'N/A') {
      try {
        const intelPrompt = `Provide threat intelligence for ${v.cve}. Return ONLY a JSON object with: "cwe" (string), "publishedDate" (string), "attackVector" (string). Do not include markdown backticks.`;
        const intelRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key.trim()}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: intelPrompt }] }], generationConfig: { temperature: 0.1 } })
        });
        const intelData = await intelRes.json();
        let intelText = intelData.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
        intelText = intelText.replace(/```json/g, '').replace(/```/g, '').trim();
        intel = JSON.parse(intelText);
        setCachedIntel(v.cve, intel); // Cache it
      } catch (e) {
        intel = { cwe: 'Unknown', publishedDate: 'Unknown', attackVector: 'Unknown' };
      }
    }

    // Core Feature 3: AI Enrichment (6-point analysis)
    try {
      const prompt = `Analyze this vulnerability: ${v.cve} - ${v.pluginName} on host ${v.host}.
      Provide a highly detailed analysis in a JSON object with these EXACT keys:
      "plainEnglish" (1 sentence explanation),
      "technicalImpact" (short paragraph),
      "businessImpact" (short paragraph),
      "attackScenario" (1 sentence),
      "remediation" (actionable steps),
      "priorityLevel" (string: Critical/High/Medium/Low)
      Do not include markdown backticks or the word json. Return ONLY JSON.`;
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key.trim()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2 } })
      });
      const data = await response.json();
      let aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      aiText = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
      const aiAnalysis = JSON.parse(aiText);
      enriched.push({ ...v, threatIntel: intel, aiAnalysis });
    } catch (e) {
      enriched.push({ ...v, threatIntel: intel, aiAnalysis: { plainEnglish: 'AI Enrichment failed.' } });
    }
  }
  
  for (const v of remainingVulns) {
     enriched.push({ ...v, threatIntel: null, aiAnalysis: null });
  }

  // Return exactly as Top 20 enriched + remainder
  return [...enriched, ...remainingVulns];
};
