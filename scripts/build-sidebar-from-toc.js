/**
 * Generates sidebars.ts from the MadCap Flare TOC.fltoc file, so the
 * Docusaurus sidebar mirrors the curated navigation authored in Flare
 * instead of a flat per-folder listing.
 *
 * Writes the result to sidebars-generated.ts for review — copy it over
 * sidebars.ts once you've checked it (this never overwrites sidebars.ts
 * directly, since manual edits made via the TOC editor would be lost).
 *
 * Re-run this whenever TOC.fltoc changes in MadCap Flare.
 *
 * Run: node scripts/build-sidebar-from-toc.js
 */

const fs = require("fs");
const path = require("path");

const TOC_PATH = "C:\\Users\\syaz\\Documents\\My Projects\\phishaway-pub-administrator\\Project\\TOCs\\TOC.fltoc";
const DOCS_DIR = path.join(__dirname, "..", "docs");
const OUT_PATH = path.join(__dirname, "..", "sidebars-generated.ts");

const xml = fs.readFileSync(TOC_PATH, "utf8");

// Tokenize <TocEntry ...> / <TocEntry ... /> / </TocEntry>
const tagRe = /<TocEntry\b([\s\S]*?)>|<\/TocEntry>/g;
let m;
const root = { children: [] };
const stack = [root];

while ((m = tagRe.exec(xml)) !== null) {
  const full = m[0];
  if (full === "</TocEntry>") {
    stack.pop();
    continue;
  }
  const attrsStr = m[1];
  const selfClosing = /\/\s*$/.test(attrsStr);
  const attrs = {};
  const attrRe = /([\w:]+)="([^"]*)"/g;
  let am;
  while ((am = attrRe.exec(attrsStr)) !== null) {
    attrs[am[1]] = am[2];
  }
  const node = { title: attrs.Title, link: attrs.Link, children: [] };
  stack[stack.length - 1].children.push(node);
  if (!selfClosing) stack.push(node);
}

// Index every migrated doc by its id (relative path, no extension)
const allDocs = new Set();
function walkDocs(dir, base) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) walkDocs(path.join(dir, entry.name), rel);
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) {
      allDocs.add(rel.replace(/\.mdx?$/, ""));
    }
  }
}
walkDocs(DOCS_DIR, "");

function linkToId(link) {
  return link.replace(/^\/Content\//, "").replace(/\.html?$/i, "");
}

const missing = [];
function resolveId(link) {
  const id = linkToId(link);
  if (!allDocs.has(id)) {
    missing.push({ link, id });
    return null;
  }
  return id;
}

function getDocTitle(id) {
  const mdPath = path.join(DOCS_DIR, id + ".md");
  const mdxPath = path.join(DOCS_DIR, id + ".mdx");
  const p = fs.existsSync(mdPath) ? mdPath : mdxPath;
  const content = fs.readFileSync(p, "utf8");
  const tm = content.match(/^title:\s*"?(.*?)"?\s*$/m);
  return tm ? tm[1] : id;
}

const PLACEHOLDER = "[%=System.LinkedTitle%]";

function convert(node) {
  const hasChildren = node.children.length > 0;
  const hasLink = !!node.link;
  const isPlaceholderTitle = node.title === PLACEHOLDER;

  if (!hasChildren) {
    if (!hasLink) return null;
    const id = resolveId(node.link);
    if (!id) return null;
    if (isPlaceholderTitle) return { kind: "doc-ref", id };
    return { kind: "doc-labeled", id, label: node.title };
  }

  const items = node.children.map(convert).filter(Boolean);
  const label = isPlaceholderTitle && hasLink ? getDocTitle(resolveId(node.link) || "") : node.title;
  if (hasLink) {
    const id = resolveId(node.link);
    return { kind: "category-linked", label, id, items };
  }
  return { kind: "category", label, items };
}

const sidebarItems = root.children.map(convert).filter(Boolean);

function serialize(item, indent) {
  const pad = "  ".repeat(indent);
  const pad1 = "  ".repeat(indent + 1);
  if (item.kind === "doc-ref") {
    return `${pad}${JSON.stringify(item.id)},`;
  }
  if (item.kind === "doc-labeled") {
    return `${pad}{ type: 'doc', id: ${JSON.stringify(item.id)}, label: ${JSON.stringify(item.label)} },`;
  }
  if (item.kind === "category") {
    const inner = item.items.map(i => serialize(i, indent + 1)).join("\n");
    return `${pad}{\n${pad1}type: 'category',\n${pad1}label: ${JSON.stringify(item.label)},\n${pad1}items: [\n${inner}\n${pad1}],\n${pad}},`;
  }
  if (item.kind === "category-linked") {
    const inner = item.items.map(i => serialize(i, indent + 1)).join("\n");
    const linkPart = item.id
      ? `{ type: 'doc', id: ${JSON.stringify(item.id)} }`
      : `{ type: 'generated-index' }`;
    return `${pad}{\n${pad1}type: 'category',\n${pad1}label: ${JSON.stringify(item.label)},\n${pad1}link: ${linkPart},\n${pad1}collapsed: true,\n${pad1}items: [\n${inner}\n${pad1}],\n${pad}},`;
  }
  return "";
}

const body = sidebarItems.map(i => serialize(i, 2)).join("\n");

const output = `import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    { type: 'doc', id: 'intro', label: 'Home' },
${body}
  ],
};

export default sidebars;
`;

fs.writeFileSync(OUT_PATH, output, "utf8");

console.log(`Parsed ${sidebarItems.length} top-level TOC entries.`);
console.log(`Missing (TOC link with no matching migrated doc): ${missing.length}`);
for (const mi of missing) console.log(`  ${mi.link}  ->  ${mi.id}`);

const referenced = new Set();
(function collectLinks(node) {
  if (node.link) referenced.add(linkToId(node.link));
  node.children.forEach(collectLinks);
})(root);

const unreferenced = [...allDocs].filter(id => !referenced.has(id) && id !== "intro");
console.log(`\nMigrated docs NOT referenced by TOC.fltoc (orphan pages, only reachable via inline links): ${unreferenced.length}`);
for (const u of unreferenced) console.log(`  ${u}`);

console.log(`\nWrote ${OUT_PATH}\nReview it, then copy it over sidebars.ts.`);
