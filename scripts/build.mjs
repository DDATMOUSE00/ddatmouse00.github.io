import fs from 'node:fs/promises';
import path from 'node:path';
import {projects,skills,tech} from '../content/projects.mjs';
import {editArticle} from '../content/article-copy.mjs';
import {readableLinkLabel} from '../content/link-labels.mjs';
const root=path.resolve(import.meta.dirname,'..');
// Preserve the original Notion snapshot and evidence labels; publish approved Secret Gist targets instead.
const evidenceLinks = {
  "https://github.com/DDATMOUSE00/Pots-On/commit/273dfe8e": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-273dfe8e-diff",
  "https://github.com/DDATMOUSE00/Pots-On/commit/05a52c2e": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-05a52c2e-diff",
  "https://github.com/DDATMOUSE00/Pots-On/commit/dae17817": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-dae17817-diff",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Save/SaveSystem.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-savesystem-cs",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Save/SaveData.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-savedata-cs",
  "https://github.com/DDATMOUSE00/Pots-On/commit/fb8f39690e08b1d0bd745b84b3b249dddde3e896": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-fb8f39690e08b1d0bd745b84b3b249dddde3e896-diff",
  "https://github.com/DDATMOUSE00/Pots-On/commit/98863613dcb4fafe24cfb3cabef743b7c30956ab": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-98863613dcb4fafe24cfb3cabef743b7c30956ab-diff",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Log/Runtime/GameLogUploader.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-gameloguploader-cs",
  "https://github.com/DDATMOUSE00/Pots-On/commit/38ece00810adcb33f23bd2a00f98e80823c533f0": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-38ece00810adcb33f23bd2a00f98e80823c533f0-diff",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/UI/Tooltips/ItemTooltip/WeaponTooltipPresenter.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-weapontooltippresenter-cs",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/UI/Tooltips/ItemTooltip/TooltipEffectDescriptionBuilder.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-tooltipeffectdescriptionbuilder-cs",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/UI/Tooltips/SynergyTooltip/SynergyTooltipItemHighlighter.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-synergytooltipitemhighlighter-cs",
  "https://github.com/DDATMOUSE00/Pots-On/commit/341ea622787d4009dce064438b2da730549426ab": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-341ea622787d4009dce064438b2da730549426ab-diff",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Combat/Contribution/CombatContributionTracker.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatcontributiontracker-cs",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/UI/DamageView/CombatContributionMeterPresenter.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatcontributionmeterpresenter-cs",
  "https://github.com/DDATMOUSE00/Pots-On/commit/fd97e5b47796212bf4719ed8c84d5a175ed63839": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-fd97e5b47796212bf4719ed8c84d5a175ed63839-diff",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Editor/Localization/PublicCsv/LocalizationPublicCsvImporter.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-localizationpubliccsvimporter-cs",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Editor/Localization/PublicCsv/LocalizationPublicCsvValidator.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-localizationpubliccsvvalidator-cs",
  "https://github.com/DDATMOUSE00/Pots-On/blob/main/Assets/01.Scripts/Editor/LocalizationEditorWindow.cs": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-localizationeditorwindow-cs",
  "https://github.com/DDATMOUSE00/Pots-On/commit/5360a3fddd16e2ca98dfa6e7f6002ecef05cc6a8": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-5360a3fddd16e2ca98dfa6e7f6002ecef05cc6a8-diff",
  "https://github.com/DDATMOUSE00/Pots-On/commit/c811ed20d4432e89eb8b23d362733569b0e2e456": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-c811ed20d4432e89eb8b23d362733569b0e2e456-diff",
  "https://github.com/DDATMOUSE00/Pots-On/commit/9e427baf73896e14e70106b8a226f4e8b05673d8": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-9e427baf73896e14e70106b8a226f4e8b05673d8-diff",
  "https://github.com/DDATMOUSE00/Pots-On/commit/ed3ccb31": "https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-commit-ed3ccb31-diff",
  "https://github.com/titanium9288/Week07_Sequence/commit/3229148aee122c2cfa1d541520c3802d2180c4d5": "https://gist.github.com/DDATMOUSE00/64340c1e4e2a341cbca90f57beb0efdf#file-commit-3229148aee122c2cfa1d541520c3802d2180c4d5-diff",
  "https://github.com/DDATMOUSE00/Project-SEQ/blob/main/Assets/01.Scripts/Shop/ShopManager.cs": "https://gist.github.com/DDATMOUSE00/64340c1e4e2a341cbca90f57beb0efdf#file-shopmanager-cs",
  "https://github.com/titanium9288/Week07_Sequence/blob/main/Assets/01.Scripts/Shop/ShopOfferGenerator.cs": "https://gist.github.com/DDATMOUSE00/64340c1e4e2a341cbca90f57beb0efdf#file-shopoffergenerator-cs",
  "https://github.com/DDATMOUSE00/One-Lives/blob/main/Assets/01.Scripts/System/ShadowBattleManager.cs": "https://gist.github.com/DDATMOUSE00/42e13089329fbe974fb3b1da0f0bfbd4#file-shadowbattlemanager-cs",
  "https://github.com/DDATMOUSE00/One-Lives/blob/main/Assets/01.Scripts/Enemy/ShadowCloneEnemy.cs": "https://gist.github.com/DDATMOUSE00/42e13089329fbe974fb3b1da0f0bfbd4#file-shadowcloneenemy-cs",
  "https://github.com/DDATMOUSE00/WEEK05/blob/main/Assets/01.Scripts/Manager/RatpediaManager.cs": "https://gist.github.com/DDATMOUSE00/848c93693401a5adf6acbc49ceee0ddf#file-ratpediamanager-cs",
  "https://github.com/DDATMOUSE00/WEEK05/blob/main/Assets/01.Scripts/Save/GameSaveData.cs": "https://gist.github.com/DDATMOUSE00/848c93693401a5adf6acbc49ceee0ddf#file-gamesavedata-cs",
  "https://github.com/DDATMOUSE00/ParryingRacingFix/blob/main/Assets/01.Scripts/01.Player/PlayerMovement.cs": "https://gist.github.com/DDATMOUSE00/4bc7b9072786868ca2e77b319387442d#file-playermovement-cs",
  "https://github.com/PakaDopa/Week02/blob/main/Assets/01.Scripts/2.%20Enemy/EnemyHealth.cs": "https://gist.github.com/DDATMOUSE00/be75e5fc272a8d684f73fbd709e03245#file-enemyhealth-cs",
  "https://github.com/PakaDopa/Week02/blob/main/Assets/01.Scripts/2.%20Enemy/Enemy.cs": "https://gist.github.com/DDATMOUSE00/be75e5fc272a8d684f73fbd709e03245#file-enemy-cs",
  "https://github.com/PakaDopa/Week02/blob/main/Assets/01.Scripts/2.%20GameManager/SpawnManager.cs": "https://gist.github.com/DDATMOUSE00/be75e5fc272a8d684f73fbd709e03245#file-spawnmanager-cs",
  "https://github.com/DDATMOUSE00/ParryingRacing/blob/main/Assets/02.Scripts/Map/MapManager.cs": "https://gist.github.com/DDATMOUSE00/aa757ed119d5ca6b3131bde7cc03c5db#file-mapmanager-cs",
  "https://github.com/DDATMOUSE00/ParryingRacing/blob/main/Assets/02.Scripts/Map/MapChunkCheck.cs": "https://gist.github.com/DDATMOUSE00/aa757ed119d5ca6b3131bde7cc03c5db#file-mapchunkcheck-cs"
};
const evidenceUrl = url => evidenceLinks[url] ?? url;
const sources=JSON.parse(await fs.readFile(path.join(root,'content/notion-source.json'),'utf8'));
await fs.mkdir(path.join(root,'projects'),{recursive:true});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function inline(s){return esc(s.replace(/\\([_|])/g,'$1')).replace(/&lt;(\/?)b&gt;/g,'<$1strong>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s]+|mailto:[^\s]+)\)/g,(_,t,u)=>`<a href="${evidenceUrl(u)}">${readableLinkLabel(t,u)}</a>`);}
function media(p,base='',cover=false){
 if(!p.image)return `<div class="media ${cover?'detail-cover':''}"><div class="missing-media"><strong>Parrycing</strong><span>플레이 이미지 준비 중</span></div></div>`;
 const gif=p.image.endsWith('.gif');const still=gif?p.image.replace('.gif','-still.png'):p.image;
 return `<div class="media ${cover?'detail-cover':''}"><img src="${base}assets/media/${still}" ${gif?`data-still="${base}assets/media/${still}" data-gif="${base}assets/media/${p.image}"`:''} alt="${esc(p.name)} 실제 ${gif?'플레이 장면':'게임 화면'}" ${cover?'':'loading="lazy"'} width="960" height="540">${gif?'<button type="button" data-motion aria-pressed="false">GIF 재생</button>':''}</div>`;
}
function flow(steps){return `<ol class="flow-steps">${steps.map((s,i)=>`<li><span>STEP ${i+1}</span>${inline(s)}</li>`).join('')}</ol>`;}
function renderMarkdown(content){
 const blocks=[];const hold=html=>`\n\n@@BLOCK${blocks.push(html)-1}@@\n\n`;
 content=content.replace(/<table-of-contents\s*\/>/g,'');
 // Retain every source paragraph, evidence link and qualification. Only Notion presentation tags are converted.
 content=content.replace(/<image source="([^"]+)"\s*\/\s*>|<image source="([^"]+)"\s*>([\s\S]*?)<\/image>/g,(_,a,b,caption)=>{const ref=a||b;const name=new URL(ref).searchParams.get('name');return hold(`<figure><img src="../assets/media/${esc(name)}" alt="${esc((caption||name).trim())}" loading="lazy"><figcaption>${inline((caption||'').trim())}</figcaption></figure>`);});
 content=content.replace(/<callout[^>]*>([\s\S]*?)<\/callout>/g,(_,s)=>hold(`<div class="flow-box">${s.includes('→')?s.split(/\n\s*\n/).map(p=>p.includes('→')?flow(p.trim().split('→').map(x=>x.trim())):`<p>${inline(p.trim())}</p>`).join(''): `<p>${inline(s.trim())}</p>`}</div>`));
 content=content.replace(/<quote[^>]*>([\s\S]*?)<\/quote>/g,(_,s)=>hold(`<blockquote><p>${inline(s.trim())}</p></blockquote>`));
 const lines=content.trim().split('\n');let html='',paragraph=[],list=[],table=[],headingIndex=0;const headings=[];
 function flush(){if(paragraph.length){html+=`<p>${inline(paragraph.join(' '))}</p>`;paragraph=[];}if(list.length){html+=`<ul>${list.map(s=>`<li>${inline(s)}</li>`).join('')}</ul>`;list=[];}if(table.length){const rows=table.map(s=>s.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim())).filter(r=>!r.every(c=>/^:?-+:?$/.test(c)));html+=`<div class="table-scroll"><table><thead><tr>${rows[0].map(c=>`<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;table=[];}}
 for(const line of lines){let m;if(!line.trim()){flush();continue;}if((m=line.match(/^@@BLOCK(\d+)@@$/))){flush();html+=blocks[+m[1]];continue;}if((m=line.match(/^(#{2,4})\s+(.+)$/))){flush();const n=m[1].length;const id=`section-${++headingIndex}`;if(n===2)headings.push({id,title:m[2].replace(/^\d+\.\s*/,'')});html+=`<h${n} id="${id}">${inline(m[2].replace(/^\d+\.\s*/,''))}</h${n}>`;continue;}if(line.startsWith('- ')){if(paragraph.length||table.length)flush();list.push(line.slice(2));continue;}if(line.trim().startsWith('|')){if(paragraph.length||list.length)flush();table.push(line);continue;}if(line==='---'){flush();html+='<hr>';continue;}if(list.length||table.length)flush();paragraph.push(line);}
 flush();return {html,headings};
}
function nav(base){return `<a class="skip" href="#main">본문으로 건너뛰기</a><header class="topbar"><nav class="wrap nav" aria-label="주 메뉴"><a class="brand" href="${base}index.html"><span class="brand-mark" aria-hidden="true">{ }</span>정찬서<span class="sr-only"> 포트폴리오 홈</span></a><div class="nav-links"><a href="${base}index.html#projects">프로젝트</a><a class="desktop-link" href="${base}index.html#skills">기술 역량</a><a class="desktop-link" href="${base}index.html#contact">연락처</a></div></nav></header>`;}
function contact(){return `<section class="contact" id="contact"><div class="wrap contact-inner"><div><span class="eyebrow">CONTACT</span><h2>연락처</h2><p>게임 클라이언트 프로그래머 정찬서</p></div><div class="actions"><a href="mailto:ddatmouse00@gmail.com">ddatmouse00@gmail.com</a><a href="https://github.com/DDATMOUSE00">GitHub</a></div></div></section>`;}
const footer=`<footer class="wrap footer"><span>정찬서 · Game Client Programmer</span><span>Unity / C# · Portfolio 2026</span></footer>`;
// Keep approved C# source evidence ahead of historical diffs; preserve original snapshot and comments.
const sourceEvidenceRows = {
  "9886361": "<p>현재 프로필 복원 관련 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-metacurrencycontroller-cs\">MetaCurrencyController.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-metaupgradecontroller-cs\">MetaUpgradeController.cs</a></p>",
  "273dfe8e": "<p>턴제 전투 당시 원본 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-273dfe8e-combatactiongroup-cs\">타격 그룹</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-273dfe8e-effecttokenemitter-cs\">토큰 처리</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-05a52c2e-combatitemreceiver-cs\">OnHit 효과</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-dae17817-combatstatuscontroller-cs\">상태이상 관리</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-dae17817-combatstatusstack-cs\">상태이상 스택</a></p><p>현재 main 코드 (팀 개발 포함): <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatactiongroup-cs\">CombatActionGroup.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatactionresult-cs\">CombatActionResult.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-effecttokenemitter-cs\">EffectTokenEmitter.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatitemreceiver-cs\">CombatItemReceiver.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatstatuscontroller-cs\">CombatStatusController.cs</a></p>",
  "fb8f396": "<p>관련 원본 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-savesystem-cs\">SaveSystem.cs</a></p>",
  "38ece00": "<p>관련 원본 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-gameloguploader-cs\">GameLogUploader.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-gamelogprofilerules-cs\">GameLogProfileRules.cs</a></p>",
  "341ea62": "<p>관련 원본 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-weapontooltippresenter-cs\">WeaponTooltipPresenter.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-weapontooltipview-cs\">WeaponTooltipView.cs</a></p>",
  "fd97e5b": "<p>관련 원본 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-combatcontributionmeterpresenter-cs\">CombatContributionMeterPresenter.cs</a></p>",
  "5360a3f": "<p>당시 개인 구현 원본 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-5360a3fd-localizationeditorwindow-cs\">LocalizationEditorWindow.cs (당시 버전)</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-history-c811ed20-localizationtooltippreviewwindow-cs\">LocalizationTooltipPreviewWindow.cs (당시 버전)</a></p><p>현재 런타임 폰트 적용 코드: <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-localizedtmpfontapplier-cs\">LocalizedTmpFontApplier.cs</a></p>",
  "9e427baf": "<p>현재 도전과제 관련 코드 (팀 개발 포함): <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-steamachievementservice-cs\">SteamAchievementService.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-steamachievementtracker-cs\">SteamAchievementTracker.cs</a> · <a href=\"https://gist.github.com/DDATMOUSE00/55f60802a78a7df94b87d92654913aba#file-steamachievementids-cs\">SteamAchievementIds.cs</a></p>"
};
const printSourceFiles = {
  "273dfe8e": [
    "history-273dfe8e-effecttokenemitter-cs",
    "EffectTokenEmitter.cs (당시 버전)"
  ],
  "fb8f396": [
    "savesystem-cs",
    "SaveSystem.cs"
  ],
  "38ece00": [
    "gameloguploader-cs",
    "GameLogUploader.cs"
  ],
  "341ea62": [
    "weapontooltipview-cs",
    "WeaponTooltipView.cs"
  ],
  "fd97e5b": [
    "combatcontributionmeterpresenter-cs",
    "CombatContributionMeterPresenter.cs"
  ],
  "5360a3f": [
    "history-5360a3fd-localizationeditorwindow-cs",
    "LocalizationEditorWindow.cs (당시 버전)"
  ],
  "9e427baf": [
    "steamachievementtracker-cs",
    "SteamAchievementTracker.cs"
  ]
};
function formatSourceEvidence(html, mode, additions, printFiles) {
  const diffAnchor=/<a href="(https:\/\/gist\.github\.com\/DDATMOUSE00\/[a-f0-9]+)#file-commit-([a-f0-9]+)-diff">([^<]+)<\/a>/g;
  if(mode==="print"){
    return html.replace(diffAnchor,(whole,base,hash,label)=>{
      if(hash.startsWith("3229148")) return whole;
      const item=Object.entries(printFiles).find(([prefix])=>hash.startsWith(prefix))?.[1];
      return item?`<a href="${base}#file-${item[0]}">${item[1]}</a>`:whole;
    }).replace(/<a href="https:\/\/gist\.github\.com\/DDATMOUSE00\/[a-f0-9]+#file-commit-3229148[a-f0-9]*-diff">[^<]+<\/a> · (?=<a href="https:\/\/gist\.github\.com\/DDATMOUSE00\/[a-f0-9]+#file-shopmanager-cs">)/g,"");
  }
  html=html.replace(diffAnchor,(_,base,hash,label)=>`<a href="${base}#file-commit-${hash}-diff">${label.replace(/ \(변경 이력\)$/,"")} (변경 이력)</a>`);
  if(mode==="pots-on"){
    html=html.replaceAll("실시간 전투로의 전환","턴제 전투 당시의 개인 구현과 실시간 전투 전환");
    html=html.replace(/<p>([\s\S]*?)<\/p>/g,(whole,inner)=>{
      const key=Object.keys(additions).find(k=>inner.includes("#file-commit-"+k));
      if(!key)return whole;
      const history=inner.replace(/^(?:관련 구현: |턴제 전투 당시 개인 구현: |개인 기여 변경 이력: )/,"");
      return additions[key]+"<p>개인 기여 변경 이력: "+history+"</p>";
    });
  }
  if(mode==="sequence"){
    html=html.replace(/(<p>(?:(?!<\/p>)[\s\S])*?#file-commit-3229148(?:(?!<\/p>)[\s\S])*?<\/p>)(<h2[^>]*>관련 코드<\/h2>)(<p>(?:(?!<\/p>)[\s\S])*?#file-shopmanager-cs(?:(?!<\/p>)[\s\S])*?<\/p>)/,(_,history,heading,code)=>heading+code+history.replace(/^<p>/,"<p>개인 기여 변경 이력: "));
  }
  return html;
}
function layout({title,description,body,base='',print=false}){return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#10282b"><title>${esc(title)}</title><link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${base}assets/site.css"><script src="${base}assets/site.js" defer></script></head><body${print?' class="print-body"':''}>${print?'':nav(base)}${body}${print?'':contact()+footer}</body></html>\n`;}
const skillMarkup=()=>skills.map(s=>`<div class="skill"><h3>${s.title}</h3><p>${s.body}</p></div>`).join('');
const first=projects[0];
const introduction='Unity와 C#을 기반으로 전투, 저장 및 불러오기, UI 등 게임 시스템을 개발했습니다. 개인 및 팀 프로젝트에서 기획과 밸런싱에도 참여했으며, Steam 출시를 경험했습니다.';
const byStartDate=(a,b)=>a.period.split(' ~ ')[0].localeCompare(b.period.split(' ~ ')[0]);
const personalProjects=projects.filter(p=>p.kind==='solo').sort(byStartDate);
const teamProjects=projects.slice(1).filter(p=>p.kind==='team').sort(byStartDate);
const orderedProjects=[first,...teamProjects,...personalProjects];
const renderCards=items=>items.map(p=>`<article class="project-card" data-kind="${p.kind}">${media(p)}<div class="project-info"><span class="meta">${p.team} · ${p.period}</span><h3><a class="project-title" href="projects/${p.slug}.html">${esc(p.name)}</a></h3><p><strong>${p.kind==='solo'?'구현':'담당'}</strong> · ${p.personal}</p><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><a class="text-link" href="projects/${p.slug}.html">상세 보기<span class="sr-only"> · ${esc(p.name)}</span></a></div></article>`).join('');
const home=`<main id="main"><div class="wrap"><section class="hero"><div><span class="eyebrow">GAME CLIENT PROGRAMMER</span><h1>게임 클라이언트 개발자<br>정찬서입니다.</h1><p class="lead">${introduction}</p><div class="actions"><a class="button primary" href="#projects">프로젝트 보기</a></div></div><aside class="hero-aside" aria-label="개발 관심 영역"><div class="terminal-top">development.log</div><h2>주요 구현 기능</h2><div class="pipeline-mini"><div><span>01</span><strong>전투와 아이템 효과 구현</strong></div><div><span>02</span><strong>저장·불러오기</strong></div><div><span>03</span><strong>툴팁·전투 통계 UI</strong></div><div><span>04</span><strong>플레이 로그 수집</strong></div></div><small>Unity · C# · Gameplay Systems</small></aside></section><div class="facts"><div><strong>Unity / C#</strong><span>게임 클라이언트 개발</span></div><div><strong>8개 프로젝트</strong><span>개인 구현과 팀 개발 경험</span></div><div><strong>Steam 출시 경험</strong><span>Pot’s On! · 4인</span></div></div><section class="section" id="projects"><div class="section-head"><div><span class="eyebrow">MAIN PROJECT</span><h2>메인 프로젝트</h2></div><p>Unity / C# · 4인 · Steam 출시</p></div><article class="featured"><a class="featured-media" href="projects/pots-on.html" aria-label="Pot’s On! 프로젝트 상세"><img src="assets/media/pots-on-gameplay.png" alt="Pot’s On! 인벤토리 배치와 전투 플레이 화면" width="960" height="540"></a><div class="featured-copy"><span class="badge">STEAM RELEASE</span><h3>Pot’s On!</h3><p class="meta">Unity / C# · 4인 · ${first.period}</p><p>아이템을 배치하고 시너지를 조합해 싸우는<br>로그라이트 오토배틀러입니다.</p><ul class="contribution-list"><li><b>전투</b>타격·OnHit·상태이상</li><li><b>저장·로그</b>저장 검증·복구·플레이 로그</li><li><b>UI·연동</b>툴팁·전투 통계·다국어·Steam</li></ul><div class="actions"><a class="button primary" href="projects/pots-on.html">상세 보기</a><a class="button" href="https://store.steampowered.com/app/4914600/Pots_On/">Steam</a></div></div></article></section><section class="section" id="sub-projects" style="padding-top:0"><div class="section-head"><div><span class="eyebrow">SUB PROJECTS</span><h2>서브 프로젝트</h2></div><p>팀 개발 · 5개 프로젝트</p></div><div class="project-grid">${renderCards(teamProjects)}</div></section><section class="section" id="personal-projects" style="padding-top:0"><div class="section-head"><div><span class="eyebrow">PERSONAL PROJECTS</span><h2>개인 프로젝트</h2></div><p>개인 개발 · 2개 프로젝트</p></div><div class="project-grid">${renderCards(personalProjects)}</div></section><section class="section" id="skills"><div class="section-head"><div><span class="eyebrow">TECHNICAL SKILLS</span><h2>기술 역량</h2></div></div><div class="skills-grid">${skillMarkup()}</div><p class="muted">Visual Studio · Git / GitHub · 브랜치 기반 협업 · Unity 씬 통합 · Steam 연동</p></section><section class="section" style="padding-top:0"><div class="section-head"><div><span class="eyebrow">TRAINING</span><h2>교육 이력</h2></div></div><div class="education"><div><strong>크래프톤 정글 게임랩 5기</strong><p>개인·팀 게임 프로젝트 진행</p></div><span class="meta">2026.03 ~ 2026.08</span></div></section></div></main>`;
await fs.writeFile(path.join(root,'index.html'),layout({title:'정찬서 | 게임 클라이언트 개발자',description:'Unity / C# 게임 클라이언트 개발자 정찬서의 포트폴리오.',body:home}));
for(const [index,p] of orderedProjects.entries()){
 const source=sources.find(s=>s.id===p.id);let content=source.text.split('<content>')[1].split('</content>')[0];
 // The cover and opening summary already appear above the article; do not duplicate them.
 content=content.slice(content.indexOf('## '));
 const rendered=renderMarkdown(editArticle(content,p.slug));const previous=orderedProjects[(index+orderedProjects.length-1)%orderedProjects.length];const next=orderedProjects[(index+1)%orderedProjects.length];
 const body=`<main id="main" class="wrap"><section class="detail-hero"><div class="breadcrumbs"><a href="../index.html#${p.kind==='solo'?'personal-projects':index===0?'projects':'sub-projects'}">${p.kind==='solo'?'개인 프로젝트':index===0?'메인 프로젝트':'서브 프로젝트'}</a> / ${esc(p.name)}</div><span class="eyebrow">${index===0?'MAIN PROJECT':p.kind==='solo'?'PERSONAL PROJECT':'SUB PROJECT · TEAM'} · UNITY / C#</span><h1>${esc(p.name)}</h1><p class="description">${p.description}</p><p class="meta">${p.team} · ${p.period}${index===0?' · Client Programmer':''}</p><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>${media(p,'../',true)}<div class="roles ${p.kind==='solo'?'single':''}"><div class="role personal"><h2>${p.kind==='solo'?'구현한 기능':'개인 기여'}</h2><p>${p.personal}</p></div>${p.kind==='solo'?'':`<div class="role"><h2>공동 작업</h2><p>${p.teamWork}</p></div>`}</div></section><div class="detail-layout"><aside class="toc" aria-label="페이지 목차"><strong>프로젝트 보기</strong><a href="#overview">${p.slug==='fuel'?'기획 요약':'구현 요약'}</a>${rendered.headings.map(h=>`<a href="#${h.id}">${inline(h.title)}</a>`).join('')}<a href="#source">프로젝트 자료</a></aside><article class="article"><h2 id="overview">${p.slug==='fuel'?'기획 요약':'구현 요약'}</h2><p>${p.result}</p><div class="flow-box"><strong>핵심 처리 흐름</strong>${flow(p.flow)}</div>${p.limit?`<p class="source-note">${p.limit}</p>`:''}${rendered.html}<h2 id="source">프로젝트 자료</h2><p><a href="${source.url}">Notion에서 프로젝트 보기</a></p></article></div><nav class="next-projects" aria-label="프로젝트 탐색"><a href="${previous.slug}.html">이전 · ${esc(previous.name)}</a><a href="${next.slug}.html">다음 · ${esc(next.name)}</a></nav></main>`;
 await fs.writeFile(path.join(root,'projects',p.slug+'.html'),formatSourceEvidence(layout({title:`${p.name} | 정찬서 포트폴리오`,description:p.description,body,base:'../'}),p.slug,sourceEvidenceRows,printSourceFiles));
}
let pageNumber=0;const sheet=body=>{pageNumber++;return `<section class="sheet">${body}<div class="print-footer"><span>정찬서 · Game Client Programmer</span><span>${String(pageNumber).padStart(2,'0')}</span></div></section>`;};
const printFlow=steps=>`<div class="print-flow" aria-label="처리 순서">${steps.map((s,i)=>`<div>${i+1}. ${esc(s)}</div>`).join('')}</div>`;
let printBody=sheet(`<span class="eyebrow">GAME CLIENT PROGRAMMER / PORTFOLIO 2026</span><h1 style="margin-top:28px">정찬서</h1><h2 style="font-size:18pt">게임 클라이언트 개발자</h2><p style="margin-top:24px">${introduction}</p><p class="print-contact"><a href="mailto:ddatmouse00@gmail.com">ddatmouse00@gmail.com</a><br><a href="https://github.com/DDATMOUSE00">github.com/DDATMOUSE00</a></p><div class="print-block"><h3>기술 역량</h3><div class="skills-grid">${skillMarkup()}<div class="skill"><h3>협업·출시</h3><p>Git / GitHub · 브랜치 협업 · 씬 통합 · Visual Studio · Steam 연동</p></div></div></div><div class="print-block"><h3>교육 이력</h3><p><strong>크래프톤 정글 게임랩 5기</strong> · 2026.03 ~ 2026.08</p></div><div class="print-block"><h3>프로젝트</h3><div class="print-project-grid">${orderedProjects.map(p=>`<div><strong>${esc(p.name)}</strong><span>${p===first?'메인 · '+p.team:p.kind==='solo'?'개인 프로젝트':'서브 · '+p.team}</span></div>`).join('')}</div></div>`);
for(let group=0;group<4;group++){
 const items=tech.slice(group*2,group*2+2);printBody+=sheet(`<span class="eyebrow">MAIN PROJECT / ${group===0?'OVERVIEW':'TECHNICAL DETAILS'}</span><h2 style="margin-top:15px">Pot’s On!</h2><p class="print-meta">4인 · Unity / C# · ${first.period} · Steam 출시 2026.07.31</p>${group===0?`<p>${first.description}</p><p>${first.personal} 실시간 전투 전환은 팀원들과 함께 진행했습니다.</p>`:''}${items.map(t=>`<div class="print-block"><h3>${t.title}</h3><p>${t.problem}</p><ul>${t.points.map(x=>`<li>${x}</li>`).join('')}</ul>${printFlow(t.flow)}<p class="print-note">${t.personal}${t.limit?' '+t.limit:''}</p><p class="print-links">관련 구현: <a href="${evidenceUrl(t.url)}">${esc(readableLinkLabel(t.evidence,t.url))}</a></p></div>`).join('')}${group===3?`<img class="print-cover" src="assets/media/pots-on-gameplay.png" alt="Pot’s On! 실제 게임 화면"><p class="print-note">Pot’s On! 게임 플레이 화면</p><h3>개발 회고</h3><p>전투 방식이 바뀔 때마다 툴팁과 저장 복원도 함께 수정해야 했습니다. 화면에 표시되는 값과 저장 후 복원되는 값이 실제 전투 상태와 맞는지 확인하며 작업했습니다.</p>`:''}<p class="print-links">상세 설명: <a href="https://app.notion.com/p/${first.id}">Notion 프로젝트 상세</a></p>`);
}
for(const p of orderedProjects.slice(1)){
 const source=sources.find(s=>s.id===p.id);const links=[...editArticle(source.text,p.slug).matchAll(/\[([^\]]+)\]\((https:\/\/[^\s]+)\)/g)].slice(0,3);
 printBody+=sheet(`<span class="eyebrow">${p.kind==='solo'?'PERSONAL PROJECT':'SUB PROJECT / TEAM'} / UNITY · C#</span><h2 style="margin-top:15px">${esc(p.name)}</h2><p class="print-meta">${p.team} · ${p.period}</p><p>${p.description}</p>${p.image?`<img class="print-cover" src="assets/media/${p.image.endsWith('.gif')?p.image.replace('.gif','-still.png'):p.image}" alt="${esc(p.name)} 실제 게임 화면">`:'<p class="print-note">플레이 이미지 준비 중</p>'}<div class="print-role"><p><strong>${p.kind==='solo'?'구현한 기능':'개인 기여'}</strong> · ${p.personal}</p>${p.kind==='solo'?'':`<p><strong>공동 작업</strong> · ${p.teamWork}</p>`}</div><div class="print-block"><h3>${p.slug==='fuel'?'기획 내용':'구현'}</h3><ul>${p.points.map(x=>`<li>${x}</li>`).join('')}</ul>${printFlow(p.flow)}</div><h3>결과와 회고</h3><p>${p.result}</p>${p.limit?`<p class="print-note">${p.limit}</p>`:''}<p class="print-links">${p.slug==='fuel'?'프로젝트 자료':'관련 코드'}: ${links.map(m=>`<a href="${esc(evidenceUrl(m[2]))}">${inline(readableLinkLabel(m[1],m[2]))}</a>`).join(' · ')}<br>상세 설명: <a href="https://app.notion.com/p/${p.id}">Notion 프로젝트 상세</a></p>`);
}
await fs.writeFile(path.join(root,'print.html'),formatSourceEvidence(layout({title:'정찬서 | A4 PDF 포트폴리오',description:'A4 출력 전용 게임 클라이언트 개발자 포트폴리오',print:true,body:`<header class="print-bar"><div><strong>A4 포트폴리오</strong><p>용지 A4 · 배율 100% · 여백 없음 · 머리글/바닥글 끄기 · 배경 그래픽 켜기</p></div><div class="actions"><a class="button" href="index.html">웹사이트로 돌아가기</a><button class="button primary" type="button" data-print>인쇄 / PDF 저장</button></div></header><main id="main">${printBody}</main>`}), 'print',sourceEvidenceRows,printSourceFiles));
await fs.writeFile(path.join(root,'404.html'),layout({title:'페이지를 찾을 수 없습니다 | 정찬서',description:'요청하신 페이지가 없습니다.',body:'<main id="main" class="wrap section"><h1>페이지를 찾을 수 없습니다.</h1><p>주소를 확인하거나 프로젝트 목록으로 돌아가 주세요.</p><a class="button primary" href="index.html">포트폴리오 홈</a></main>'}));
await fs.writeFile(path.join(root,'assets/favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#10282b"/><text x="32" y="43" text-anchor="middle" font-size="36" font-family="monospace" fill="#c5eadb">{}</text></svg>');
console.log(`Generated main + ${projects.length} project pages + ${pageNumber}-page A4 print layout + 404. No deployment performed.`);


