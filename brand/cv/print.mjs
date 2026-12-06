// Prints the CV (brand/cv/index.html) to the two PDFs the site serves, with headless Chrome:
//   npm run cv
// Chrome or Edge is looked up in the usual places; set CHROME_PATH to use another browser.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../../public/assets/files');
const page = pathToFileURL(join(here, 'index.html')).href;

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const chrome = candidates.find((path) => path && existsSync(path));
if (!chrome) {
  console.error('No Chrome or Edge found: set CHROME_PATH.');
  process.exit(1);
}

// A throwaway profile, so that a Chrome already open is left alone.
const profile = mkdtempSync(join(tmpdir(), 'cv-chrome-'));
try {
  for (const lang of ['fr', 'en']) {
    const pdf = join(out, `CV_Valentin_Virot_2027_${lang.toUpperCase()}.pdf`);
    execFileSync(chrome, [
      '--headless',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${profile}`,
      '--no-pdf-header-footer',
      // Leaves time for the fonts and the survey profile before printing.
      '--virtual-time-budget=10000',
      `--print-to-pdf=${pdf}`,
      `${page}?lang=${lang}`,
    ]);
    console.log('printed', pdf);
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
