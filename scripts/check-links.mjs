import { readdir, readFile } from 'node:fs/promises';
import { crossChecks } from '../src/purana-cross-checks.mjs';
import { contested, stotra } from '../src/pilot.mjs';

const links = new Map();

function add(raw, source) {
  const url = new URL(raw);
  url.hash = '';
  const key = url.href;
  if (!links.has(key)) links.set(key, new Set());
  links.get(key).add(source);
}

async function scan(directory, extension) {
  const root = new URL(directory, import.meta.url);
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(extension)) continue;
    const path = entry.parentPath + '/' + entry.name;
    const content = await readFile(path, 'utf8');
    for (const match of content.matchAll(/https?:\/\/[^\s"'<>]+/g)) {
      const raw = match[0].replace(/&amp;/g, '&').replace(/[.,;]+$/, '');
      const opening = raw.split('(').length - 1;
      const closing = raw.split(')').length - 1;
      add(raw.endsWith(')') && closing > opening ? raw.slice(0, opening - closing) : raw, entry.name);
    }
  }
}

await scan('../content/', '.md');
await scan('../src/pages/', '.astro');
add(stotra, 'src/pilot.mjs');
for (const panel of Object.values(contested)) {
  for (const [, , url] of panel.places) add(url, 'src/pilot.mjs');
}
for (const entry of Object.values(crossChecks).flat()) add(entry.url, 'src/purana-cross-checks.mjs');

async function check([url, sources]) {
  let result;
  try {
    const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(12000) });
    result = response.ok ? null : `HTTP ${response.status}`;
    await response.body?.cancel();
  } catch (error) {
    result = error.cause?.code ?? error.message;
  }
  return result ? { url, sources: [...sources].join(', '), result } : null;
}

const entries = [...links];
let failures = 0;
for (let start = 0; start < entries.length; start += 8) {
  const results = await Promise.all(entries.slice(start, start + 8).map(check));
  for (const failure of results.filter(Boolean)) {
    failures++;
    console.error(`${failure.result}\t${failure.url}\t${failure.sources}`);
  }
}
console.log(`Checked ${links.size} external URLs. ${failures} could not be reached.`);
if (failures) process.exitCode = 1;
