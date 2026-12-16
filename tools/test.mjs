import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('../game/index.html',import.meta.url),'utf8');
let n=0;const ok=(c,m)=>{assert(c,m);n++;};
const diffs=[...html.matchAll(/\{id:'(\w+)',x:(\d+),y:(\d+),r:(\d+),label:'([^']+)'\}/g)];
ok(diffs.length===12,'12 differences');
ok(new Set(diffs.map(d=>d[1])).size===12,'unique diff ids');
for(const d of diffs){ok(+d[2]>30&&+d[2]<570&&+d[3]>30&&+d[3]<355,'diff in panel '+d[1]);ok(+d[4]>=34,'click radius '+d[1]);}
for(let i=0;i<diffs.length;i++)for(let j=i+1;j<diffs.length;j++)
  ok(Math.hypot(diffs[i][2]-diffs[j][2],diffs[i][3]-diffs[j][3])>62,'diffs separated '+i+'/'+j);
const chapters=[...html.matchAll(/\['\d+\. [^']+','\w+',(\d+),/g)];
ok(chapters.length===12,'12 chapters');
ok(chapters.reduce((a,c)=>a+ +c[1],0)===113,'113 differences total');
ok(html.includes('113 differences'),'113 claim');
ok(html.includes('PW=600'),'twin big panels');
for(const f of ['REMAINING','FOUND','TIME','SCORE','STREAK','MISTAKES','Picture A','Picture B','Lens on','Hint','Pause','Restart','Sound on','DAWN HARBOR TWINS','useHint','still hiding','CHAPTER SOLVED','particles','keydown','AudioContext','pointerdown','remaining'])
  ok(html.toLowerCase().includes(f.toLowerCase()),'feature '+f);
for(const s of ['1-cover.jpg','2-chapter.jpg','3-finale.jpg','4-solved.jpg']){
  const p=new URL('../screenshots/'+s,import.meta.url);ok(fs.existsSync(p),'shot '+s);
  ok(fs.statSync(p).size<262144,'shot <256KiB '+s);}
ok(!/https?:\/\//.test(html),'no network references in game');
console.log(`test ${n}/${n} pass`);
