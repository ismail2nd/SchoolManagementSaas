import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { findJavaExecutable } from './java-tools.mjs';

const checks = [
  {
    name: 'Java',
    command: 'java',
    args: ['-version'],
    installHint: 'Install Temurin/OpenJDK 21, then restart your terminal.'
  },
  {
    name: 'Firebase CLI',
    command: 'firebase',
    args: ['--version'],
    installHint: 'Run npm install in this project.'
  }
];

let failed = false;

for (const check of checks) {
  const localFirebase = process.platform === 'win32'
    ? join('node_modules', '.bin', 'firebase.cmd')
    : join('node_modules', '.bin', 'firebase');
  if (check.command === 'firebase' && existsSync(localFirebase)) {
    console.log(`${check.name}: OK`);
    continue;
  }

  const command = check.command === 'java' ? findJavaExecutable() : check.command;
  if (!command) {
    failed = true;
    console.error(`${check.name}: missing`);
    console.error(check.installHint);
    continue;
  }

  const result = spawnSync(command, check.args, { stdio: 'pipe' });

  if (result.status === 0) {
    console.log(`${check.name}: OK`);
  } else {
    failed = true;
    console.error(`${check.name}: missing`);
    console.error(check.installHint);
  }
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log('Local backend prerequisites are ready.');
}
