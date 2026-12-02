import { copyFile, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
const root=process.cwd(), source=resolve(root,'public'), output=resolve(root,'dist');
const PUBLIC_FRONT_DOOR_FILES=['index.html','styles.css','app.js','404.html','_headers'];
const providerCommit=process.env.CF_PAGES_COMMIT_SHA || '';
if ((providerCommit || process.env.CF_PAGES === '1') && !/^[0-9a-f]{40}$/i.test(providerCommit)) throw Error('Expected full Cloudflare Pages commit SHA');
const commit=providerCommit.toLowerCase() || 'local';
if (!(await stat(resolve(source,'index.html')).catch(()=>null))?.isFile()) throw Error('Missing public front door');
await rm(output,{recursive:true,force:true}); // generated build only
await mkdir(output,{recursive:true});
for (const file of PUBLIC_FRONT_DOOR_FILES) await copyFile(resolve(source,file),resolve(output,file));
const fileDigests=await Promise.all(PUBLIC_FRONT_DOOR_FILES.map(async file => [file,createHash('sha256').update(await readFile(resolve(output,file))).digest('hex')]));
const artifactSha256=createHash('sha256').update(JSON.stringify(fileDigests)).digest('hex');
await writeFile(resolve(output,'build-info.json'),JSON.stringify({app:'sekret-bip-parent-front-door',commit,mode:'welcome-only',artifactSha256})+'\n');
console.log('Built front door only; private features excluded from public deployment');
