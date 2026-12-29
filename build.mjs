import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const output = join(root, 'dist');
const excluded = new Set(['.git', 'dist', 'node_modules', 'package.json', 'build.mjs']);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue;
  const route = /^(webinar|test|course)\.html$/.exec(entry.name);
  if (route) {
    const directory = join(output, route[1]);
    await mkdir(directory, { recursive: true });
    await cp(join(root, entry.name), join(directory, 'index.html'));
  } else {
    await cp(join(root, entry.name), join(output, entry.name), { recursive: true });
  }
}

console.log('Static LOZALOVE site built in dist/');

