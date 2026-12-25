import { copyFile, lstat, mkdir, readFile, readdir, rename, stat, writeFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const destination = path.join(root, 'dist');
const required = ['src/map-controls.js','src/map-villains.js','src/concept-focus.js','src/concept-focus.css','src/field-writing.js','src/game-motion.js','src/field-quests.js','src/field-quest-state.js','src/field-world-effects.js','src/field-clock.js','src/field-life-play.js','src/field-observation-scenes.js','src/field-plant-scenes.js','src/field-autoplay.js','src/choice-lock.js','src/field-story-scenes.js','src/field-notebook.js','src/field-notebook.css','src/field-specimen-3d.js','vendor/three-gltf-0.170.0.min.js','vendor/THREE-LICENSE.md','assets/fonts/NanumPenScript-OFL.txt','index.html','src/game-app.js','src/game-model.js','src/game-records.js','src/game-assets.js','src/game-metadata.js','src/game.css','src/game-info.js','src/game-audio.js','src/game-settings.js','src/settings-content.js','src/ui-icons.js','src/field-concepts.js','src/field-cinema.js','src/field-companion.js','src/field-certificate.js','src/field-record-art.js','src/field-model.js','src/field-content.js','src/field-flow.js','src/field-scenes.js','src/field-room-scenes.js','src/field-dialogs.js','src/voice-lines.js','src/expedition.js','src/adventure-core.js','src/adventure-export.js','src/inquiry-core.js','vendor/phaser-3.90.0.min.js','vendor/PHASER-LICENSE.md','assets/fonts/NanumSquareNeo-OFL.txt','assets/audio/KENNEY-INTERFACE-LICENSE.txt','assets/audio/KENNEY-IMPACT-LICENSE.txt'];
const sourceOnly = new Set(['source','raw','raw-png','originals','original-downloads']);
const assetExtension = /\.(?:png|webp|svg|jpe?g|gif|avif|ico|woff2?|mp4|webm|wav|mp3|glb)$/i;
const dryRun = process.argv.includes('--dry-run');

async function exists(file) {
  try {return (await stat(file)).isFile();} catch {return false;}
}
async function filesWithin(directory, prefix = '', inspectOutput = false) {
  let entries;
  try {entries = await readdir(directory,{withFileTypes:true});} catch (error) {if(error.code === 'ENOENT')return [];throw error;}
  const files = [];
  for (const entry of entries) {
    const relative = prefix + entry.name;
    // Never follow links or include working originals in a release package.
    if (entry.isSymbolicLink()) {if(inspectOutput)throw new Error(`Refusing linked output path: ${relative}`);continue;}
    if (!inspectOutput && (entry.name.startsWith('.') || sourceOnly.has(entry.name.toLowerCase()))) continue;
    if (entry.isDirectory()) files.push(...await filesWithin(path.join(directory,entry.name),relative+'/',inspectOutput));
    else if (entry.isFile()) files.push(relative);
  }
  return files;
}
function patternFor(reference) {
  if (reference.split('/').some(part => part === '..' || sourceOnly.has(part.toLowerCase()))) throw new Error(`Source-only or unsafe asset reference: ${reference}`);
  return new RegExp('^'+reference.split('*').map(part => part.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('[^/]*')+'$');
}

required.push('src/science-settings.css','src/map-villain-patrol.js','src/map-attack-control.js','src/map-finale.js','src/map-encounters.js','src/village-encounters.js','src/game-bootstrap.js','src/game-network.js','src/game-shell.css','src/field-preview.js','src/field-mission-data.js','offline-config.json','manifest.webmanifest');
const generated=new Map([['offline-config.json',Buffer.from('{"enabled":true}\n')]]);
required.push('src/glass-ui.css','src/character-dialogue.js','src/character-dialogue.css','src/dialogue-cast.js');
required.push('src/reward-cards.js','src/reward-cards.css','src/reward-card-set.js');
required.push('src/layout-balance.css');
required.push('src/korean-linebreak.css','src/certificate.css','src/certificate-png.js','src/certificate-wax.js');
required.push('src/game-shell.js','src/back-guard.js','src/room-time-controls.js','src/doto-voice.js','src/map-door-layout.js');
const runtime = [...new Set(required)];
for (const relative of required) if (!await exists(path.join(root,relative))) throw new Error(`Required runtime file missing: ${relative}`);
const availableAssets = (await filesWithin(path.join(root,'assets'),'assets/')).filter(relative => assetExtension.test(relative));
const selectedAssets = new Set();
for (const relative of runtime) {
  // Templates such as scene-${String(n + 1).padStart(2,'0')}.webp become
  // a bounded filename pattern. No application code is executed by this build.
  const source = (await readFile(path.join(root,relative),'utf8')).replace(/\$\{[^}]*\}/g,'*');
  if (/\.(?:css|js|html)$/.test(relative)&&/\b(?:Jua|jua-[a-z]+-400\.woff2)\b/i.test(source)) throw new Error(`Use NanumSquareNeo instead of Jua: ${relative}`);
  const references = new Set(source.match(/\bassets\/[A-Za-z0-9_./*\-]+\.(?:png|webp|svg|jpe?g|gif|avif|ico|woff2?|mp4|webm|wav|mp3|glb)\b/gi) || []);
  for (const reference of references) {
    const pattern = patternFor(reference);
    const matches = availableAssets.filter(asset => pattern.test(asset));
    if (!matches.length) throw new Error(`Asset referenced by ${relative} is missing: ${reference}`);
    for (const asset of matches) selectedAssets.add(asset);
  }
  // Catch missing local scripts/styles, including newly added runtime files.
  for (const match of source.matchAll(/(?:src|href)=["'](?:\.\/)?([^"'#?]+\.(?:js|css))["']/g)) {
    if (!runtime.includes(match[1])) throw new Error(`Runtime file referenced by ${relative} is not packaged: ${match[1]}`);
  }
  for (const match of source.matchAll(/(?:from\s*|import\s*)["']\.\/([^"']+\.js)["']/g)) {
    const module = path.posix.join(path.posix.dirname(relative), match[1]);
    if (!runtime.includes(module)) throw new Error(`Module imported by ${relative} is not packaged: ${module}`);
  }
}
const selected = [...runtime,...selectedAssets].sort();
const entries = [];
for (const relative of selected) {
  const content=generated.get(relative)||await readFile(path.join(root,relative));
  entries.push({path:relative,bytes:content.length,sha256:createHash('sha256').update(content).digest('hex')});
}
const totalBytes = entries.reduce((sum,entry) => sum+entry.bytes,0);
const template=await readFile(path.join(root,'scripts/service-worker-template.js'),'utf8');
const cacheVersion=createHash('sha256').update(template).update(JSON.stringify(entries)).digest('hex').slice(0,20);
const worker=template.replace('__CACHE_VERSION__',JSON.stringify(cacheVersion)).replace('__CACHE_FILES__',JSON.stringify(entries));
// Cloudflare Pages reads dist/_headers. The values come from server.mjs so the
// deployed site and the local server always send the same security headers.
const securityBlock=(await readFile(path.join(root,'server.mjs'),'utf8')).match(/const securityHeaders = \{([\s\S]*?)\n\};/);
const securityPairs=securityBlock?[...securityBlock[1].matchAll(/'([A-Za-z-]+)':(["'])(.*?)\2/g)].map(m=>[m[1],m[3]]):[];
if(!securityPairs.some(([name])=>name==='Content-Security-Policy'))throw new Error('server.mjs securityHeaders must define Content-Security-Policy.');
const pagesHeaders='/*\n'+securityPairs.map(([name,value])=>`  ${name}: ${value}\n`).join('');

if (!dryRun) {
  const allowed = new Set([...selected,'build-manifest.json','service-worker.js','_headers']);
  try {if ((await lstat(destination)).isSymbolicLink()) throw new Error('Refusing linked dist directory.');} catch(error) {if(error.code !== 'ENOENT')throw error;}
  const previous = await filesWithin(destination,'',true);
  const stale = previous.filter(relative => !allowed.has(relative));
  // Preserve the previous delivery intact when the runtime changes. Both resolved
  // endpoints are checked before moving; source folders are never moved/deleted.
  if (stale.length) {
    const archiveRoot = path.resolve(root,'archive','builds');
    const archive = path.resolve(archiveRoot,`dist-${new Date().toISOString().replace(/[:.]/g,'-')}-${randomUUID().slice(0,8)}`);
    if (destination !== path.join(root,'dist') || !destination.startsWith(root+path.sep) || !archive.startsWith(root+path.sep) || !archive.startsWith(archiveRoot+path.sep)) throw new Error('Unsafe build archive path.');
    if (!(await lstat(destination)).isDirectory()) throw new Error('dist must be a real directory.');
    try {if ((await lstat(archiveRoot)).isSymbolicLink()) throw new Error('Refusing linked archive directory.');} catch(error) {if(error.code !== 'ENOENT')throw error;}
    await mkdir(archiveRoot,{recursive:true});
    try {await lstat(archive);throw new Error('Build archive already exists.');} catch(error) {if(error.code !== 'ENOENT')throw error;}
    await rename(destination,archive);
    console.log(`Preserved prior dist in ${path.relative(root,archive)} (${stale.length} outdated paths); nothing deleted.`);
  }
  await mkdir(destination,{recursive:true});
  for (const relative of selected) {
    const target = path.join(destination,relative);
    await mkdir(path.dirname(target),{recursive:true});
    if(generated.has(relative))await writeFile(target,generated.get(relative));
    else await copyFile(path.join(root,relative),target);
  }
  await writeFile(path.join(destination,'service-worker.js'),worker);
  await writeFile(path.join(destination,'_headers'),pagesHeaders);
  await writeFile(path.join(destination,'build-manifest.json'),JSON.stringify({version:3,cacheVersion,generatedAt:new Date().toISOString(),files:entries,totalBytes},null,2)+'\n');
}
console.log(`${dryRun?'Build check':'Built dist'}: ${runtime.length} runtime files, ${selectedAssets.size} assets, ${(totalBytes/1024/1024).toFixed(2)} MiB. Source originals are excluded.`);
