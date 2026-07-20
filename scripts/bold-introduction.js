/**
 * bold-introduction.js
 *
 * For every MadCap .htm file that contains <p class="introduction">,
 * finds the corresponding Docusaurus .md file and bolds the matching line.
 *
 * Matching strategy:
 * 1. Extract the plain text of each <p class="introduction"> from the .htm file.
 * 2. Find the corresponding .md file (same relative path, .htm → .md).
 * 3. In the .md file, find a line whose plain-text content matches that text.
 * 4. Wrap the line content in ** ** (bold), preserving leading whitespace.
 */

const fs = require('fs');
const path = require('path');

const FLARE_CONTENT = 'C:/Users/syaz/Documents/My Projects/phishaway-pub-administrator/Content';
const DOCS_DIR = path.join(__dirname, '..', 'docs');

// Strip HTML tags and decode common entities to get plain text
function stripHtml(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#160;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Extract all <p class="introduction"> text values from an .htm file
function extractIntroTexts(htmPath) {
  const html = fs.readFileSync(htmPath, 'utf8');
  const results = [];
  const re = /<p[^>]+class="[^"]*introduction[^"]*"[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const text = stripHtml(m[1]);
    if (text) results.push(text);
  }
  return results;
}

// Given a plain-text intro string, find the line index in mdLines that matches it.
// Strips markdown bold markers and inline code for comparison.
function findLineIndex(mdLines, introText) {
  const needle = introText.toLowerCase().replace(/\s+/g, ' ').trim();
  for (let i = 0; i < mdLines.length; i++) {
    const line = mdLines[i]
      .replace(/\*\*/g, '')   // strip existing bold
      .replace(/`[^`]+`/g, m => m.replace(/`/g, '').trim()) // strip inline code ticks for comparison
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    if (line === needle) return i;
  }
  return -1;
}

// Bold a markdown line: wraps non-empty content with **
// If the line is already fully bolded, leave it.
function boldLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return line;
  // Already bolded?
  if (/^\*\*.*\*\*$/.test(trimmed)) return line;
  // Preserve leading whitespace
  const leading = line.match(/^(\s*)/)[1];
  return `${leading}**${trimmed}**`;
}

// Find matching .md file for a .htm source path
function findMdPath(htmPath) {
  // e.g. .../Content/sa-users/add.htm → docs/sa-users/add.md
  const rel = path.relative(FLARE_CONTENT, htmPath);
  const mdRel = rel.replace(/\.html?$/i, '.md');
  const mdPath = path.join(DOCS_DIR, mdRel);
  return fs.existsSync(mdPath) ? mdPath : null;
}

// --- Main ---

const htmFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.html?$/i.test(entry.name)) htmFiles.push(full);
  }
}
walk(FLARE_CONTENT);

let totalFiles = 0, totalLines = 0, skipped = 0;

for (const htmPath of htmFiles) {
  const introTexts = extractIntroTexts(htmPath);
  if (introTexts.length === 0) continue;

  const mdPath = findMdPath(htmPath);
  if (!mdPath) {
    skipped++;
    continue;
  }

  let mdContent = fs.readFileSync(mdPath, 'utf8');
  const mdLines = mdContent.split('\n');
  let changed = false;

  for (const introText of introTexts) {
    const idx = findLineIndex(mdLines, introText);
    if (idx === -1) continue;
    const newLine = boldLine(mdLines[idx]);
    if (newLine !== mdLines[idx]) {
      mdLines[idx] = newLine;
      changed = true;
      totalLines++;
    }
  }

  if (changed) {
    fs.writeFileSync(mdPath, mdLines.join('\n'), 'utf8');
    totalFiles++;
    const rel = path.relative(DOCS_DIR, mdPath);
    console.log(`  updated: ${rel} (${introTexts.length} intro line(s))`);
  }
}

console.log(`\nDone. Updated ${totalLines} line(s) across ${totalFiles} file(s). Skipped ${skipped} .htm files with no matching .md.`);
