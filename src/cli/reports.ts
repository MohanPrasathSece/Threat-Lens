import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

export const generatePDF = (vulns: any[], outPath: string) => {
  return new Promise<void>((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(path.resolve(process.cwd(), outPath));
    doc.pipe(stream);

    // Title Page
    doc.fontSize(28).text('ThreatLens AI', { align: 'center' });
    doc.fontSize(20).text('Executive Security Assessment', { align: 'center' });
    doc.moveDown(3);
    
    // Core Feature 4: Executive Summary
    const critical = vulns.filter(v => v.severity.toLowerCase() === 'critical').length;
    const high = vulns.filter(v => v.severity.toLowerCase() === 'high').length;
    doc.fontSize(16).text('EXECUTIVE SUMMARY', { underline: true });
    doc.moveDown();
    doc.fontSize(12).text(`Total Findings: ${vulns.length}`);
    doc.fillColor('red').text(`Critical Risk Findings: ${critical}`);
    doc.fillColor('orange').text(`High Risk Findings: ${high}`);
    
    // Core Feature 5: Top 20 Risk Findings
    doc.addPage();
    doc.fontSize(16).fillColor('black').text('TOP 20 RISK FINDINGS', { underline: true });
    doc.moveDown();

    vulns.slice(0, 20).forEach((v, i) => {
      doc.fontSize(14).fillColor('black').text(`${i+1}. [${v.severity.toUpperCase()}] ${v.cve !== 'N/A' ? v.cve : v.pluginName}`);
      doc.fontSize(10).fillColor('gray').text(`Host: ${v.host} | Port: ${v.port} | Service: ${v.service} | CVSS: ${v.cvss}`);
      
      // Core Feature 2: Threat Intelligence display
      if (v.threatIntel && v.threatIntel.cwe) {
        doc.fontSize(10).fillColor('blue').text(`Threat Intel: CWE: ${v.threatIntel.cwe} | Vector: ${v.threatIntel.attackVector}`);
      }
      
      // Core Feature 3: AI Enrichment display
      if (v.aiAnalysis && v.aiAnalysis.plainEnglish) {
        doc.moveDown(0.5);
        doc.fontSize(10).fillColor('black').text(`Analysis: ${v.aiAnalysis.plainEnglish}`);
        doc.text(`Business Impact: ${v.aiAnalysis.businessImpact}`);
        doc.text(`Remediation: ${v.aiAnalysis.remediation}`);
      }
      doc.moveDown();
    });

    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
};

export const generateMarkdown = (vulns: any[], outPath: string) => {
  let md = `# ThreatLens AI Executive Report\n\n`;
  
  const critical = vulns.filter(v => v.severity.toLowerCase() === 'critical').length;
  const high = vulns.filter(v => v.severity.toLowerCase() === 'high').length;

  md += `## Executive Summary\n`;
  md += `- **Total Findings:** ${vulns.length}\n`;
  md += `- **Critical Risk Findings:** ${critical}\n`;
  md += `- **High Risk Findings:** ${high}\n\n`;

  md += `## Top 20 Risk Findings\n\n`;
  
  vulns.slice(0, 20).forEach((v, i) => {
    md += `### ${i+1}. ${v.cve !== 'N/A' ? v.cve : v.pluginName} [${v.severity.toUpperCase()}]\n`;
    md += `- **Asset:** ${v.host}:${v.port} (${v.service})\n`;
    md += `- **CVSS:** ${v.cvss}\n`;
    
    if (v.threatIntel && v.threatIntel.cwe) {
      md += `- **Threat Intelligence:** CWE: ${v.threatIntel.cwe} | Vector: ${v.threatIntel.attackVector}\n`;
    }
    
    if (v.aiAnalysis && v.aiAnalysis.plainEnglish) {
      md += `\n**AI Enrichment:**\n`;
      md += `- **Explanation:** ${v.aiAnalysis.plainEnglish}\n`;
      md += `- **Technical Impact:** ${v.aiAnalysis.technicalImpact}\n`;
      md += `- **Business Impact:** ${v.aiAnalysis.businessImpact}\n`;
      md += `- **Attack Scenario:** ${v.aiAnalysis.attackScenario}\n`;
      md += `- **Remediation:** ${v.aiAnalysis.remediation}\n`;
      md += `- **Priority:** ${v.aiAnalysis.priorityLevel}\n`;
    }
    md += `\n---\n\n`;
  });
  
  fs.writeFileSync(path.resolve(process.cwd(), outPath), md);
};
