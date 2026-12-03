import { readdir, readFile } from 'node:fs/promises';

const directory = new URL('../content/en/', import.meta.url);
const files = (await readdir(directory)).filter(name => name.endsWith('.md'));
const failures = [];
const hasStatus = value => typeof value === 'string' && value.trim().length > 0;
const hasUrl = value => {
  try { return /^https?:$/.test(new URL(value).protocol); }
  catch { return false; }
};
function hasAnchor(value) {
  if (typeof value !== 'string') return false;
  const match = /^([1-9]\d*)(?:[–-]([1-9]\d*))?$/.exec(value.trim());
  return Boolean(match && (!match[2] || Number(match[2]) >= Number(match[1])));
}
if (files.length !== 12) failures.push(`Expected 12 temple drafts, found ${files.length}`);
for (const file of files) {
  const text = await readFile(new URL(file, directory), 'utf8');
  try {
    const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
    if (!match) throw new Error('Missing JSON frontmatter');
    const temple = JSON.parse(match[1]);
    if (!hasUrl(temple.source?.url)) failures.push(`${file}: Missing or invalid source URL`);
    if (!hasStatus(temple.status)) failures.push(`${file}: Missing review status`);
    if (!Array.isArray(temple.episodes) || temple.episodes.length === 0) {
      failures.push(`${file}: Missing episodes and verse anchors`);
      continue;
    }
    temple.episodes.forEach((episode, index) => {
      if (!hasAnchor(episode.verses)) failures.push(`${file}: Episode ${index + 1} needs an exact numeric verse anchor`);
      if (episode.source && !hasUrl(episode.source.url)) failures.push(`${file}: Episode ${index + 1} has an invalid source URL`);
    });
  } catch (error) {
    failures.push(`${file}: ${error.message}`);
  }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified source URLs, review statuses and verse anchors for ${files.length} temple drafts.`);
}
