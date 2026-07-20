/**
 * Migrates MadCap Flare .htm content files to Docusaurus Markdown.
 *
 * What it does:
 *  - Skips files where the root <html> has MadCap:conditions="Default.PrintOnly"
 *  - Skips/strips elements with Default.drafts condition
 *  - Resolves all MadCap variables from General.flvar
 *  - Strips MadCap-specific XML tags (snippetBlock, autonum, etc.)
 *  - Converts HTML → Markdown via Turndown
 *  - Converts .htm links to .md links
 *  - Copies images to static/img/
 *  - Writes _category_.json for each folder (human-readable sidebar label)
 *  - Auto-generates sidebar position from filename sort order
 */

const fs = require("fs");
const path = require("path");
const TurndownService = require("turndown");

// ── Paths ─────────────────────────────────────────────────────────────────────
const CONTENT_DIR = "C:\\Users\\syaz\\Documents\\My Projects\\phishaway-pub-administrator\\Content";
const DOCS_OUT    = "C:\\Users\\syaz\\Documents\\My Projects\\docusaurus\\phishaway-pub-administrator\\docs";
const IMG_OUT     = "C:\\Users\\syaz\\Documents\\My Projects\\docusaurus\\phishaway-pub-administrator\\static\\img";
const IMG_SRC     = path.join(CONTENT_DIR, "Resources", "Images");
const FLVAR_PATH  = "C:\\Users\\syaz\\Documents\\My Projects\\phishaway-pub-administrator\\Project\\VariableSets\\General.flvar";

// ── Load Flare variables ──────────────────────────────────────────────────────
function loadVariables(flvarPath) {
  const xml = fs.readFileSync(flvarPath, "utf8");
  const vars = {};
  const re = /Name="([^"]+)"[^>]*EvaluatedDefinition="([^"]*)"/g;
  let m;
  while ((m = re.exec(xml)) !== null) {
    vars[m[1]] = m[2];
  }
  return vars;
}
const VARIABLES = loadVariables(FLVAR_PATH);

// Folders to skip entirely
const SKIP_FOLDERS = new Set(["Resources", ".claude", "PrintOnly"]);

// Human-readable labels for each folder
const FOLDER_LABELS = {
  "getting-started": "Getting Started",
  "auto-protect":    "Auto Protect",
  "users":           "Users",
  "email":           "Email Review",
  "whitelist":       "Whitelist",
  "landing-pages":   "Landing Pages",
  "campaigns":       "Campaigns",
  "settings":        "Settings",
};

// Folder sort order (lower = higher in sidebar)
const FOLDER_ORDER = [
  "getting-started",
  "auto-protect",
  "users",
  "email",
  "whitelist",
  "landing-pages",
  "campaigns",
  "settings",
];

// ── Turndown setup ────────────────────────────────────────────────────────────
const td = new TurndownService({
  headingStyle: "atx",
  bulletListMarker: "-",
  codeBlockStyle: "fenced",
});

// Keep <table> as HTML — Markdown table conversion is fragile for complex tables
td.addRule("keepTable", {
  filter: ["table"],
  replacement: function (content, node) {
    return "\n\n" + node.outerHTML + "\n\n";
  },
});

// Strip empty paragraphs — but NOT ones that contain elements like <img>
td.addRule("emptyParagraph", {
  filter: function (node) {
    return node.nodeName === "P" && node.textContent.trim() === "" && node.children.length === 0;
  },
  replacement: () => "",
});

// Convert <p class="policy-header"> to ## heading
td.addRule("policyHeader", {
  filter: function (node) {
    return node.nodeName === "P" && node.className === "policy-header";
  },
  replacement: function (content) {
    return "\n\n## " + content.trim() + "\n\n";
  },
});

// Convert <p class="note"> to Docusaurus admonition
td.addRule("noteAdmonition", {
  filter: function (node) {
    return node.nodeName === "P" && (
      node.className === "note" || node.className === "Note"
    );
  },
  replacement: function (content, node) {
    // Strip the "Note: " prefix that comes from MadCap:autonum
    const clean = content.replace(/^\*\*Note:\s*\*\*\s*/i, "").trim();
    return "\n\n:::note\n\n" + clean + "\n\n:::\n\n";
  },
});

// Convert <p class="tip"> and similar
td.addRule("tipAdmonition", {
  filter: function (node) {
    return node.nodeName === "P" && (
      node.className === "tip" || node.className === "Tip"
    );
  },
  replacement: function (content) {
    const clean = content.replace(/^\*\*Tip:\s*\*\*\s*/i, "").trim();
    return "\n\n:::tip\n\n" + clean + "\n\n:::\n\n";
  },
});

// Convert <p class="warning"> and caution
td.addRule("warningAdmonition", {
  filter: function (node) {
    return node.nodeName === "P" && (
      node.className === "warning" || node.className === "Warning" ||
      node.className === "caution" || node.className === "Caution"
    );
  },
  replacement: function (content) {
    const clean = content.replace(/^\*\*(Warning|Caution):\s*\*\*\s*/i, "").trim();
    return "\n\n:::warning\n\n" + clean + "\n\n:::\n\n";
  },
});

// ── Inline snippets ───────────────────────────────────────────────────────────
// Utility snippets we always want to strip (never inline)
const STRIP_SNIPPETS = new Set([
  "last-updated.flsnp",
  "leave-a-feedback.flsnp",
]);

function inlineSnippets(html, baseDir) {
  return html.replace(/<MadCap:snippetBlock\s+src="([^"]+)"[^>]*\/>/gi, function (match, src) {
    const filename = path.basename(src);
    if (STRIP_SNIPPETS.has(filename)) return "";
    // Resolve snippet path relative to Content dir (snippets always live in Resources/Snippets)
    const snippetPath = path.join(CONTENT_DIR, "Resources", "Snippets", filename);
    if (!fs.existsSync(snippetPath)) return "";
    const snippetHtml = fs.readFileSync(snippetPath, "utf8");
    // Extract body content from the snippet
    const bodyMatch = snippetHtml.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    return bodyMatch ? bodyMatch[1] : snippetHtml;
  });
}

// ── Pre-processing: strip/replace MadCap XML ─────────────────────────────────
function preprocessHtml(html, baseDir) {
  // Skip PrintOnly files (check root html element)
  if (/MadCap:conditions="Default\.PrintOnly"/.test(html.substring(0, 500))) {
    return null;
  }

  // Inline snippet content before any other processing
  html = inlineSnippets(html, baseDir);

  // Replace checklist icon images with Unicode ballot box so they stay inline with text
  html = html.replace(/<img[^>]*checklist\.png[^>]*\/>\s*/gi, "☐ ");

  // Strip the "This page was last updated: <DateTopicCreated>" paragraph. DateTopicCreated
  // is a MadCap built-in variable resolved at Flare's own build time from the topic's file
  // date -- General.flvar only stores its EvaluatedDefinition as the date FORMAT string
  // ("MMMM dd, yyyy"), not an actual date, so naively resolving it renders that literal
  // format string as broken text. Docusaurus already shows its own accurate "Last updated
  // on ..." pill (see showLastUpdateTime), so this duplicate paragraph is redundant either way.
  html = html.replace(/<p[^>]*>\s*This page was last updated:[\s\S]*?<\/p>/gi, "");

  // Mark small inline icon images (width ≤ 5%) with #icon src suffix for CSS targeting.
  // Strips the style attribute so CSS handles sizing via img[src$="#icon"].
  html = html.replace(/<img\b[^>]*>/gi, function (tag) {
    const styleMatch = tag.match(/style="[^"]*width:\s*([0-9.]+)%/i);
    if (!styleMatch) return tag;
    if (parseFloat(styleMatch[1]) > 5) return tag;
    return tag
      .replace(/\bsrc="([^"#]+)"/, 'src="$1#icon"')
      .replace(/\s*style="[^"]*"/gi, "");
  });

  // Convert MadCap code snippets to <pre><code> blocks before Turndown sees them
  html = html.replace(
    /<MadCap:codeSnippet[^>]*>[\s\S]*?<MadCap:codeSnippetBody[^>]*>([\s\S]*?)<\/MadCap:codeSnippetBody>[\s\S]*?<\/MadCap:codeSnippet>/gi,
    function (match, code) {
      const clean = code.replace(/&#160;/g, " ").replace(/ /g, " ").trim();
      return "<pre><code>" + clean + "</code></pre>";
    }
  );

  // Strip elements that are ONLY for PrintOnly — no web/screen condition alongside
  // Keep elements that have ScreenOnly, Web, or Tablet in their conditions (even if also drafts)
  function shouldStrip(condAttr) {
    if (!condAttr) return false;
    const hasPrintOnly = /Default\.PrintOnly/.test(condAttr);
    const hasWebCondition = /Default\.(ScreenOnly|Web|Tablet)/.test(condAttr);
    // Strip if PrintOnly with no web condition
    if (hasPrintOnly && !hasWebCondition) return true;
    // Strip if ONLY drafts with no web condition
    const onlyDrafts = /Default\.drafts/.test(condAttr) && !hasWebCondition && !hasPrintOnly;
    return onlyDrafts;
  }

  // Strip self-closing tags
  html = html.replace(/<(\w+)([^>]+MadCap:conditions="([^"]*)"[^>]*)\/>/gi, function (m, tag, rest, cond) {
    return shouldStrip(cond) ? "" : m;
  });
  // Strip open/close element pairs
  html = html.replace(/<(\w+)([^>]+MadCap:conditions="([^"]*)"[^>]*)>([\s\S]*?)<\/\1>/gi, function (m, tag, rest, cond, inner) {
    return shouldStrip(cond) ? "" : m;
  });

  // Resolve all MadCap variables from the .flvar lookup table
  html = html.replace(/<MadCap:variable\s+name="General\.([^"]+)"\s*\/>/gi, function (match, varName) {
    return VARIABLES[varName] || VARIABLES["General." + varName] || match;
  });
  // Also handle open/close form: <MadCap:variable name="..."></MadCap:variable>
  html = html.replace(/<MadCap:variable\s+name="([^"]+)"\s*>[^<]*<\/MadCap:variable>/gi, function (match, varName) {
    const key = varName.replace(/^General\./, "");
    return VARIABLES[key] || VARIABLES[varName] || "";
  });
  // Self-closing without "General." prefix
  html = html.replace(/<MadCap:variable\s+name="([^"]+)"\s*\/>/gi, function (match, varName) {
    const key = varName.replace(/^General\./, "");
    return VARIABLES[key] || VARIABLES[varName] || "";
  });

  // Strip snippet blocks entirely
  html = html.replace(/<MadCap:snippetBlock[^>]*\/>/gi, "");
  html = html.replace(/<MadCap:snippetBlock[^>]*>[\s\S]*?<\/MadCap:snippetBlock>/gi, "");

  // Strip MadCap:autonum — the admonition Turndown rule adds its own label
  html = html.replace(/<MadCap:autonum>[^<]*<\/MadCap:autonum>/gi, "");
  html = html.replace(/\s*MadCap:autonum="[^"]*"/gi, "");

  // Convert .htm links to .md links
  html = html.replace(/href="([^"#]*?)\.htm(#[^"]*)?"([^>]*)>/gi, function (match, file, anchor, rest) {
    const mdLink = file.replace(/.*\//, "") + ".md" + (anchor || "");
    return `href="${mdLink}"${rest}>`;
  });

  // Strip all remaining MadCap namespace attributes
  html = html.replace(/\s*MadCap:[a-zA-Z]+="[^"]*"/gi, "");

  // Strip XML declaration and namespaces
  html = html.replace(/<\?xml[^>]*\?>/gi, "");
  html = html.replace(/xmlns:[^=]+="[^"]*"/gi, "");
  html = html.replace(/xmlns="[^"]*"/gi, "");

  // Extract body content only
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (bodyMatch) {
    html = bodyMatch[1];
  }

  // Fix HTML for MDX compatibility (MDX requires valid JSX/self-closed void elements)
  // Self-close void elements
  html = html.replace(/<(col|br|hr|img|input|link|meta)(\s[^>]*)?>(?!\/)/gi,
    (m, tag, attrs) => `<${tag}${attrs || ""} />`);
  // Strip mc-table-style from inline styles (MDX can't parse url() with single quotes)
  html = html.replace(/mc-table-style:\s*url\('[^']*'\);\s*/gi, "");
  // Strip MadCap table CSS classes (they reference an external stylesheet not in Docusaurus)
  html = html.replace(/\s*class="TableStyle-[^"]*"/gi, "");
  // Strip cellspacing/cellpadding (invalid in HTML5, cause MDX warnings)
  html = html.replace(/\s*cellspacing="\d+"/gi, "");
  html = html.replace(/\s*cellpadding="\d+"/gi, "");

  return html.trim();
}

// ── Extract title from h1 ─────────────────────────────────────────────────────
function extractTitle(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!m) return null;
  return m[1].replace(/<[^>]+>/g, "").trim();
}

// ── Convert one file ─────────────────────────────────────────────────────────
function convertFile(srcPath, destPath, position) {
  const raw = fs.readFileSync(srcPath, "utf8");
  const html = preprocessHtml(raw);
  if (html === null) return false; // PrintOnly — skip

  const title = extractTitle(html);

  // Fix relative image paths before Turndown sees them
  const fixedHtml = html.replace(/src="[^"]*\/Images\/([^"]+)"/gi, 'src="/img/$1"');

  let md = td.turndown(fixedHtml);

  // Post-process: fix raw HTML tables that Turndown re-serialized as HTML5
  // MDX requires self-closed void elements — Turndown's outerHTML drops the /
  // Strip trailing " /" from attrs to avoid double-slash when tag is already self-closed
  md = md.replace(/<(col|br|hr|img|input)(\s[^>]*)?>/gi,
    (m, tag, attrs) => {
      const clean = (attrs || "").replace(/\s*\/$/, "");
      return `<${tag}${clean} />`;
    });

  // Clean up excessive blank lines
  md = md.replace(/\n{3,}/g, "\n\n").trim();

  // Build frontmatter
  // Preserve a manually-set last_update date across re-migrations. Once a date
  // exists in the previous output, keep it instead of resetting to file mtime --
  // e.g. release notes carry an officially published date that rarely matches
  // when the .htm file itself was last saved. PRESERVED_DATES is snapshotted
  // before the docs/ cleanup step wipes the previous output (see below).
  const relDestPath = path.relative(DOCS_OUT, destPath).split(path.sep).join("/");
  let lastUpdated = PRESERVED_DATES.get(relDestPath);
  if (!lastUpdated) {
    const mtime = fs.statSync(srcPath).mtime;
    lastUpdated = mtime.toISOString().slice(0, 10); // YYYY-MM-DD
  }
  const frontmatter = [
    "---",
    title ? `title: "${title.replace(/"/g, "'")}"` : null,
    `sidebar_position: ${position}`,
    "last_update:",
    `  date: ${lastUpdated}`,
    "---",
    "",
  ].filter(Boolean).join("\n");

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, frontmatter + "\n" + md + "\n", "utf8");
  return true;
}

// ── Copy images ───────────────────────────────────────────────────────────────
// Filenames reserved for site chrome (sidebar caret/collapse icons, nav logo) that
// happen to collide with unrelated MadCap content images of the same name.
// "download.png" exists both as a small 14x14 sidebar chevron icon AND as an
// unrelated ~6KB screenshot referenced nowhere in content under
// Resources/Images/download.png -- never let the MadCap copy win.
const RESERVED_CHROME_ASSETS = new Set(["download.png", "caret.png"]);

function copyImages() {
  if (!fs.existsSync(IMG_SRC)) return;
  fs.mkdirSync(IMG_OUT, { recursive: true });
  let count = 0;

  function copyDir(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        copyDir(path.join(dir, entry.name));
      } else if (RESERVED_CHROME_ASSETS.has(entry.name.toLowerCase())) {
        // skip -- would clobber the site's own chrome icon of the same name
      } else if (/\.(png|jpg|jpeg|gif|svg|ico|webp)$/i.test(entry.name)) {
        fs.copyFileSync(path.join(dir, entry.name), path.join(IMG_OUT, entry.name));
        count++;
      }
    }
  }

  copyDir(IMG_SRC);
  console.log(`  Copied ${count} images to static/img/`);
}

// ── Walk and convert ──────────────────────────────────────────────────────────
function walk(srcDir, destDir) {
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  const htmFiles = entries
    .filter(e => e.isFile() && /\.html?$/i.test(e.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  let written = 0, skipped = 0;
  htmFiles.forEach((entry, i) => {
    const srcPath  = path.join(srcDir, entry.name);
    const destName = entry.name.replace(/\.html?$/i, ".md");
    const destPath = path.join(destDir, destName);
    const ok = convertFile(srcPath, destPath, i + 1);
    if (ok) written++; else skipped++;
  });

  // Write _category_.json
  const folderName = path.basename(destDir);
  const label = FOLDER_LABELS[folderName] || folderName
    .replace(/-/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase());
  const position = FOLDER_ORDER.indexOf(folderName);
  const categoryJson = {
    label,
    position: position >= 0 ? position + 1 : 99,
    link: { type: "generated-index" },
  };
  if (written > 0) {
    fs.mkdirSync(destDir, { recursive: true });
    fs.writeFileSync(
      path.join(destDir, "_category_.json"),
      JSON.stringify(categoryJson, null, 2),
      "utf8"
    );
  }

  // Recurse into subfolders
  const subDirs = entries.filter(e => e.isDirectory() && !SKIP_FOLDERS.has(e.name));
  for (const sub of subDirs) {
    const result = walk(
      path.join(srcDir, sub.name),
      path.join(destDir, sub.name)
    );
    written  += result.written;
    skipped  += result.skipped;
  }

  return { written, skipped };
}

// ── Snapshot existing last_update dates before wiping docs/ ──────────────────
// Lets convertFile() preserve a manually-edited date across re-migrations
// instead of resetting it to the source .htm file's mtime every run.
const PRESERVED_DATES = new Map();
(function snapshotDates(dir, base) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      snapshotDates(full, rel);
    } else if (entry.name.endsWith(".md")) {
      const content = fs.readFileSync(full, "utf8");
      const m = content.match(/^last_update:\s*\n\s*date:\s*(\S+)/m);
      if (m) PRESERVED_DATES.set(rel, m[1]);
    }
  }
})(DOCS_OUT, "");

// ── Main ──────────────────────────────────────────────────────────────────────
console.log("Migrating MadCap Flare → Docusaurus...\n");

// Clear previous docs output (keep intro.mdx and tutorial folders for now)
if (fs.existsSync(DOCS_OUT)) {
  for (const entry of fs.readdirSync(DOCS_OUT, { withFileTypes: true })) {
    if (entry.isDirectory() && !entry.name.startsWith("tutorial")) {
      fs.rmSync(path.join(DOCS_OUT, entry.name), { recursive: true, force: true });
    } else if (entry.isFile() && !["intro.mdx", "intro.module.css"].includes(entry.name)) {
      fs.unlinkSync(path.join(DOCS_OUT, entry.name));
    }
  }
}

const topLevel = fs.readdirSync(CONTENT_DIR, { withFileTypes: true });
let total = { written: 0, skipped: 0 };

for (const entry of topLevel) {
  if (!entry.isDirectory()) continue;
  if (SKIP_FOLDERS.has(entry.name)) continue;

  const srcFolder  = path.join(CONTENT_DIR, entry.name);
  const destFolder = path.join(DOCS_OUT, entry.name);
  const result = walk(srcFolder, destFolder);
  total.written  += result.written;
  total.skipped  += result.skipped;
  console.log(`  ${entry.name}: ${result.written} converted, ${result.skipped} skipped`);
}

// Loose .htm files directly under Content/ that are referenced by TOC.fltoc
// but live outside any topic folder (Home.htm is handled separately as intro.mdx).
const TOP_LEVEL_FILES = [
  "feedback.htm",
  "devices.htm",
];
for (const filename of TOP_LEVEL_FILES) {
  const srcPath = path.join(CONTENT_DIR, filename);
  if (!fs.existsSync(srcPath)) continue;
  const destPath = path.join(DOCS_OUT, filename.replace(/\.htm$/, ".md"));
  const ok = convertFile(srcPath, destPath, 1);
  if (ok) total.written++; else total.skipped++;
  console.log(`  ${filename}: ${ok ? "converted" : "skipped"}`);
}

copyImages();
console.log(`\nDone. ${total.written} files written, ${total.skipped} skipped (PrintOnly).`);
