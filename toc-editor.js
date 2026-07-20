// TOC Editor — SecureAge Central KB
// Two-panel: left = docs/ filesystem, right = sidebars.ts
// Run: npm run toc-editor   Open: http://localhost:3001

const http = require('http');
const fs   = require('fs');
const path = require('path');

const DOCS_DIR      = path.join(__dirname, 'docs');
const SIDEBARS_FILE = path.join(__dirname, 'sidebars.ts');
const PORT          = 3001;
const HTML          = path.join(__dirname, 'toc-editor.html');

// ── Frontmatter ──────────────────────────────────────────────────────────────

function parseFrontmatter(content) {
  if (!content.startsWith('---')) return {};
  const end = content.indexOf('\n---', 3);
  if (end === -1) return {};
  const result = {};
  for (const line of content.slice(4, end).split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) {
      const key = line.slice(0, colon).trim();
      const val = line.slice(colon + 1).trim().replace(/^["']|["']$/g, '');
      result[key] = val;
    }
  }
  return result;
}

// ── Scan docs/ ───────────────────────────────────────────────────────────────

function scanDir(dir, relBase) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); }
  catch { return []; }

  const items = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === '_category_.json') continue;
    const fullPath = path.join(dir, entry.name);
    const relPath  = relBase ? `${relBase}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      const catFile = path.join(fullPath, '_category_.json');
      let label = entry.name;
      if (fs.existsSync(catFile)) {
        try { label = JSON.parse(fs.readFileSync(catFile, 'utf8')).label || label; } catch {}
      }
      items.push({ id: relPath, type: 'folder', name: entry.name, label, children: scanDir(fullPath, relPath) });

    } else if (/\.(md|mdx)$/.test(entry.name)) {
      let content = '';
      try { content = fs.readFileSync(fullPath, 'utf8'); } catch { continue; }
      const fm    = parseFrontmatter(content);
      const docId = relPath.replace(/\.(md|mdx)$/, '');
      items.push({ id: docId, type: 'file', name: entry.name, label: fm.title || docId, children: [] });
    }
  }
  return items;
}

// ── Parse sidebars.ts ────────────────────────────────────────────────────────

function parseSidebarItems() {
  if (!fs.existsSync(SIDEBARS_FILE)) return [];
  const src = fs.readFileSync(SIDEBARS_FILE, 'utf8');
  // Strip TypeScript-only syntax so we can eval as JS
  const js = src
    .replace(/^import\b.*$/gm, '')
    .replace(/:\s*SidebarsConfig\b/, '')
    .replace(/\bexport\s+default\s+\w+\s*;?/, '')
    .replace(/\bsatisfies\s+[\w.]+/g, '')
    .trim();
  try {
    return (new Function(js + '\nreturn sidebars;'))().docs || [];
  } catch (e) {
    console.error('parseSidebarItems:', e.message);
    return [];
  }
}

// ── Write sidebars.ts ────────────────────────────────────────────────────────

function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }

function serializeItem(item, ind) {
  const p  = ' '.repeat(ind);
  const p1 = ' '.repeat(ind + 2);

  if (typeof item === 'string') return `${p}'${esc(item)}'`;

  if (item.type === 'doc') {
    return item.label
      ? `${p}{ type: 'doc', id: '${esc(item.id)}', label: '${esc(item.label)}' }`
      : `${p}'${esc(item.id)}'`;
  }

  if (item.type === 'category') {
    let s = `${p}{\n${p1}type: 'category',\n${p1}label: '${esc(item.label)}',\n`;
    if (item.link) {
      s += `${p1}link: { type: 'doc', id: '${esc(item.link.id)}' },\n`;
      s += `${p1}collapsed: true,\n`;
    } else if (!item.items || item.items.length === 0) {
      s += `${p1}link: { type: 'generated-index' },\n`;
    }
    s += `${p1}items: [\n`;
    for (const child of (item.items || [])) s += serializeItem(child, ind + 4) + ',\n';
    s += `${p1}],\n${p}}`;
    return s;
  }
  return '';
}

function writeSidebars(items) {
  const body = items.map(i => serializeItem(i, 4) + ',').join('\n');
  const out  = [
    `import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';`,
    ``,
    `const sidebars: SidebarsConfig = {`,
    `  docs: [`,
    body,
    `  ],`,
    `};`,
    ``,
    `export default sidebars;`,
    ``
  ].join('\n');
  fs.writeFileSync(SIDEBARS_FILE, out, 'utf8');
}

// ── HTTP server ───────────────────────────────────────────────────────────────

function readBody(req) {
  return new Promise((resolve, reject) => {
    let b = '';
    req.on('data', c => b += c);
    req.on('end', () => { try { resolve(JSON.parse(b)); } catch(e) { reject(e); } });
    req.on('error', reject);
  });
}

function json(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const url      = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  if (pathname === '/' || pathname === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(HTML, 'utf8'));
  }
  if (pathname === '/api/tree'     && req.method === 'GET')  return json(res, scanDir(DOCS_DIR, ''));
  if (pathname === '/api/sidebars' && req.method === 'GET')  return json(res, parseSidebarItems());

  if (pathname === '/api/file' && req.method === 'GET') {
    const docId = url.searchParams.get('id') || '';
    // docId is like 'cp-device/manage' — try .md then .mdx
    let content = null, filePath = null;
    for (const ext of ['.md', '.mdx']) {
      const candidate = path.join(DOCS_DIR, docId + ext);
      if (fs.existsSync(candidate)) { content = fs.readFileSync(candidate, 'utf8'); filePath = candidate; break; }
    }
    if (content === null) return json(res, { error: 'File not found' }, 404);
    return json(res, { id: docId, path: filePath, content });
  }
  if (pathname === '/api/sidebars' && req.method === 'POST') {
    try {
      const { items } = await readBody(req);
      writeSidebars(items);
      return json(res, { success: true });
    } catch(e) { return json(res, { error: e.message }, 500); }
  }

  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => {
  console.log(`\n  TOC Editor ready — http://localhost:${PORT}\n`);
  console.log('  Left panel : physical files in docs/');
  console.log('  Right panel: sidebars.ts structure');
  console.log('  Drag from left → right to add. Drag within right to reorder/nest.\n');
});
