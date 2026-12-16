import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('../game/index.html',import.meta.url),'utf8');
let n=0;const ok=(c,m)=>{assert(c,m);n++;};
const diffs=[...html.matchAll(/\{id:'(\w+)',x:(\d+),y:(\d+),r:(\d+),label:'([^']+)'\}/g)];
ok(diffs.length===12,'12 differences');
ok(new Set(diffs.map(d=>d[1])).size===12,'unique diff ids');
for(const d of diffs){ok(+d[2]>30&&+d[2]<580&&+d[3]>30&&+d[3]<510,'diff in panel '+d[1]);ok(+d[4]>=36,'click radius '+d[1]);}
for(let i=0;i<diffs.length;i++)for(let j=i+1;j<diffs.length;j++)
  ok(Math.hypot(diffs[i][2]-diffs[j][2],diffs[i][3]-diffs[j][3])>70,'diffs separated '+i+'/'+j);
ok((html.match(/\['[A-Z][^']+','#\w+','#\w+','#\w+'\]/g)||[]).length===24,'24 scenes');
ok(html.includes('288 differences'),'288 differences claim');
ok(html.includes('PW=612'),'twin panels fill frame width');
for(const f of ['LEFT TO SPOT','COMBO','useHint','accuracy','still hiding','ORIGINAL','SCENE SOLVED','NOCTURNE CARNIVAL','particles','keydown','AudioContext','minus 5 seconds','HINT','CLASSIC','BLITZ','ZEN','EXPERT','Easy 8','Grand 12','MEDALS','pointerdown'])
  ok(html.toLowerCase().includes(f.toLowerCase()),'feature '+f);
for(const s of ['1-cover.jpg','2-aviary.jpg','3-court.jpg','4-map.jpg']){
  const p=new URL('../screenshots/'+s,import.meta.url);ok(fs.existsSync(p),'shot '+s);
  ok(fs.statSync(p).size<262144,'shot <256KiB '+s);}
ok(!/https?:\/\//.test(html),'no network references in game');
console.log(`test ${n}/${n} pass`);
