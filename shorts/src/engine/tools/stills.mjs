// ENGINE tool: render many stills in one browser session (fast contact sheets on your own computer).
// usage: VIDEO=<id> node src/engine/tools/stills.mjs <outDir> <step seconds | comma list of seconds> [Preview|Video]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [outDir, spec = '0.5', comp = 'Preview'] = process.argv.slice(2);
const v = process.env.VIDEO || '01_example';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), webpackOverride: (c) => ({...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve('src/videos', v)}}})});
const exe = process.env.BROWSER_EXE;   // optional: a local Chrome / headless shell (e.g. on a cloud machine)
const gl = process.env.GL || undefined;
const browser = await openBrowser('chrome', {...(exe ? {browserExecutable: exe} : {}), chromiumOptions: gl ? {gl} : {}});
const composition = await selectComposition({serveUrl, id: comp, puppeteerInstance: browser});
const frames = spec.includes(',') ? spec.split(',').map((s) => Math.round(+s * 30)) : Array.from({length: Math.ceil(composition.durationInFrames / (+spec * 30))}, (_, i) => Math.round(i * +spec * 30));
fs.mkdirSync(outDir, {recursive: true});
for (const f of frames.filter((f) => f < composition.durationInFrames)) {
  const out = path.join(outDir, `f${String(f).padStart(5, '0')}.jpg`);
  await renderStill({composition, serveUrl, output: out, frame: f, imageFormat: 'jpeg', jpegQuality: 85, puppeteerInstance: browser, ...(exe ? {browserExecutable: exe} : {}), chromiumOptions: gl ? {gl} : {}});
  process.stdout.write(`${f} `);
}
await browser.close({silent: true}); console.log('\ndone', frames.length);
