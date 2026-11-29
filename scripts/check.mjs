import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'..');
const pages=['index.html','print.html','404.html',...(await fs.readdir(path.join(root,'projects'))).filter(x=>x.endsWith('.html')).map(x=>'projects/'+x)];
assert.equal(pages.filter(x=>x.startsWith('projects/')).length,8);
let links=0,images=0;const failures=[];
for(const file of pages){const html=await fs.readFile(path.join(root,file),'utf8');assert(html.includes('lang="ko"'),file+' language');assert(!/notion-file-block:|X-Amz-|@@BLOCK/.test(html),file+' unresolved source tokens');assert(!/보안 업무|학력|대학교/.test(html),file+' excluded history');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,file+' duplicate IDs');for(const m of html.matchAll(/(?:href|src|data-still|data-gif)="([^"]+)"/g)){const value=m[1];if(/^(https?:|mailto:|data:)/.test(value))continue;const [relative,fragment]=value.split('#');const target=relative?path.resolve(path.dirname(path.join(root,file)),relative):path.join(root,file);try{await fs.access(target);links++;if(fragment&&target.endsWith('.html')){const targetHtml=target===path.join(root,file)?html:await fs.readFile(target,'utf8');assert(targetHtml.includes(`id="${fragment}"`),`${file} missing anchor ${value}`);}}catch(e){failures.push(`${file}: ${value} (${e.message})`);}}for(const m of html.matchAll(/<img\b[^>]*>/g)){assert(/alt="[^"]+"/.test(m[0]),file+' image alt');images++;}}
assert.equal(failures.length,0,failures.join('\n'));console.log(JSON.stringify({pages:pages.length,projectPages:8,localReferences:links,images,failures},null,2));
