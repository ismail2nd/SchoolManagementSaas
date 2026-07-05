import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const windowsJavaRoots = [
  'C:\\Program Files\\Eclipse Adoptium',
  'C:\\Program Files\\Java',
  'C:\\Program Files\\Microsoft\\jdk'
];

export function findJavaExecutable() {
  const commandResult = spawnSync('java', ['-version'], { stdio: 'pipe' });
  if (commandResult.status === 0) return 'java';

  if (process.platform !== 'win32') return null;

  for (const root of windowsJavaRoots) {
    if (!existsSync(root)) continue;

    const children = readdirSync(root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => join(root, entry.name, 'bin', 'java.exe'));

    const javaPath = children.find((candidate) => existsSync(candidate));
    if (javaPath) return javaPath;
  }

  return null;
}

export function withJavaOnPath(env = process.env) {
  const javaExecutable = findJavaExecutable();
  if (!javaExecutable || javaExecutable === 'java') return { ...env };

  const javaBin = javaExecutable.replace(/\\java\.exe$/i, '');
  return {
    ...env,
    JAVA_HOME: javaBin.replace(/\\bin$/i, ''),
    PATH: `${javaBin};${env.PATH ?? ''}`
  };
}
