import test from 'node:test';
import assert from 'node:assert/strict';
import {previewFieldForPhase} from '../src/field-preview.js';
import {fieldAction} from '../src/field-model.js';
import {applyQuest} from '../src/field-quests.js';
import {SORT_CARDS} from '../src/field-content.js';

const page=(chapter,phase)=>previewFieldForPhase({preview:true},chapter,phase);
const warm=()=>{const f=page(1,'reason'),[a,b]=f.chapters[1].rounds;a.reason='water';Object.assign(b,{prepared:a.prepared,b:{water:true,warm:true},run:{a:{water:true,warm:false},b:{water:true,warm:true},prepared:a.prepared,prediction:''},day:7,photos:[0,3,7]});f.chapters[1].round=1;return f;};
const pale=phase=>{const f=page(2,phase),[a,b]=f.chapters[2].cases;f.chapters[2].cases=[page(2,'care-next').chapters[2].cases[0],Object.assign(b,{measured:['water','light'],...(phase==='symptom'?{}:{symptom:'pale'}),...(phase==='care-compare'?{tool:'light',day:2,photos:[0,2]}:{})})];f.chapters[2].case=1;return f;};
const quest=(chapter,step,setup=[])=>{const f=page(chapter,'discovery');for(const p of setup)assert.equal(applyQuest(f,{step:0,...p}).ok,true);return [f,step];};

// [where, field, action, wrong payload, words that would give the answer away]
const WRONG=[
 ...['egg','larva','adult'].map(clue=>['단계 단서',page(0,'film-reason'),'film-reason',{clue},['번데기','껍질','볼록','뾰족']]),
 ['다음 세대',page(0,'generation'),'generation',{target:'same-egg'},['다음 세대','새 생명','새로운']],
 ['물 실험 조건',page(1,'reason'),'seed-report',{reason:'warm',result:'b'},['물','있음','없음']],
 ['물 실험 결과',page(1,'reason'),'seed-report',{reason:'water',result:'a'},['B에서','B 화분','싹이 자랐']],
 ['온도 실험 조건',warm(),'seed-report',{reason:'water',result:'b'},['온도','22','따뜻']],
 ['신호 찾기 2',pale('symptom'),'care-pin',{part:'soil',feature:'dry-soil'},['옅','연한','잎빛','부족']],
 ['맞춤 돌봄 1',page(2,'care'),'care-tool',{tool:'light'},['물','부족','충분']],
 ['맞춤 돌봄 2',pale('care'),'care-tool',{tool:'water'},['빛','부족','충분']],
 ['변화 비교 1',page(2,'care-compare'),'care-compare',{change:'more-leaves'},['섰','방향','처졌']],
 ['변화 비교 2',pale('care-compare'),'care-compare',{change:'shorter-stem'},['새잎','새로 자란','초록']],
 ['아기 이름표',page(3,'animal-birth'),'animal-generation',{answer:'same'},['2번','새 이름표','새로','다른']],
 ['작년 식물(사과나무)',page(3,'plant-identity'),'plant-classify',{plant:'apple',answer:'new'},['작년','그 나무','같은 식물','남아']],
 ['작년 식물(봉선화)',page(3,'plant-identity'),'plant-classify',{plant:'balsam',answer:'same'},['새로 자란','씨앗','새싹','한 해']],
 ...SORT_CARDS.map(c=>['카드 '+c.name,page(3,'transfer'),'transfer',{card:c.id,bin:'wrong'},['여러해','한해','한 해','사과나무','봉선화','다른 상자','그대로','알을 낳','새끼를 낳']]),
];
const WRONG_QUEST=[
 ['먹이 메모',...quest(0,0),{kind:'connect',target:'pupa'},['애벌레']],
 ['날개 메모',...quest(0,1,[{kind:'connect',target:'larva'},{kind:'record'}]),{kind:'connect',target:'larva'},['어른벌레','나비']],
 ['실험 수리 물',...quest(1,0),{kind:'repair',setting:'water'},['온도','22']],
 ['실험 수리 저장',...quest(1,0),{kind:'verify'},['온도','22']],
 ['싹이 안 보임',...quest(1,1,[{kind:'repair',setting:'warm'},{kind:'verify'}]),{kind:'decide',choice:'dead'},['이어 가','관찰을']],
 ['새 화분 상담',...quest(2,0),{kind:'decide',choice:'more-water'},['그대로','충분']],
 ['새잎 표시',...quest(2,1,[{kind:'check',clue:'water'},{kind:'check',clue:'light'},{kind:'decide',choice:'keep'}]),{kind:'mark',spot:'stem'},['새잎','새로','초록']],
 ['이름표 잇기',...quest(3,0),{kind:'track',mark:'B-02'},['A-01']],
];
test('a wrong answer is met with a question about where to look, never with the answer',()=>{
 for(const [where,field,type,payload,answers] of WRONG){
  const {ok,message}=fieldAction(field,type,payload);
  assert.equal(ok,false,where);assert.match(message,/\?/,`${where}: 되묻는 문장이 아니야 — ${message}`);
  for(const word of answers)assert.ok(!message.includes(word),`${where}: 답 「${word}」이 들어 있어 — ${message}`);
 }
 for(const [where,field,step,payload,answers] of WRONG_QUEST){
  const {ok,message}=applyQuest(field,{step,...payload});
  assert.equal(ok,false,where);assert.match(message,/\?/,`${where}: 되묻는 문장이 아니야 — ${message}`);
  for(const word of answers)assert.ok(!message.includes(word),`${where}: 답 「${word}」이 들어 있어 — ${message}`);
 }
});
test('every wrong answer in a room names the picture to compare, and the scene marks that picture',async()=>{
 const {readFile}=await import('node:fs/promises'),scenes=(await Promise.all(['observation-scenes','plant-scenes','room-scenes','life-play'].map(n=>readFile(new URL(`../src/field-${n}.js`,import.meta.url),'utf8')))).join('');
 for(const [where,field,type,payload] of WRONG){
  if(type==='generation')continue;
  const {look}=fieldAction(field,type,payload);
  assert.ok(look&&(scenes.includes(`lookAt('${look}'`)||/^line-/.test(look)&&scenes.includes("lookAt('line-'+id")||/^box-/.test(look)&&scenes.includes("lookAt('box-'+bin")||/^meter-/.test(look)&&scenes.includes("lookAt('meter-'+sensor")),`${where}: 견줄 그림 「${look}」 표시가 장면에 없어`);
 }
});
