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

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function request(url) {
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(12000)
    });
    response.body?.cancel().catch(() => {});
    if (response.ok) return null;
    const hard = response.status === 404 || response.status === 410;
    return { category: hard ? 'hard failure' : 'blocked or pending', reason: `HTTP ${response.status}`, retry: response.status === 403 };
  } catch (error) {
    const code = error.cause?.code ?? error.code;
    const timeout = error.name === 'TimeoutError' || code === 'UND_ERR_CONNECT_TIMEOUT' || code === 'ETIMEDOUT';
    const hard = code === 'ENOTFOUND' || code === 'EAI_NONAME';
    return { category: hard ? 'hard failure' : 'blocked or pending', reason: timeout ? 'timeout' : code ?? error.message, retry: timeout };
  }
}

async function check([url, sources]) {
  const first = await request(url);
  if (!first) return null;
  const result = first.retry ? await request(url) : first;
  if (!result) return null;
  return { ...result, url, sources: [...sources].join(', '), attempts: first.retry ? 2 : 1 };
}

const entries = [...links];
let hard = 0;
let pending = 0;
for (let start = 0; start < entries.length; start += 8) {
  const results = await Promise.all(entries.slice(start, start + 8).map(check));
  for (const failure of results.filter(Boolean)) {
    if (failure.category === 'hard failure') hard++;
    else pending++;
    console.error(`${failure.category}\t${failure.reason}\t${failure.attempts}\t${failure.url}\t${failure.sources}`);
  }
}
console.log(`Checked ${links.size} external URLs. ${hard} hard failures and ${pending} blocked or pending.`);
if (hard || pending) process.exitCode = 1;
