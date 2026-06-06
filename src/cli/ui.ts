import pc from 'picocolors';
import ora from 'ora';
import Table from 'cli-table3';

export const createSpinner = (text: string) => ora({ text, color: 'cyan' });

export const logSuccess = (text: string) => console.log(pc.green(`[✓] ${text}`));
export const logError = (text: string) => console.log(pc.red(`[✗] ${text}`));
export const logInfo = (text: string) => console.log(pc.blue(`[i] ${text}`));

export const createTable = (head: string[]) => {
  return new Table({
    head: head.map(h => pc.cyan(pc.bold(h))),
    style: { head: [], border: [] }
  });
};

export const colorSeverity = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'critical': return pc.bgRed(pc.white(pc.bold(` ${severity.toUpperCase()} `)));
    case 'high': return pc.bgYellow(pc.black(pc.bold(` ${severity.toUpperCase()} `)));
    case 'medium': return pc.yellow(` ${severity.toUpperCase()} `);
    case 'low': return pc.green(` ${severity.toUpperCase()} `);
    default: return pc.gray(` ${severity.toUpperCase()} `);
  }
};
