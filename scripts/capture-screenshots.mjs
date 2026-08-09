import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const targets = [
  { url: 'https://ai-speech-converter.vercel.app/', out: 'public/projects/ai-speech-converter.png' },
  { url: 'https://testing-hwtk.onrender.com/', out: 'public/projects/quicktalk.png' },
  { url: 'https://ai-resume-screener-system-frontend.onrender.com/', out: 'public/projects/ai-resume-screener.png' },
  { url: 'https://q-frontend-75dl.vercel.app/', out: 'public/projects/quizoma.png' },
];

mkdirSync('public/projects', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });

for (const t of targets) {
  try {
    console.log('capturing', t.url);
    await page.goto(t.url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: t.out });
    console.log('saved', t.out);
  } catch (err) {
    console.error('FAILED', t.url, err.message);
  }
}

await browser.close();
