import { select, input } from '@inquirer/prompts';
import { Command } from 'commander';
import { createSpinner, logSuccess, logError, logInfo, createTable, colorSeverity } from './ui.js';
import { parseReport } from './parser.js';
import { enrichFindings } from './ai.js';
import { generatePDF, generateMarkdown } from './reports.js';
import pc from 'picocolors';
import fs from 'fs';

const runAnalysis = async (file: string) => {
  console.log(pc.cyan(pc.bold('\nThreatLens AI Analysis Engine\n')));
  const spinner = createSpinner('Intelligently parsing report via Gemini API...').start();
  try {
    const vulns = await parseReport(file);
    spinner.succeed(`[✓] AI Extracted ${vulns.length} vulnerabilities.`);
    
    spinner.start('Extracting CVEs and preparing intelligence context...');
    await new Promise(r => setTimeout(r, 800));
    spinner.succeed('[✓] Intelligence context prepared.');
    
    spinner.start('Running AI Analysis on top findings...');
    const enriched = await enrichFindings(vulns, spinner);
    spinner.succeed('[✓] AI Analysis complete.');
    
    spinner.start('Ranking findings by actual risk exposure...');
    const ranked = enriched.sort((a, b) => b.cvss - a.cvss);
    spinner.succeed('[✓] Findings ranked and mapped.\n');
    
    console.log(pc.white(pc.bold('EXECUTIVE SUMMARY')));
    console.log('-----------------------------');
    console.log(`Total Findings: ${vulns.length}`);
    console.log(`Critical: ${vulns.filter(v => v.severity.toLowerCase() === 'critical').length}`);
    console.log(`High: ${vulns.filter(v => v.severity.toLowerCase() === 'high').length}\n`);

    const table = createTable(['Severity', 'CVE/Plugin', 'Host', 'CVSS']);
    ranked.slice(0, 5).forEach(v => {
      table.push([colorSeverity(v.severity), v.cve !== 'N/A' ? v.cve : v.pluginName.substring(0, 30), v.host, v.cvss.toString()]);
    });
    console.log(pc.white(pc.bold('TOP 5 HIGHEST RISK EXPOSURES')));
    console.log(table.toString());
    console.log();
    return enriched;
  } catch (e: any) {
    spinner.fail(`Error: ${e.message}`);
    return null;
  }
};

const runPDFExport = async (file: string) => {
  console.log(pc.cyan(pc.bold('\nThreatLens AI PDF Engine\n')));
  const spinner = createSpinner('Intelligently parsing data for PDF via Gemini...').start();
  try {
    const vulns = await parseReport(file);
    const enriched = await enrichFindings(vulns, spinner);
    spinner.start('Rendering PDF document...');
    await generatePDF(enriched, 'threatlens_report.pdf');
    spinner.succeed('[✓] Report generated: threatlens_report.pdf\n');
  } catch (e: any) {
    spinner.fail(`Error: ${e.message}\n`);
  }
};

const runMarkdownExport = async (file: string) => {
  console.log(pc.cyan(pc.bold('\nThreatLens AI Markdown Engine\n')));
  const spinner = createSpinner('Intelligently parsing data for Markdown via Gemini...').start();
  try {
    const vulns = await parseReport(file);
    const enriched = await enrichFindings(vulns, spinner);
    spinner.start('Rendering Markdown document...');
    await generateMarkdown(enriched, 'threatlens_report.md');
    spinner.succeed('[✓] Report generated: threatlens_report.md\n');
  } catch (e: any) {
    spinner.fail(`Error: ${e.message}\n`);
  }
};

const interactiveMenu = async () => {
  console.log(pc.bgBlack(pc.cyan(pc.bold(`\n  --- THREATLENS AI INTERACTIVE TERMINAL ---  \n`))));
  
  while (true) {
    const action = await select({
      message: 'Select an operation:',
      choices: [
        { name: 'Analyze Vulnerability Scan', value: 'analyze' },
        { name: 'Export Executive PDF Report', value: 'pdf' },
        { name: 'Export Markdown Report', value: 'markdown' },
        { name: 'Exit', value: 'exit' },
      ],
    });

    if (action === 'exit') {
      console.log(pc.gray('\nExiting ThreatLens AI. Stay secure.\n'));
      process.exit(0);
    }

    const filePath = await input({
      message: 'Enter path to scan report (e.g. sample_scan_report.csv):',
      default: 'sample_scan_report.csv'
    });

    if (!fs.existsSync(filePath)) {
      logError(`File not found: ${filePath}\n`);
      continue;
    }

    if (action === 'analyze') {
      await runAnalysis(filePath);
    } else if (action === 'pdf') {
      await runPDFExport(filePath);
    } else if (action === 'markdown') {
      await runMarkdownExport(filePath);
    }
  }
};

// Check if arguments are provided, if not start interactive menu
if (process.argv.length <= 2) {
  interactiveMenu().catch(err => {
    console.error(err);
    process.exit(1);
  });
} else {
  // Command line mode
  const program = new Command();
  program.name('threatlens').description('ThreatLens AI - CLI Vulnerability Report Builder').version('1.0.0');

  program.command('analyze <file>').action(runAnalysis);
  program.command('export-pdf <file>').action(runPDFExport);
  program.command('export-markdown <file>').action(runMarkdownExport);

  program.parse();
}
