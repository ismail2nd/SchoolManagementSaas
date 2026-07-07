import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const version = process.env.WRANGLER_VERSION || '4.107.0';
const root = resolve('.');
const cacheDir = join(root, '.wrangler-cli');
const packageDir = join(cacheDir, 'package');
const wranglerBin = join(packageDir, 'bin', 'wrangler.js');

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    ...options
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function ensureWrangler() {
  if (existsSync(wranglerBin)) return;

  mkdirSync(cacheDir, { recursive: true });
  const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const pack = spawnSync(npmCommand, ['pack', `wrangler@${version}`, '--json'], {
    cwd: cacheDir,
    encoding: 'utf8',
    shell: process.platform === 'win32'
  });

  if (pack.status !== 0) {
    process.stderr.write(pack.stderr || pack.stdout || 'Failed to download Wrangler package.\n');
    process.exit(pack.status ?? 1);
  }

  const output = JSON.parse(pack.stdout);
  const tarball = join(cacheDir, output[0].filename);

  if (existsSync(packageDir)) {
    rmSync(packageDir, { recursive: true, force: true });
  }

  run('tar', ['-xzf', tarball, '-C', cacheDir]);
}

ensureWrangler();
run(process.execPath, [wranglerBin, ...process.argv.slice(2)]);
