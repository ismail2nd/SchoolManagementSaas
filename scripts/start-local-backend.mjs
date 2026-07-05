import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { createConnection } from 'node:net';
import { withJavaOnPath } from './java-tools.mjs';

const emulatorPorts = [
  { name: 'Emulator UI', port: 4000 },
  { name: 'Auth', port: 9099 },
  { name: 'Firestore', port: 8080 },
  { name: 'Storage', port: 9199 }
];

function isPortOpen(port) {
  return new Promise((resolve) => {
    const socket = createConnection({ host: '127.0.0.1', port });

    socket.setTimeout(750);
    socket.on('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.on('timeout', () => {
      socket.destroy();
      resolve(false);
    });
    socket.on('error', () => {
      resolve(false);
    });
  });
}

const runningPorts = await Promise.all(emulatorPorts.map(async (emulator) => ({
  ...emulator,
  running: await isPortOpen(emulator.port)
})));

if (runningPorts.every((emulator) => emulator.running)) {
  console.log('Local Firebase backend is already running.');
  console.log('Emulator UI: http://127.0.0.1:4000');
  console.log('Auth: 127.0.0.1:9099');
  console.log('Firestore: 127.0.0.1:8080');
  console.log('Storage: 127.0.0.1:9199');
  process.exit(0);
}

const busyPorts = runningPorts.filter((emulator) => emulator.running);
if (busyPorts.length > 0) {
  console.error('Some Firebase emulator ports are already in use:');
  for (const emulator of busyPorts) {
    console.error(`- ${emulator.name}: ${emulator.port}`);
  }
  console.error('Close the old emulator terminal/process, then run npm run backend:local again.');
  process.exit(1);
}

const firebaseJs = join('node_modules', 'firebase-tools', 'lib', 'bin', 'firebase.js');
const firebaseBin = process.platform === 'win32'
  ? join('node_modules', '.bin', 'firebase.cmd')
  : join('node_modules', '.bin', 'firebase');

const firebaseArgs = [
  'emulators:start',
  '--project',
  'demo-schoolmanagement',
  '--import',
  '.firebase-emulator-data',
  '--export-on-exit',
  '.firebase-emulator-data'
];

const command = existsSync(firebaseJs)
  ? process.execPath
  : existsSync(firebaseBin)
    ? firebaseBin
    : 'firebase';
const args = existsSync(firebaseJs) ? [firebaseJs, ...firebaseArgs] : firebaseArgs;

const child = spawn(command, args, {
  stdio: 'inherit',
  shell: !existsSync(firebaseJs) && process.platform === 'win32',
  env: withJavaOnPath()
});

child.on('exit', (code) => {
  process.exitCode = code ?? 0;
});
