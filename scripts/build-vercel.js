const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist');

const EXCLUDED_NAMES = new Set([
  '.git',
  '.gitignore',
  '.DS_Store',
  'dist',
  'node_modules',
  'demo',
  'doc',
  'public',
  'scripts',
  'screenshots',
  'server.js',
  'netlify.toml',
  '_headers',
  'vercel.json',
  'package.json',
  'package-lock.json',
  'PLAN.md',
  'QA_SECURITY_TEST_REPORT.md',
  'readme.md',
  'screenshot-home.png',
  'screenshot-home-v2.png',
  'screenshot-home-v3.png',
]);

function copyEntry(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry === '.DS_Store') continue;
      copyEntry(path.join(src, entry), path.join(dest, entry));
    }
    return;
  }
  fs.copyFileSync(src, dest);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let copiedCount = 0;
for (const entry of fs.readdirSync(ROOT)) {
  if (EXCLUDED_NAMES.has(entry)) continue;
  copyEntry(path.join(ROOT, entry), path.join(OUT, entry));
  copiedCount += 1;
}

const required = [
  'index.html',
  '404.html',
  '_astro/Layout.BgT8wDMR.css',
  'css/bundle.min.css',
  'js/atlas-loader.js',
  'images/ovella.jpg',
  'favicon.ico',
  'about/index.html',
  'contact/index.html',
  'experience/index.html',
  'process/index.html',
  'prototypes/index.html',
  'skills/index.html',
  'testimonials/index.html',
  'case-studies/meax-delivery-marketplace/index.html',
  'case-studies/112-veterinarios-saas/index.html',
  'case-studies/qma-system-medtech-saas/index.html',
  'case-studies/el-manantial-hoa-proptech/index.html',
  'case-studies/team1-display-inventory-erp/index.html',
  'case-studies/time-for-tea-hk/index.html',
  'case-studies/industrial-cutting-tools-usa/index.html',
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
];

const missing = required.filter((rel) => !fs.existsSync(path.join(OUT, rel)));
if (missing.length > 0) {
  console.error('Vercel static build missing required files:', missing);
  process.exit(1);
}

console.log(`Vercel static build complete: copied ${copiedCount} top-level entries to dist/`);
