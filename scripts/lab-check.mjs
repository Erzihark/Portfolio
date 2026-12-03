// Lab check: run Lighthouse 3 times on the built site with applied mobile throttling
// (4x CPU slowdown, slow 4G), take the median, and fail when a budget is broken.
// Use: yarn lab   (it builds first). Needs Chrome on this machine.
import { spawn, execSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 4330;
const RUNS = 3;
const PAGES = ['/', '/en/'];
// Budgets. LCP and CLS use the Core Web Vitals "good" limits.
const BUDGET = { lcp: 2500, tbt: 800, cls: 0.1, a11y: 95 };

const out = mkdtempSync(join(tmpdir(), 'lab-'));
const server = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { shell: true, stdio: 'ignore' });

async function waitForServer() {
    for (let i = 0; i < 60; i++) {
        try {
            if ((await fetch(`http://localhost:${PORT}/`)).ok) return;
        } catch {
            /* The server is not up yet. */
        }
        await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error('The preview server did not start.');
}

function runLighthouse(url, file) {
    execSync(
        `npx --yes lighthouse@12 ${url} --quiet --throttling-method=devtools ` +
            `--only-categories=performance,accessibility --chrome-flags="--headless=new" ` +
            `--output=json --output-path="${file}"`,
        { stdio: 'ignore' }
    );
    const r = JSON.parse(readFileSync(file, 'utf8'));
    const a = r.audits;
    return {
        lcp: a['largest-contentful-paint'].numericValue,
        tbt: a['total-blocking-time'].numericValue,
        cls: a['cumulative-layout-shift'].numericValue,
        a11y: r.categories.accessibility.score * 100
    };
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

let failed = false;
try {
    await waitForServer();
    for (const page of PAGES) {
        const runs = [];
        for (let i = 0; i < RUNS; i++) {
            runs.push(runLighthouse(`http://localhost:${PORT}${page}`, join(out, `${page.replace(/\W/g, '_')}-${i}.json`)));
        }
        const m = Object.fromEntries(Object.keys(BUDGET).map((k) => [k, median(runs.map((r) => r[k]))]));
        const bad = [];
        if (m.lcp > BUDGET.lcp) bad.push(`LCP ${Math.round(m.lcp)} ms > ${BUDGET.lcp}`);
        if (m.tbt > BUDGET.tbt) bad.push(`TBT ${Math.round(m.tbt)} ms > ${BUDGET.tbt}`);
        if (m.cls > BUDGET.cls) bad.push(`CLS ${m.cls.toFixed(3)} > ${BUDGET.cls}`);
        if (m.a11y < BUDGET.a11y) bad.push(`a11y ${m.a11y} < ${BUDGET.a11y}`);
        console.log(
            `${page.padEnd(5)} LCP ${Math.round(m.lcp)} ms | TBT ${Math.round(m.tbt)} ms | ` +
                `CLS ${m.cls.toFixed(3)} | a11y ${m.a11y} | ${bad.length ? 'FAIL: ' + bad.join(', ') : 'OK'}`
        );
        if (bad.length) failed = true;
    }
} finally {
    // On Windows, kill the whole process tree of the preview server.
    if (process.platform === 'win32') execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: 'ignore' });
    else server.kill();
}
console.log(`Reports: ${out}`);
process.exit(failed ? 1 : 0);
