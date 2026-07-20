// inject-last-update.js
// For each .md file in docs/, finds the matching .htm in MadCap Content/,
// reads its last-modified date, and injects `last_update: date:` into frontmatter.
//
// Run: node scripts/inject-last-update.js

const fs   = require('fs');
const path = require('path');

const DOCS_DIR    = path.join(__dirname, '..', 'docs');
const MADCAP_DIR  = path.join('C:\\Users\\syaz\\Documents\\My Projects\\phishaway-pub-administrator\\Content');

function getMdFiles(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...getMdFiles(path.join(dir, entry.name), rel));
    } else if (/\.(md|mdx)$/.test(entry.name)) {
      results.push({ full: path.join(dir, entry.name), rel });
    }
  }
  return results;
}

function findHtm(relMd) {
  // Strip .md/.mdx extension, try .htm/.html in matching subfolder
  const base = relMd.replace(/\.(md|mdx)$/, '');
  for (const ext of ['.htm', '.html']) {
    const candidate = path.join(MADCAP_DIR, base + ext);
    if (fs.existsSync(candidate)) return candidate;
    const candidate2 = path.join(MADCAP_DIR, base.replace(/\//g, path.sep) + ext);
    if (fs.existsSync(candidate2)) return candidate2;
  }
  return null;
}

function formatDate(d) {
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function injectFrontmatter(content, dateStr) {
  // Already has last_update? skip
  if (/^last_update:/m.test(content)) return null;

  if (content.startsWith('---')) {
    // Has frontmatter — insert last_update before closing ---
    const end = content.indexOf('\n---', 3);
    if (end === -1) return null;
    const before = content.slice(0, end);
    const after  = content.slice(end);
    return `${before}\nlast_update:\n  date: ${dateStr}${after}`;
  } else {
    // No frontmatter — add one
    return `---\nlast_update:\n  date: ${dateStr}\n---\n\n${content}`;
  }
}

let updated = 0, skipped = 0, noMatch = 0;

for (const { full, rel } of getMdFiles(DOCS_DIR)) {
  // Skip home page
  if (rel === 'intro.mdx' || rel === 'intro.md') { skipped++; continue; }

  const htmPath = findHtm(rel);
  if (!htmPath) { noMatch++; continue; }

  const stat    = fs.statSync(htmPath);
  const dateStr = formatDate(stat.mtime);
  const content = fs.readFileSync(full, 'utf8');
  const updated_content = injectFrontmatter(content, dateStr);

  if (updated_content === null) { skipped++; continue; }

  fs.writeFileSync(full, updated_content, 'utf8');
  console.log(`✓  ${rel}  →  ${dateStr}`);
  updated++;
}

console.log(`\nDone. Updated: ${updated}, Skipped: ${skipped}, No matching .htm: ${noMatch}`);
