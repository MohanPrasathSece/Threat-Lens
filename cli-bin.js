#!/usr/bin/env node
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const child = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['tsx', join(__dirname, 'src/cli/index.ts'), ...process.argv.slice(2)], { stdio: 'inherit' });
child.on('exit', code => process.exit(code));
