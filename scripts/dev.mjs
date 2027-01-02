import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const services = [
  { name: 'backend', directory: 'backend' },
  { name: 'customer', directory: path.join('frontend', 'customerside') },
  { name: 'owner', directory: path.join('frontend', 'ownerside') }
];

const children = [];
let stopping = false;

function stopAll(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  children.forEach(child => child.kill('SIGTERM'));
  setTimeout(() => process.exit(exitCode), 500);
}

process.once('SIGINT', () => stopAll(0));
process.once('SIGTERM', () => stopAll(0));

for (const service of services) {
  const child = spawn(npmCommand, ['run', 'dev', '--prefix', path.join(projectRoot, service.directory)], {
    cwd: projectRoot,
    env: process.env,
    stdio: 'inherit'
  });
  children.push(child);
  child.once('error', error => {
    console.error(`[${service.name}] ${error.message}`);
    stopAll(1);
  });
  child.once('exit', (code, signal) => {
    if (stopping) return;
    console.error(`[${service.name}] stopped${signal ? ` with ${signal}` : ` with exit code ${code}`}`);
    stopAll(code || 1);
  });
}

console.log('Started backend, customer site, and owner dashboard. Press Ctrl+C to stop all services.');
