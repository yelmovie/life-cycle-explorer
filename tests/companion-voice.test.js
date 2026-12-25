import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {COMPANION_HINT_LINES,companionMapLine,companionDiscoveryLine,missHintLevel,onlyPoints,hintTarget} from '../src/field-companion.js';
import {FIELD_CHAPTERS} from '../src/field-content.js';
import {DISCOVERY_MISSIONS} from '../src/field-mission-data.js';

test('도토 음원은 각 탐구 단계와 지도·추가 발견에서 실제로 보이는 문장과 일치한다',()=>{
 const dir=new URL('../assets/audio/doto-hints-el/',import.meta.url);
 const source=JSON.parse(readFileSync(new URL('provenance.json',dir),'utf8'));
 const lines=[
  ...COMPANION_HINT_LINES.filter(line=>line.key!=='discovery-0'),
  ...FIELD_CHAPTERS.map((chapter,index)=>companionMapLine(index,chapter.title)),
  companionMapLine(),
  ...DISCOVERY_MISSIONS.flatMap((mission,chapter)=>mission.objectives.map((text,step)=>companionDiscoveryLine(chapter,step,text))),
 ];
 assert.deepEqual(source.lines.filter(({key})=>!/^draw-/.test(key)).map(({key,text})=>({key,text})),lines);
 assert.deepEqual(readdirSync(dir).filter(file=>!file.startsWith('.')&&file.endsWith('.mp3')).sort(),source.lines.map(({key})=>key+'.mp3').sort());
});
test('after two misses Doto skips a first hint that only repeats the title',()=>{
 for(const phase of ['symptom','care','care-compare','transfer','tower-evidence'])assert.equal(missHintLevel(phase),1,phase);
 // These first hints add something the title does not say, so they stay first.
 for(const phase of ['film-reason','reason','plant-identity'])assert.equal(missHintLevel(phase),0,phase);
});
test('while the life play has no leaf to pick, Doto only points at what can be pressed',()=>{
 const items=(...labels)=>labels.map(label=>({label}));
 assert.equal(onlyPoints('film-reason',items('시간 바퀴 돌리기')),true);assert.match('시간 바퀴 돌리기',hintTarget('film-reason'));
 assert.equal(onlyPoints('film-reason',items('시간 바퀴 돌리기','잎을 먹이로 주기')),false);
 // Once the butterfly is out, Doto points at the four pictures and names none of them.
 assert.equal(onlyPoints('film-reason',items('알 고르기','애벌레 고르기','번데기 고르기','어른벌레 고르기')),true);for(const {label} of items('알 고르기','번데기 고르기'))assert.match(label,hintTarget('film-reason'));
 assert.equal(onlyPoints('generation',items('새 잎')),false);
 assert.equal(onlyPoints('generation',items('새 알')),true);assert.match('새 알',hintTarget('generation'));
 assert.equal(onlyPoints('grow',items('시간')),false);
});
