import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const archivePath = resolve(projectRoot, 'assets/ams-vasudeva-artwork.tar.gz');
const outputDirectory = resolve(projectRoot, 'public/ams-vasudeva');

mkdirSync(outputDirectory, { recursive: true });
execFileSync('tar', ['-xzf', archivePath, '-C', outputDirectory], {
  cwd: projectRoot,
  stdio: 'inherit',
});

console.log('Prepared AMS Vasudeva heading artwork.');
